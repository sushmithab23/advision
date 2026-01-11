from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models    
import database  
import ml_logic 

app = FastAPI()

# This is where we use create_all (it's a method, not an import)
models.Base.metadata.create_all(bind=database.engine)

# Enable CORS
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/ads")
def get_ads():
    db = database.SessionLocal()
    return db.query(models.Ad).all()

@app.post("/ads")
def create_ad(name: str, platform: str, budget: float, content: str):
    db = database.SessionLocal()
    score = ml_logic.predict_ad_success(content, budget)
    new_ad = models.Ad(name=name, platform=platform, budget=budget, content=content, ai_score=score)
    db.add(new_ad)
    db.commit()
    db.refresh(new_ad)
    return new_ad

@app.delete("/ads/{ad_id}")
def delete_ad(ad_id: int):
    db = database.SessionLocal()
    ad = db.query(models.Ad).filter(models.Ad.id == ad_id).first()
    if ad:
        db.delete(ad)
        db.commit()
        return {"message": "Ad deleted"}
    return {"error": "Ad not found"}