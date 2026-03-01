from fastapi import FastAPI,Depends,HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx

from APP.model import Base,player
from APP.database import engine,sessionLocal
from sqlalchemy.orm import Session
from APP import schemas
from services.lichess import fetch_lichess_rapid_rating
from services.chesscom import fetch_chesscom_rating

# from  import Sess


Base.metadata.create_all(bind = engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = sessionLocal()
    try:
        yield db
    finally:
        db.close()

def jog(r:int):
    s = 0
    for i in range(1,r):
        s += i
    return s

@app.get('/')
def index():
    return "khela hobe"

@app.get("/sum")
async def sum():
    tot = await jog(10000000000000)
    return tot

@app.get("/player")
async def list_all_player(db:Session=Depends(get_db)):
    return db.query(player).all()

@app.post("/players",response_model=schemas.Player)
async def add_player(p:schemas.PlayerCreate,db:Session=Depends(get_db)):
    chesscom_rating = None
    lichess_rating = None

    try:
        if p.chesscom_username:
            chesscom_rating = await fetch_chesscom_rating(p.chesscom_username)
    except httpx.HTTPError:
        chesscom_rating = None

    try:
        if p.lichess_username:
            lichess_rating = await fetch_lichess_rapid_rating(p.lichess_username)
    except httpx.HTTPError:
        lichess_rating = None

    db_player = player(
        name=p.name,
        chesscom_username=p.chesscom_username,
        lichess_username=p.lichess_username,
        chesscom_rating=chesscom_rating,
        lichess_rating=lichess_rating,
    )
    db.add(db_player)
    db.commit()
    db.refresh(db_player)
    return db_player

@app.get("/player/{user_name}")
async def player_details(db:Session=Depends(get_db)):
    players = db.query(player).all()
    # return players




