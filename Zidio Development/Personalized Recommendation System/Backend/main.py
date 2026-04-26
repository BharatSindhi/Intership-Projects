from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta
import os
import pickle
import requests
from typing import List
from pydantic import BaseModel
from tmdbv3api import TMDb, Movie

# ---------- CONFIGURATION ----------
SECRET_KEY = "y4A1kqFqTr-q7XkIbA5tdtP53fVb9qWjTz5wznXXVEg"  
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "user_auth"

# ---------- APP INITIALIZATION ----------
app = FastAPI()

origins = [
    "http://localhost:5173",  # React dev server
    "http://localhost:3000",  # Alternative dev port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- DATABASE ----------
client = AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]

# ---------- SECURITY ----------
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str):
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str):
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: timedelta = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)):
    to_encode = data.copy()
    expire = datetime.utcnow() + expires_delta
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(request: Request):
    token = request.headers.get("Authorization")
    if not token:
        raise HTTPException(status_code=403, detail="Authorization header missing")
    
    try:
        scheme, _, token = token.partition(" ")
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user = await db.users.find_one({"email": payload.get("sub")})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

# ---------- SCHEMAS ----------
class UserIn(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    email: str
    role: str

# ---------- ROUTES ----------
@app.post("/auth/signup")
async def signup(user: UserIn):
    existing = await db.users.find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    
    hashed_pw = hash_password(user.password)
    await db.users.insert_one({
        "email": user.email,
        "password": hashed_pw,
        "role": "user",
        "created_at": datetime.utcnow()
    })
    return {"message": "User registered successfully"}

@app.post("/auth/login")
async def login(user: UserIn):
    db_user = await db.users.find_one({"email": user.email})
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token(data={"sub": db_user["email"], "role": db_user["role"]})
    return {"access_token": token, "token_type": "bearer", "user": {"email": db_user["email"], "role": db_user["role"]}}

@app.get("/auth/profile")
async def get_profile(current_user: dict = Depends(get_current_user)):
    return {"email": current_user["email"], "role": current_user["role"]}



# # Load models
# movies = pickle.load(open('D:/Zidio Development/Personalized Recommendation System/Backend/models/movie_list_ Content_Based.pkl', 'rb'))
# similarity = pickle.load(open('D:/Zidio Development/Personalized Recommendation System/Backend/models/similarity_ Content_Based.pkl', 'rb'))

# # TMDB Setup
# tmdb = TMDb()
# tmdb.api_key = '1824ebf8ab004bfa3b2d161bc2da73b8'
# movie_api = Movie()

# # Input schema
# class MovieRequest(BaseModel):
#     movie_name: str

# # Fetch poster using tmdbv3api
# def fetch_poster(movie_id):
#     try:
#         result = movie_api.details(movie_id)
#         poster_path = result.poster_path
#         return f"https://image.tmdb.org/t/p/w500/{poster_path}" if poster_path else None
#     except Exception:
#         return None
# @app.post("/recommend")
# def recommend_movies(req: MovieRequest):
#     movie = req.movie_name

#     try:
#         index = movies[movies['title'].str.lower() == movie.lower()].index[0]
#     except IndexError:
#         raise HTTPException(status_code=404, detail="Movie not found")

#     if index >= similarity.shape[0]:
#         raise HTTPException(status_code=500, detail="Index out of similarity matrix bounds")

#     distances = sorted(list(enumerate(similarity[index])), reverse=True, key=lambda x: x[1])

#     results = []
#     for i in distances[1:6]:
#         movie_id = movies.iloc[i[0]]["id"]
#         poster_url = fetch_poster(movie_id)
#         results.append({
#             "title": movies.iloc[i[0]]["title"],
#             "poster": poster_url
#         })

#     return {"recommendations": results}
