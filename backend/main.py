from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from backend.database import engine, Base
from backend import models
from backend.routers import products, users, orders

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(products.router)
app.include_router(users.router)
app.include_router(orders.router)

@app.get("/")
def index():
    return FileResponse("frontend/index.html")

@app.get("/cart")
def cart():
    return FileResponse("frontend/cart.html")

@app.get("/checkout")
def checkout():
    return FileResponse("frontend/checkout.html")

@app.get("/login")
def login_page():
    return FileResponse("frontend/login.html")

@app.get("/register")
def register_page():
    return FileResponse("frontend/register.html")

@app.get("/orders")
def orders_page():
    return FileResponse("frontend/orders.html")

app.mount("/static", StaticFiles(directory="frontend"), name="frontend")
