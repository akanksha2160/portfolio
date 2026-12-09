import argparse, json, random
from pathlib import Path
import numpy as np, tifffile, torch
from torch import nn
import torch.nn.functional as F
from model import SegTrackNet

def load(path):
    if path.suffix==".npz":
        with np.load(path) as d: x,y=d["images"],d["labels"]
    else: x=tifffile.imread(path/"images.tif"); y=tifffile.imread(path/"labels.tif")
    if x.ndim!=3 or y.shape!=x.shape: raise ValueError(f"Expected matching [T,H,W] arrays: {path}")
    return x.astype(np.float32),y.astype(np.int32)
def norm(x):
    lo,hi=np.percentile(x,(1,99)); return np.clip((x-lo)/max(float(hi-lo),1e-6),0,1)
def disc(emb,lab):
    losses=[]
    for e,y in zip(emb,lab):
        centers=[]; pull=[]
        for k in torch.unique(y):
            if k<=0 or len(centers)>=64: continue
            p=e[:,y==k].T; c=p.mean(0); centers.append(c); pull.append(F.relu(torch.linalg.vector_norm(p-c,dim=1)-.35).square().mean())
        if not centers: losses.append(e.sum()*0); continue
        c=torch.stack(centers); push=F.relu(1-torch.cdist(c,c)[~torch.eye(len(c),device=e.device,dtype=torch.bool)]).square().mean() if len(c)>1 else c.sum()*0
        losses.append(torch.stack(pull).mean()+push)
    return torch.stack(losses).mean()
def temporal(ea,ya,eb,yb):
    loss=[]
    for a,x,b,y in zip(ea,ya,eb,yb):
        ids=np.intersect1d(torch.unique(x).cpu(),torch.unique(y).cpu()); ids=ids[ids>0][:64]
        for k in ids:
            va=a[:,x==int(k)].mean(1); vb=b[:,y==int(k)].mean(1); loss.append(1-F.cosine_similarity(va[None],vb[None]).squeeze())
    return torch.stack(loss).mean() if loss else ea.sum()*0
def pair(seq,size,device):
    x,y=seq; t=random.randrange(len(x)-1); h,w=x.shape[1:]; ch,cw=min(h,size),min(w,size); top=random.randrange(h-ch+1); left=random.randrange(w-cw+1)
    xx=np.stack([norm(x[i,top:top+ch,left:left+cw]) for i in (t,t+1)]); yy=y[t:t+2,top:top+ch,left:left+cw].copy()
    return torch.tensor(xx[:,None],dtype=torch.float32,device=device),torch.tensor(yy.astype(np.int64),device=device)
def main():
    p=argparse.ArgumentParser(); p.add_argument("--train",type=Path,required=True); p.add_argument("--val",type=Path,required=True); p.add_argument("--output",type=Path,default=Path("runs/baseline")); p.add_argument("--epochs",type=int,default=50); p.add_argument("--steps-per-epoch",type=int,default=100); p.add_argument("--patch-size",type=int,default=256); p.add_argument("--seed",type=int,default=42); p.add_argument("--device",default="cuda" if torch.cuda.is_available() else "cpu"); a=p.parse_args()
    random.seed(a.seed); np.random.seed(a.seed); torch.manual_seed(a.seed); device=torch.device(a.device)
    def files(root): return sorted(root.glob("*.npz"))+sorted(q for q in root.iterdir() if q.is_dir())
    tr=[load(q) for q in files(a.train)]; va=[load(q) for q in files(a.val)]
    if not tr or not va: raise SystemExit("Need .npz sequences or sequence folders under --train and --val")
    a.output.mkdir(parents=True,exist_ok=True); model=SegTrackNet().to(device); opt=torch.optim.AdamW(model.parameters(),lr=1e-3,weight_decay=1e-4); bce=nn.BCEWithLogitsLoss(); best=-1
    with (a.output/"metrics.jsonl").open("a") as log:
      for epoch in range(1,a.epochs+1):
        model.train(); losses=[]
        for _ in range(a.steps_per_epoch):
          x,y=pair(random.choice(tr),a.patch_size,device); fg,e=model(x); l=bce(fg[:,0],(y>0).float())+.2*disc(e,y)+.2*temporal(e[:1],y[:1],e[1:],y[1:]); opt.zero_grad(set_to_none=True); l.backward(); nn.utils.clip_grad_norm_(model.parameters(),1); opt.step(); losses.append(l.item())
        model.eval(); ds=[]
        with torch.no_grad():
          for x,y in va:
            for t in range(len(x)):
              z=torch.tensor(norm(x[t])[None,None],device=device); truth=torch.tensor(y[t]>0,device=device); pred=model(z)[0][0,0].sigmoid()>.5; ds.append(float((2*(pred&truth).sum()/(pred.sum()+truth.sum()).clamp_min(1)).item()))
        score=float(np.mean(ds)); row={"epoch":epoch,"train_loss":float(np.mean(losses)),"val_foreground_dice":score}; print(json.dumps(row)); log.write(json.dumps(row)+"\n"); log.flush()
        if score>best: best=score; torch.save({"model":model.state_dict(),"epoch":epoch,"val_foreground_dice":best,"seed":a.seed},a.output/"best.pt")
if __name__=="__main__": main()
