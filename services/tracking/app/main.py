from math import radians, sin, cos, sqrt, atan2
from typing import List
from fastapi import FastAPI
from pydantic import BaseModel, Field
app=FastAPI(title="RouteSphere Tracking",version="1.0.0")
class Stop(BaseModel):
 id:str=Field(min_length=1,max_length=80)
 latitude:float=Field(ge=-90,le=90)
 longitude:float=Field(ge=-180,le=180)
class OptimizeRequest(BaseModel):
 stops:List[Stop]=Field(min_length=1,max_length=100)
def distance_km(a:Stop,b:Stop)->float:
 earth=6371.0; dlat=radians(b.latitude-a.latitude); dlon=radians(b.longitude-a.longitude)
 lat1,lat2=radians(a.latitude),radians(b.latitude)
 h=sin(dlat/2)**2+cos(lat1)*cos(lat2)*sin(dlon/2)**2
 return 2*earth*atan2(sqrt(h),sqrt(1-h))
@app.get("/health")
def health(): return {"status":"ok","service":"routesphere-tracking"}
@app.post("/routes/optimize")
def optimize(payload:OptimizeRequest):
 remaining=payload.stops[1:]; ordered=[payload.stops[0]]; total=0.0
 while remaining:
  current=ordered[-1]; nearest=min(remaining,key=lambda stop:distance_km(current,stop))
  total+=distance_km(current,nearest); ordered.append(nearest); remaining.remove(nearest)
 return {"mode":"nearest-neighbour-estimate","order":[s.id for s in ordered],"estimatedDistanceKm":round(total,2),"estimatedDurationMinutes":round(total/35*60),"limitations":"Straight-line distance and nearest-neighbour sequencing; not road-network routing."}
