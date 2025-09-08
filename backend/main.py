from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def read_root():
    return {"message" : "hello from the fastapi backend"}

@app.post("/recommend")
async def recommend(file : UploadFile = File(...)):
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True) # make folder if it doesn't exist
    file_path = os.path.join(upload_dir, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    recommendations = {
        {"id": 1, "name": "Red T-Shirt", "imageURL": "https://via.placeholder.com/150"},
        {"id": 2, "name": "Blue Jeans", "imageURL": "https://via.placeholder.com/150"},
        {"id": 3, "name": "Green Jacket", "imageURL": "https://via.placeholder.com/150"},
    }

    return {"recommendations" : recommendations}