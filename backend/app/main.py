from fastapi import FastAPI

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
