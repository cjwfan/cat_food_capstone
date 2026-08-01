# Purrfect Menu

## Project Description

Purrfect Menu is a full stack cat food tracker for logging meals, reactions, and retired foods. It helps track what a cat ate, how much was eaten, whether there was a reaction, and any notes that may help identify food patterns over time and justify future purchases.

## Setup Steps

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
flask --app app run
```

Create a `.env` file in the `backend` folder with:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## How To Use The App

1. Open the app and wait for the backend to wake up if needed.
2. Go to Add Feeding Record.
3. Enter the food details and feeding time.
4. Check Had a reaction if symptoms or notes need to be recorded.
5. Save the feeding record.
6. Go to Saved Records to review all entries.
7. Use Reactions to review foods connected to reactions.
8. Use Retired to review foods marked as retired.
9. Use Retire or UNRETIRE to move foods in or out of the retired category.

## Hosting

- Backend: https://cat-food-capstone.onrender.com
- Frontend: https://did8lx6x2wqaq.cloudfront.net

## Database Table

The app uses a `cat_foods` table with:

- `id`
- `created_at`
- `food_name`
- `brand`
- `food_type`
- `amount_eaten`
- `had_reaction`
- `symptoms`
- `notes`
- `retired`
- `other_symptom`
- `feeding_time`
