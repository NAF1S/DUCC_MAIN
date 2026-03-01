from sqlalchemy import Column,Integer,String,DateTime
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()


class player(Base):
    __tablename__ = "DUCC PLAYERS"

    id = Column(Integer,primary_key=True)
    name = Column(String)
    chesscom_username = Column(String)
    lichess_username  = Column(String)
    chesscom_rating = Column(Integer, nullable=True)
    lichess_rating = Column(Integer, nullable=True)
    last_updated = Column(DateTime, default=datetime.utcnow)