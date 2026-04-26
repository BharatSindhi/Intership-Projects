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
# Load precomputed data
movies = pickle.load(open('D:\\Zidio Development\\Personalized Recommendation System\\Backend\\models\\movie_list_Content_Based.pkl', 'rb'))
vectors = pickle.load(open('D:\\Zidio Development\\Personalized Recommendation System\\Backend\\models\\tfidf_vectors.pkl', 'rb'))
             # NumPy array

# TMDb setup
tmdb = TMDb()
tmdb.api_key = '1824ebf8ab004bfa3b2d161bc2da73b8'
movie_api = Movie()

class MovieRequest(BaseModel):
    movie_name: str

def fetch_poster(movie_id):
    try:
        data = movie_api.details(movie_id)
        return f"https://image.tmdb.org/t/p/w500/{data.poster_path}" if data.poster_path else None
    except:
        return None

@app.post("/recommend")
def recommend_movies(req: MovieRequest):
    movie = req.movie_name.lower()
    
    if movie not in movies['title'].str.lower().values:
        raise HTTPException(status_code=404, detail="Movie not found")

    idx = movies[movies['title'].str.lower() == movie].index[0]
    query_vector = vectors[idx].reshape(1, -1)
    similarity_scores = cosine_similarity(query_vector, vectors).flatten()

    # Top 5 similar movies (excluding the original)
    top_indices = np.argsort(similarity_scores)[::-1][1:6]

    results = []
    for i in top_indices:
        movie_id = movies.iloc[i]['id']
        title = movies.iloc[i]['title']
        poster_url = fetch_poster(movie_id)
        results.append({"title": title, "poster": poster_url})

    return {"recommendations": results}
 