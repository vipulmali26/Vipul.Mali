from datetime import datetime, timezone
import os
from pathlib import Path
import sqlite3
import re
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "portfolio.db"

app = FastAPI(
    title="Vipul Mali Portfolio API",
    description="Backend API for Vipul Mali's AI & Software Developer Portfolio",
    version="1.0.0",
)

allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "").strip()
allowed_origins = (
    [origin.strip() for origin in allowed_origins_env.split(",") if origin.strip()]
    if allowed_origins_env
    else ["*"]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db() -> None:
    """Initialize SQLite database and ensure contact_messages table exists."""
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


init_db()


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: str = Field(..., min_length=3, max_length=200)
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=5, max_length=5000)
    honeypot: Optional[str] = ""

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", cleaned):
            raise ValueError("Please provide a valid email address")
        return cleaned

    @field_validator("name", "subject", "message")
    @classmethod
    def strip_required(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty")
        return cleaned


@app.get("/api/health")
def health_check():
    """Health check endpoint verifying API and SQLite connectivity."""
    try:
        with sqlite3.connect(DB_PATH) as conn:
            count = conn.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
        return {
            "status": "ok",
            "service": "Vipul Mali Portfolio Backend",
            "database": "connected",
            "saved_messages": count,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Database error: {exc}") from exc


@app.get("/api/profile")
def get_profile():
    """Return core portfolio profile information."""
    return {
        "name": "Vipul Mali",
        "title": "AI & Software Developer",
        "location": "Dhule, Maharashtra, India",
        "college": "Shri Vile Parle Kelvani Mandal Institute of Technology, Dhule",
        "degree": "B.Tech / B.E. Information Technology",
        "expected_graduation": "2028",
        "email": "vipulmhajan26@gmail.com",
        "github": "https://github.com/vipulmali26/Ayurlex",
        "linkedin": "https://www.linkedin.com/in/vipulmli26",
    }


@app.post("/api/contact")
def submit_contact(payload: ContactRequest):
    """Validate and persist incoming contact form submissions."""
    if payload.honeypot:
        # Silently accept honeypot triggers to avoid tipping off bots
        return {
            "status": "success",
            "message": "Message received.",
        }

    created_at = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.execute(
            """
            INSERT INTO contact_messages (name, email, subject, message, created_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (payload.name, payload.email, payload.subject, payload.message, created_at),
        )
        conn.commit()
        message_id = cursor.lastrowid

    return {
        "status": "success",
        "id": message_id,
        "created_at": created_at,
        "message": "Thank you! Your message has been saved and delivered to the backend.",
    }


@app.get("/api/contact/messages")
def list_messages():
    """List submitted contact messages ordered newest first."""
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            "SELECT id, name, email, subject, message, created_at FROM contact_messages ORDER BY id DESC LIMIT 50"
        ).fetchall()
    return {
        "count": len(rows),
        "messages": [dict(row) for row in rows],
    }

