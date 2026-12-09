import torch
from torch import nn
import torch.nn.functional as F

class Block(nn.Module):
    def __init__(self, a, b):
        super().__init__()
        self.net = nn.Sequential(nn.Conv2d(a,b,3,padding=1,bias=False), nn.BatchNorm2d(b), nn.ReLU(True), nn.Conv2d(b,b,3,padding=1,bias=False), nn.BatchNorm2d(b), nn.ReLU(True))
    def forward(self,x): return self.net(x)

class SegTrackNet(nn.Module):
    def __init__(self, width=32, embedding_dim=8):
        super().__init__(); self.pool=nn.MaxPool2d(2)
        self.e1=Block(1,width); self.e2=Block(width,width*2); self.e3=Block(width*2,width*4); self.mid=Block(width*4,width*8)
        self.u3=nn.ConvTranspose2d(width*8,width*4,2,2); self.d3=Block(width*8,width*4)
        self.u2=nn.ConvTranspose2d(width*4,width*2,2,2); self.d2=Block(width*4,width*2)
        self.u1=nn.ConvTranspose2d(width*2,width,2,2); self.d1=Block(width*2,width)
        self.fg=nn.Conv2d(width,1,1); self.emb=nn.Conv2d(width,embedding_dim,1)
    def forward(self,x):
        h,w=x.shape[-2:]; ph,pw=(-h)%8,(-w)%8
        if ph or pw: x=F.pad(x,(0,pw,0,ph),mode="replicate")
        a=self.e1(x); b=self.e2(self.pool(a)); c=self.e3(self.pool(b)); d=self.mid(self.pool(c))
        y=self.d3(torch.cat((self.u3(d),c),1)); y=self.d2(torch.cat((self.u2(y),b),1)); y=self.d1(torch.cat((self.u1(y),a),1))
        return self.fg(y)[...,:h,:w], F.normalize(self.emb(y),dim=1,eps=1e-6)[...,:h,:w]
