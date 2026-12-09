import argparse
from pathlib import Path
import numpy as np, torch
from scipy.optimize import linear_sum_assignment
from scipy.spatial.distance import cdist
from scipy import ndimage as ndi
from skimage.feature import peak_local_max
from skimage.measure import regionprops
from skimage.segmentation import watershed
from model import SegTrackNet
from train import norm

def split(prob,emb,threshold,min_distance):
    mask=prob>=threshold
    if not mask.any(): return np.zeros(mask.shape,np.uint16)
    dist=ndi.distance_transform_edt(mask); peaks=peak_local_max(dist,min_distance=min_distance,labels=mask,exclude_border=False); markers=np.zeros(mask.shape,np.int32)
    for i,(y,x) in enumerate(peaks,1): markers[y,x]=i
    if not markers.any(): markers[mask]=1
    return watershed(-dist,markers,mask=mask).astype(np.uint16)
def track(frames,features,max_distance,max_missed):
    result=[]; active={}; next_id=1
    for t,(lab,emb) in enumerate(zip(frames,features)):
        props=regionprops(lab); centers=np.array([r.centroid for r in props]).reshape(-1,2); ids=np.array([r.label for r in props],int); vec=np.array([emb[:,r.coords[:,0],r.coords[:,1]].mean(1) for r in props]).reshape(-1,emb.shape[0]); out=np.zeros(lab.shape,np.uint32); now={}
        if len(ids) and active:
            old=list(active); oc=np.stack([active[k][0] for k in old]); ov=np.stack([active[k][1] for k in old]); age=np.array([t-active[k][2] for k in old]); d=cdist(oc,centers); sim=1-ov@vec.T/np.maximum(np.linalg.norm(ov,axis=1)[:,None]*np.linalg.norm(vec,axis=1)[None,:],1e-8); cost=d/max(max_distance,1e-6)+.5*sim; cost[d>max_distance*(age[:,None]+.5)]=1e6; rr,cc=linear_sum_assignment(cost)
            for r,c in zip(rr,cc):
                if cost[r,c]>=1e5: continue
                k=old[r]; out[lab==ids[c]]=k; now[k]=(centers[c],vec[c],t)
        for i,k0 in enumerate(ids):
            if np.any(out[lab==k0]): continue
            k=next_id; next_id+=1; out[lab==k0]=k; now[k]=(centers[i],vec[i],t)
        for k,state in active.items():
            if k not in now and t-state[2]<=max_missed: now[k]=state
        active=now; result.append(out)
    return result
def main():
    p=argparse.ArgumentParser(); p.add_argument("--input",type=Path,required=True); p.add_argument("--checkpoint",type=Path,required=True); p.add_argument("--output",type=Path,required=True); p.add_argument("--threshold",type=float,default=.5); p.add_argument("--min-distance",type=int,default=6); p.add_argument("--max-distance",type=float,default=40); p.add_argument("--max-missed",type=int,default=1); p.add_argument("--device",default="cuda" if torch.cuda.is_available() else "cpu"); a=p.parse_args()
    with np.load(a.input) as f: images=f["images"].astype(np.float32)
    if images.ndim!=3: raise SystemExit("Expected images array [T,H,W]")
    device=torch.device(a.device); ck=torch.load(a.checkpoint,map_location=device,weights_only=False); model=SegTrackNet().to(device); model.load_state_dict(ck["model"]); model.eval(); labels=[]; features=[]
    with torch.no_grad():
      for image in images:
        x=torch.tensor(norm(image)[None,None],device=device); fg,e=model(x); features.append(e[0].cpu().numpy()); labels.append(split(fg[0,0].sigmoid().cpu().numpy(),features[-1],a.threshold,a.min_distance))
    tracks=track(labels,features,a.max_distance,a.max_missed); a.output.parent.mkdir(parents=True,exist_ok=True); np.savez_compressed(a.output,instances=np.stack(labels),tracks=np.stack(tracks)); print(f"Saved predictions: {a.output}")
if __name__=="__main__": main()
