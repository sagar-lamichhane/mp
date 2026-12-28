from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class User(BaseModel):
    name: str
    email: str
    age : int

users = []
create_user_id = 1

@router.get("/users")
def get_users():
    return users

@router.post("/users")
def create_user(user : User):
    global create_user_id
    user_data = user.model_dump()
    user_data["id"] = create_user_id
    create_user_id+=1
    users.append(user_data)
    return user_data     

@router.get("/users/{user_id}")
def get_user(user_id : int):
    for user in users:
        if user["id"] == user_id:
            return user