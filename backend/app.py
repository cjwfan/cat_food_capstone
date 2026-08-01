import os
from flask import Flask, request
from flask_cors import CORS
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["https://did8lx6x2wqaq.cloudfront.net"])

supabase: Client = create_client(
    os.environ.get("SUPABASE_URL"), os.environ.get("SUPABASE_KEY")
)


@app.get("/")
def health():
    return {"message": "Cat food API is running."}


@app.get("/api/cat_foods")
def get_foods():
    response = supabase.table("cat_foods").select("*").execute()
    return response.data


@app.post("/api/cat_foods")
def create_food():
    data = request.get_json()

    if not data:
        return {"error": "Request body must be JSON"}, 400

    required_fields = [
        "food_name",
        "brand",
        "food_type",
        "amount_eaten",
        "feeding_time",
    ]

    for field in required_fields:
        if field not in data or data[field] == "":
            return {"error": f"{field} is required"}, 400

    response = supabase.table("cat_foods").insert(data).execute()
    return response.data[0], 201


@app.patch("/api/cat_foods/<int:food_id>")
def update_food(food_id):
    data = request.get_json()

    if not data:
        return {"error": "Request body must be JSON"}, 400

    response = supabase.table("cat_foods").update(data).eq("id", food_id).execute()

    if not response.data:
        return {"error": "Food record not found"}, 404

    return response.data[0]


@app.delete("/api/cat_foods/<int:food_id>")
def delete_food(food_id):
    response = supabase.table("cat_foods").delete().eq("id", food_id).execute()

    if not response.data:
        return {"error": "Food record not found"}, 404

    return response.data[0]
