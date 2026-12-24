"""Laser-scanned heights of one square patch, from the public USGS 3DEP store (PLAYBOOK §8.4).
Usage: dsm.py OUT DATASET EPSG:xxxxx CENTRE_X CENTRE_Y HALF_SIZE_M CELL_M [SPACING_M]  → OUT_z.npy (metres above the lowest ground)
Needs numpy, scipy, laspy, lazrs, pyproj."""
import sys,json,io,urllib.request,numpy as np,laspy
from concurrent.futures import ThreadPoolExecutor
from pyproj import Transformer
from scipy import ndimage as nd
out,ds,crs,X,Y,H,cell=sys.argv[1],sys.argv[2],sys.argv[3],*map(float,sys.argv[4:8])
B='https://s3-us-west-2.amazonaws.com/usgs-lidar-public/'+ds+'/'
def G(u):
    for k in range(4):
        try: return urllib.request.urlopen(B+u,timeout=60).read()
        except Exception as e: err=e
    raise err
ept=json.loads(G('ept.json')); b=ept['bounds']; size=b[3]-b[0]; T=Transformer.from_crs(crs,3857,always_xy=True); I=Transformer.from_crs(3857,crs,always_xy=True)
xs,ys=T.transform([X-H,X+H,X-H,X+H],[Y-H,Y-H,Y+H,Y+H]); q=(min(xs),min(ys),max(xs),max(ys)); span=ept['span']
want=float(sys.argv[8]) if len(sys.argv)>8 else .9
hit=lambda d,x,y:(lambda s:b[0]+x*s<q[2] and b[0]+(x+1)*s>q[0] and b[1]+y*s<q[3] and b[1]+(y+1)*s>q[1])(size/2**d)
H_={};todo=['0-0-0-0']
while todo:
    with ThreadPoolExecutor(16) as p: R=list(p.map(lambda k:json.loads(G('ept-hierarchy/'+k+'.json')),todo))
    todo=[]
    for r in R:
        for k,n in r.items():
            d,x,y,z=map(int,k.split('-'))
            if not hit(d,x,y) or size/2**d/span<want/2: continue
            if n==-1: todo.append(k)
            else: H_[k]=n
print(out,ds,ept['srs'].get('horizontal'),len(H_),'nodes',sum(H_.values())//10**6,'M pts',flush=True)
N=int(2*H/cell); Z=np.full((N,N),-9999.,np.float32)
def one(k):
    l=laspy.read(io.BytesIO(G('ept-data/'+k+'.laz'))); x,y=np.asarray(l.x),np.asarray(l.y); m=(x>q[0])&(x<q[2])&(y>q[1])&(y<q[3])&~np.isin(np.asarray(l.classification),(7,18))
    if not m.any(): return None
    e,n=I.transform(x[m],y[m]); return e,n,np.asarray(l.z)[m]
with ThreadPoolExecutor(12) as p:
    for r in p.map(one,H_):
        if r is None: continue
        i=((r[0]-X+H)/cell).astype(int); j=((Y+H-r[1])/cell).astype(int); m=(i>=0)&(i<N)&(j>=0)&(j<N); np.maximum.at(Z,(j[m],i[m]),r[2][m])
bad=Z<-9000; print('empty',round(bad.mean(),3)); idx=nd.distance_transform_edt(bad,return_distances=False,return_indices=True); Z=Z[tuple(idx)]
Z=np.minimum(Z,nd.grey_opening(Z,size=3)+.0) ; Z-=np.percentile(Z,.5); print('range',Z.min(),np.percentile(Z,[50,99,99.9]),Z.max()); np.save(out+'_z.npy',Z)
