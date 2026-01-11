from sqlalchemy import Column, Integer, String, Float
from database import Base

class Ad(Base):
    __tablename__ = "ads"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    platform = Column(String)
    budget = Column(Float)
    content = Column(String)
    ai_score = Column(Float)