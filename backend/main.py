# backend/main.py
# SPMS — FastAPI backend for KNN study plan recommendations
#
# ── Setup ──────────────────────────────────────────────────────
# 1. Create a virtual environment:
#      python -m venv venv
#      venv\Scripts\activate        (Windows)
#      source venv/bin/activate     (Mac/Linux)
#
# 2. Install dependencies:
#      pip install fastapi uvicorn supabase scikit-learn numpy python-dotenv
#
# 3. Create a .env file in the backend/ folder (see .env.example)
#
# 4. Run the server:
#      uvicorn main:app --reload --port 8000
#
# Your React app calls: http://localhost:8000/recommend
# ──────────────────────────────────────────────────────────────

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

# ── Supabase client ────────────────────────────────────────────
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_KEY")  # use service key — bypasses RLS for reading all plans

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# ── App setup ──────────────────────────────────────────────────
app = FastAPI(title="SPMS Recommendation API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        # Add your deployed frontend URL here when deploying
        # "https://your-spms-app.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Full course catalog (mirrors your frontend COURSE_CATALOG) ─
COURSE_CATALOG = [
    {"code": "CPT111W", "name": "Principles of Programming",                            "units": 3,  "category": "Core Programming"},
    {"code": "CPT112W", "name": "Discrete Structures",                                  "units": 4,  "category": "Core Programming"},
    {"code": "CPT113W", "name": "Programming Methodology and Data Structures",          "units": 3,  "category": "Core Programming"},
    {"code": "CPT212W", "name": "Design and Analysis of Algorithms",                    "units": 4,  "category": "Core Programming"},
    {"code": "CPT316W", "name": "Programming Language Implementation and Paradigms",    "units": 3,  "category": "Core Programming"},
    {"code": "CPT411W", "name": "Automata Theory and Formal Languages",                 "units": 3,  "category": "Core Programming"},
    {"code": "CSE241W", "name": "Foundations of Software Engineering",                  "units": 4,  "category": "Software Engineering"},
    {"code": "CSE242W", "name": "Software Requirement Analysis and Modelling",          "units": 3,  "category": "Software Engineering"},
    {"code": "CSE341W", "name": "Software Architecture and Design",                     "units": 3,  "category": "Software Engineering"},
    {"code": "CSE342W", "name": "Dependable Software System Engineering",               "units": 3,  "category": "Software Engineering"},
    {"code": "CSE441W", "name": "Software Process and Quality Assurance",               "units": 3,  "category": "Software Engineering"},
    {"code": "CSE442W", "name": "Software Testing",                                     "units": 3,  "category": "Software Engineering"},
    {"code": "CSE443W", "name": "Real-time Software Engineering",                       "units": 3,  "category": "Software Engineering"},
    {"code": "CMT221W", "name": "Database Organisations and Design",                    "units": 4,  "category": "Database & Systems"},
    {"code": "CMT321W", "name": "Management and Engineering of Databases",              "units": 3,  "category": "Database & Systems"},
    {"code": "CMT322W", "name": "Web Engineering and Technologies",                     "units": 3,  "category": "Database & Systems"},
    {"code": "CMT323W", "name": "Information Systems Theory and Management",            "units": 3,  "category": "Database & Systems"},
    {"code": "CMT425W", "name": "Enterprise Architecture and Systems",                  "units": 3,  "category": "Database & Systems"},
    {"code": "CMT426W", "name": "Business Intelligence and Analytics",                  "units": 3,  "category": "Database & Systems"},
    {"code": "CST131W", "name": "Computer Organisations",                               "units": 4,  "category": "System & Network"},
    {"code": "CST232W", "name": "Operating Systems",                                    "units": 3,  "category": "System & Network"},
    {"code": "CST235W", "name": "Computer Networks and Information Security",           "units": 4,  "category": "System & Network"},
    {"code": "CST435W", "name": "Parallel and Cloud Computing",                         "units": 3,  "category": "System & Network"},
    {"code": "CPC151W", "name": "Fundamentals of Logic and Artificial Intelligence",    "units": 4,  "category": "AI & Data"},
    {"code": "CPC152W", "name": "Foundations and Programming for Data Analytics",       "units": 4,  "category": "AI & Data"},
    {"code": "CPC251W", "name": "Machine Learning and Computational Intelligence",      "units": 3,  "category": "AI & Data"},
    {"code": "CPC351W", "name": "Principles of Data Analytics",                         "units": 3,  "category": "AI & Data"},
    {"code": "CPC353W", "name": "Natural Language Processing",                          "units": 3,  "category": "AI & Data"},
    {"code": "CPC354W", "name": "Computer Graphics and Visualisation",                  "units": 3,  "category": "AI & Data"},
    {"code": "CPC451W", "name": "Big Data Technologies and Management",                 "units": 3,  "category": "AI & Data"},
    {"code": "CPC452W", "name": "Animation and Virtual Reality",                        "units": 3,  "category": "AI & Data"},
    {"code": "CPC357W", "name": "IoT Architecture and Smart Applications",              "units": 3,  "category": "AI & Data"},
    {"code": "CAT201W", "name": "Integrated Software Development Workshop",             "units": 2,  "category": "Project & Industry"},
    {"code": "CAT302W", "name": "Industrial Training",                                  "units": 12, "category": "Project & Industry"},
    {"code": "CAT304W", "name": "Group Innovation Project and Sustainability Study",    "units": 3,  "category": "Project & Industry"},
    {"code": "CAT402W", "name": "Professional & Technopreneurship Development",         "units": 2,  "category": "Project & Industry"},
    {"code": "CAT404W", "name": "Software Engineering Final Year Project",              "units": 4,  "category": "Project & Industry"},
    {"code": "CAT405W", "name": "Final Year Project (variant)",                         "units": 4,  "category": "Project & Industry"},
    {"code": "AKW103W", "name": "Introduction to Management",                           "units": 4,  "category": "General"},
    {"code": "AKW104W", "name": "Accounting and Finance",                               "units": 4,  "category": "General"},
    {"code": "AKP202W", "name": "Organizational Behavior",                              "units": 4,  "category": "General"},
    {"code": "SEA205E", "name": "Malaysian Studies",                                    "units": 4,  "category": "General"},
    {"code": "WSK102",  "name": "Volunteerism",                                         "units": 2,  "category": "General"},
    {"code": "WSU101",  "name": "Sustainability Issues",                                "units": 2,  "category": "General"},
    {"code": "HFF225W", "name": "Philosophy and Current Issues",                        "units": 2,  "category": "General"},
    {"code": "LHP412",  "name": "Spoken English",                                       "units": 2,  "category": "General"},
    {"code": "LSP101",  "name": "English I",                                            "units": 2,  "category": "General"},
    {"code": "LSP201",  "name": "English II",                                           "units": 2,  "category": "General"},
    {"code": "LSP301",  "name": "English III",                                          "units": 2,  "category": "General"},
    {"code": "LKM100W", "name": "Bahasa Melayu",                                        "units": 2,  "category": "General"},
]

# Build a lookup dict for fast access
CATALOG_MAP = {c["code"]: c for c in COURSE_CATALOG}
ALL_CODES   = [c["code"] for c in COURSE_CATALOG]

# ── Request/Response schemas ───────────────────────────────────
class RecommendRequest(BaseModel):
    current_courses: List[str]   # list of course codes student is enrolled in
    current_gpa: float           # student's current GPA (0.0 – 4.0)
    programme: Optional[str] = None  # "Intelligent Computing" | "Software Engineering"
    k: Optional[int] = 5        # number of neighbours to consider
    top_n: Optional[int] = 5    # number of recommendations to return

class CourseRecommendation(BaseModel):
    code: str
    name: str
    units: int
    category: str
    recommended_by: int   # how many of the k neighbours took this course
    out_of: int           # total neighbours considered
    confidence: float     # recommended_by / out_of as percentage

class RecommendResponse(BaseModel):
    recommendations: List[CourseRecommendation]
    neighbours_found: int
    total_plans_in_db: int
    message: str

# ── KNN Engine ────────────────────────────────────────────────
def build_vector(course_codes: List[str], gpa: float) -> np.ndarray:
    """
    Build a feature vector for a student.
    Each dimension = 1 if the student took that course, 0 otherwise.
    Last dimension = normalised GPA (0.0–1.0).
    """
    vec = np.array([1.0 if code in course_codes else 0.0 for code in ALL_CODES])
    vec = np.append(vec, gpa / 4.0)
    return vec

def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """Cosine similarity between two vectors."""
    mag_a = np.linalg.norm(a)
    mag_b = np.linalg.norm(b)
    if mag_a == 0 or mag_b == 0:
        return 0.0
    return float(np.dot(a, b) / (mag_a * mag_b))

def knn_recommend(
    all_plans: list,
    current_courses: List[str],
    current_gpa: float,
    k: int = 5,
    top_n: int = 5,
) -> tuple[List[dict], int]:
    """
    Run KNN collaborative filtering.
    Returns (recommendations, neighbours_found).
    """
    if not all_plans:
        return [], 0

    target_vec = build_vector(current_courses, current_gpa)
    taken_set  = set(current_courses)

    # Score every plan in the database
    scored = []
    for plan in all_plans:
        peer_codes = [c["code"] for c in (plan.get("courses") or [])]
        peer_gpa   = float(plan.get("gpa") or 0.0)
        peer_vec   = build_vector(peer_codes, peer_gpa)
        sim        = cosine_similarity(target_vec, peer_vec)
        if sim > 0:
            scored.append({"plan": plan, "sim": sim, "peer_codes": peer_codes})

    # Take the k most similar neighbours
    scored.sort(key=lambda x: x["sim"], reverse=True)
    neighbours = scored[:k]

    if not neighbours:
        return [], 0

    # Count how many neighbours took each course the student hasn't taken
    freq: dict[str, int] = {}
    for n in neighbours:
        for code in n["peer_codes"]:
            if code not in taken_set and code in CATALOG_MAP:
                freq[code] = freq.get(code, 0) + 1

    # Sort by frequency, take top_n
    sorted_courses = sorted(freq.items(), key=lambda x: x[1], reverse=True)[:top_n]

    recommendations = []
    for code, count in sorted_courses:
        course = CATALOG_MAP[code]
        recommendations.append({
            "code":           course["code"],
            "name":           course["name"],
            "units":          course["units"],
            "category":       course["category"],
            "recommended_by": count,
            "out_of":         len(neighbours),
            "confidence":     round((count / len(neighbours)) * 100, 1),
        })

    return recommendations, len(neighbours)

# ── Routes ────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "SPMS Recommendation API is running", "version": "1.0.0"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/recommend", response_model=RecommendResponse)
async def recommend(body: RecommendRequest):
    """
    Main recommendation endpoint.
    Fetches all study plans from Supabase, runs KNN, returns recommendations.
    """
    try:
        # Fetch all study plans from Supabase
        # Using service key so RLS doesn't block reading other students' plans
        result = supabase.table("study_plans").select("courses, gpa, programme").execute()
        all_plans = result.data or []

        # Filter by same programme if provided (better recommendations)
        if body.programme:
            same_programme = [
                p for p in all_plans
                if body.programme.lower() in (p.get("programme") or "").lower()
            ]
            # Fall back to all plans if not enough same-programme data
            plans_to_use = same_programme if len(same_programme) >= 3 else all_plans
        else:
            plans_to_use = all_plans

        # Run KNN
        recommendations, neighbours_found = knn_recommend(
            all_plans      = plans_to_use,
            current_courses= body.current_courses,
            current_gpa    = body.current_gpa,
            k              = body.k,
            top_n          = body.top_n,
        )

        # Build message
        if not recommendations:
            if not all_plans:
                msg = "No peer data available yet. Save your study plan to contribute to the dataset."
            elif not body.current_courses:
                msg = "Add your enrolled courses to receive recommendations."
            else:
                msg = "No additional recommendations based on your current course selection."
        else:
            msg = f"Recommendations generated from {neighbours_found} academically similar student(s)."

        return RecommendResponse(
            recommendations   = recommendations,
            neighbours_found  = neighbours_found,
            total_plans_in_db = len(all_plans),
            message           = msg,
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/plans/count")
async def plans_count():
    """Returns how many study plans are in the database."""
    try:
        result = supabase.table("study_plans").select("id", count="exact").execute()
        return {"count": result.count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))