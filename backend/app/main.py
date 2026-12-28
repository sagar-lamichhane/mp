from fastapi import FastAPI
<<<<<<< HEAD
from app.routers import users

app = FastAPI()
app.include_router(users.router)

=======

app = FastAPI()

@app.get("/")
def home():
    return {"message": "TMS Backend is running!"}


@app.get("/users")
def get_users():
    return {"users": ["Sagar", "Alex", "John"]}


@app.get("/tasks")
def get_tasks():
    return {"tasks": ["Learn FastAPI", "Build TMS"]}
>>>>>>> 3b851c4b9d0a48271bad03642d22da8374c62885
