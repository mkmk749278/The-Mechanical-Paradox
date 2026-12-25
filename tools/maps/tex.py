"""The USDA NAIP aerial photo of the same patch (PLAYBOOK §8.5).
Usage: tex.py OUT NAIP_ITEM_ID CENTRE_X CENTRE_Y HALF_SIZE_M PIXELS  → OUT_t.jpg. Needs numpy, rasterio, pillow."""
import sys,json,urllib.request,rasterio,numpy as np
from rasterio.windows import from_bounds
from PIL import Image
n,id_,X,Y,H,px=sys.argv[1],sys.argv[2],*map(float,sys.argv[3:6]),int(sys.argv[6])
R=lambda u:json.load(urllib.request.urlopen(u,timeout=50))
f=R('https://planetarycomputer.microsoft.com/api/stac/v1/collections/naip/items/'+id_); u=R('https://planetarycomputer.microsoft.com/api/sas/v1/sign?href='+f['assets']['image']['href'])['href']
with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'):
    d=rasterio.open(u); a=d.read([1,2,3],window=from_bounds(X-H,Y-H,X+H,Y+H,d.transform),boundless=True,fill_value=0,out_shape=(3,px,px))
print(n,f['properties']['datetime'][:10],d.crs,'black',(a.sum(0)==0).mean().round(3)); Image.fromarray(np.moveaxis(a,0,2)).save(n+'_t.jpg',quality=92)
