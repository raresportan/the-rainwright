from PIL import Image,ImageFilter
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter
np.random.seed(23)
def noise(s):
 return np.array(Image.fromarray(np.random.randn(h//s,w//s).astype('f')).resize((w,h),Image.Resampling.BICUBIC))
for i in [3,0,'ark',1,2,'sky1','sky2']:
 src=Image.open(str(i)+'.png')
 a=np.array(src.convert('RGB')).astype('f')
 h,w=a.shape[:2]
 y,x=np.mgrid[:h,:w].astype('f')/2
 def warp():return noise(44)*1.6+noise(13)*.75+noise(4)*.48+noise(1)*.24
 coords=[y*2+warp(),x*2+warp()]
 grain=noise(1)*6+noise(3)*4+noise(9)*3+noise(25)*3+noise(97)*4
 val=a.mean(2)
 hatch=(np.sin(x*1.52+y*1.23+noise(31)*.39+noise(121)*2.1)>.58)*(np.clip((152-val)/55,0,1))*np.maximum(noise(52)+.42,0)*12
 def spot(cx,cy,sx,sy):
  return np.exp(-((x-cx)/sx)**2-((y-cy)/sy)**2)
 sun=spot(600,214,348,450)
 light=1.016-.15*((x/720-1)**4+(y/450-1)**4)
 beam=np.maximum(0,(np.sin((x+y*.6)/31)+np.cos((x+y*.6)/13)+noise(84)*.09))
 gl=spot(176,297,95,88)+spot(317,548,80,74) if i==0 else 0
 if i==1:
  sun=spot(653,120,484,456);gl=spot(1055,552,86,86)
 if i==2:
  gl=spot(385,202,174,197)+spot(893,360,171,161)
  light*=.82
 if i=='ark':
  sun=spot(867,144,250,242);light=1.13-.27*(x-788)/644-.04*y/615
  gl=spot(1044,570,124,62)
 if i in (0,1):light-=.15*spot(722,866,970,92)
 for j in range(3):
  b=map_coordinates(a[:,:,j],coords,order=1,mode='nearest')
  b=b+.32*(b-gaussian_filter(b,5))
  if i==2:
   b=b*[.59,.78,1.02][j]+[1,2,18][j]
   b+=np.maximum(0,val-156)*[1.18,.69,.1][j]
   b+=gl*[35,42,49][j]
  else:
   b+=(sun*.25+(1-light)*-.28)*[60,32,8][j]+sun*beam*[9,7,4][j]
   b+=gl*[52,32,6][j]
  col=(b-117)*1.07+117
  a[:,:,j]=col*light+grain-hatch+[0,3,12][j]*(1-val/260)
 lum=a.mean(axis=2)
 saturation=.41 if i==1 else .27
 for j in range(3):
  a[:,:,j]=(a[:,:,j]*saturation+lum*(1-saturation)-117)*1.13+113+[5,3,-3][j]+[0,4,8][j]*(1-lum/140)
  a[:,:,j]-=(np.sin(x*1.8-y*2.35+noise(60)*.78)>.69)*np.clip((204-lum)*.1,0,11)
 im=Image.fromarray(np.uint8(a.clip(0,255)))
 if i=='ark':
  im.putalpha(Image.fromarray(map_coordinates(np.array(src.getchannel('A')),coords,order=1)))
  im.crop((1480,120,2880,1400)).save('src/ark.png')
 else:
  im.save('src/plate%s.jpg'%i,quality=93)
  im.resize((1008,630)).save('map%s.jpg'%i,quality=92)
g=np.random.normal(0,1,(384,384))
paper=np.zeros((384,384,4),dtype='uint8')
paper[:,:,:3]=np.where(g[:,:,None]>0,[255,224,171],[37,25,44])
paper[:,:,3]=np.minimum(abs(g)*10,50).astype('uint8')
Image.fromarray(paper).save('src/paper.png')
