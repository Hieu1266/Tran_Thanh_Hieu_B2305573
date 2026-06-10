from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# LOGIN
# ==========================

class LoginRequest(BaseModel):
    username: str
    password: str


users = [
    {
        "id": 1,
        "username": "admin",
        "password": "12345"
    },
    {
        "id": 2,
        "username": "admin1",
        "password": "12345"
    },
    {
        "id": 3,
        "username": "admin2",
        "password": "12345"
    }
]


@app.post("/api/login")
def login(data: LoginRequest):

    for user in users:
        if (
            user["username"] == data.username
            and user["password"] == data.password
        ):
            return {
                "success": True,
                "user": {
                    "id": user["id"],
                    "username": user["username"]
                }
            }

    raise HTTPException(
        status_code=401,
        detail="Sai tài khoản hoặc mật khẩu"
    )


# ==========================
# QUESTIONS
# ==========================

questions = [
    {
        "id": 1,
        "cauhoi": "1 + 1 = ?",
        "dapan1": "1",
        "dapan2": "2",
        "dapan3": "3",
        "dapan4": "4",
        "dung": "2"
    },
    {
        "id": 2,
        "cauhoi": "2 + 2 = ?",
        "dapan1": "2",
        "dapan2": "3",
        "dapan3": "4",
        "dapan4": "5",
        "dung": "4"
    },
    {
        "id": 3,
        "cauhoi": "3 + 3 = ?",
        "dapan1": "5",
        "dapan2": "6",
        "dapan3": "7",
        "dapan4": "8",
        "dung": "6"
    }
]


@app.get("/api/dethi")
def get_questions():
    return {
        "success": True,
        "BoDe": questions
    }


class DethiRequest(BaseModel):
    question_id: int
    answer: str


@app.post("/api/dethi")
def submit_answer(data: DethiRequest):

    for q in questions:
        if q["id"] == data.question_id:
            return {
                "success": True,
                "correct": q["dung"] == data.answer,
                "correct_answer": q["dung"]
            }

    raise HTTPException(
        status_code=404,
        detail="Không tìm thấy câu hỏi"
    )