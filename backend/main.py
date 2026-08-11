from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactForm(BaseModel):
    name: str
    email: str
    message: str

@app.get("/api/profile")
def get_profile():
    return {
        "name": "Boobalan Kannan",
        "title": "AI Engineer",
        "summary": "AI Engineer with hands-on experience in Generative AI, RAG pipelines, and MCP integrations using LangChain and FastAPI. Proficient in engineering computer vision models, fine-tuning deep learning architectures, and building asynchronous backends. Passionate about deploying production-grade AI solutions to solve complex problems.",
        "email": "kboobaan2005@gmail.com",
        "phone": "6379827940"
    }

@app.get("/api/skills")
def get_skills():
    return [
        {"category": "Programming Languages", "items": ["Python", "SQL"]},
        {"category": "AI & Machine Learning", "items": ["ML & DL", "Computer Vision", "RAG", "MCP"]},
        {"category": "Libraries & Frameworks", "items": ["NumPy", "Pandas", "TensorFlow", "Keras", "LangChain", "LangGraph"]},
        {"category": "Databases & Backend", "items": ["MySQL", "PostgreSQL", "FastAPI", "Celery"]}
    ]

@app.get("/api/projects")
def get_projects():
    return [
        {
            "title": "Interactive Bible Project",
            "tech": "FastAPI, Celery, PostgreSQL",
            "description": "API development, database integration, and AI-powered features including video, quiz, report, image, and audio generation. Implemented asynchronous background processing with Celery."
        },
        {
            "title": "Arabic Handwritten OCR",
            "tech": "Python, TensorFlow, Keras, CNN",
            "description": "Developed a deep learning-based OCR system utilizing CNN and Transformer models to recognize Arabic handwritten text from scanned document images."
        },
        {
            "title": "Stroke Lesion Segmentation",
            "tech": "Python, TensorFlow, Keras, U-Net, CNN",
            "description": "Trained U-Net and CNN architectures to detect and segment stroke lesions from brain MRI scan images with high precision."
        },
        {
            "title": "Weather Application using MCP",
            "tech": "Python, MCP, OpenWeather API, FastAPI",
            "description": "Engineered a real-time weather application leveraging Model Context Protocol (MCP) and OpenWeather API to retrieve city-wide meteorological data."
        },
        {
            "title": "Oman AI Trip Planner Chatbot",
            "tech": "Python, LLM, FastAPI, REST APIs",
            "description": "Built an LLM-powered trip planning assistant for Oman that integrates travel, weather, hotel, and restaurant APIs for personalized itineraries."
        }
    ]

@app.post("/api/contact")
def submit_contact(form: ContactForm):
    return {"message": "Thank you for reaching out! Your message has been received."}
