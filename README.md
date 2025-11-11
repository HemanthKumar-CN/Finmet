# Badminton League Management System

A simple web application to manage a badminton league, track players, record match results, and display rankings.

## What Does This App Do?

- Add players to the league
- Record match results between players
- Automatically track wins and losses
- Display leaderboard with rankings

## Tech Stack

**Backend:**

- Ruby on Rails
- SQLite database

**Frontend:**

- HTML, CSS, JavaScript

## Getting Started

### What You Need

Make sure you have these installed on your computer:

- Ruby (version 3.0 or higher)
- Rails (version 7.0 or higher)
- Git

### Setup Instructions

**Step 1: Clone the Repository**

```bash
git clone https://github.com/HemanthKumar-CN/Finmet.git
cd Finmet
```

**Step 2: Install Backend Dependencies**

```bash
cd backend
bundle install
```

**Step 3: Set Up the Database**

```bash
rails db:create
rails db:migrate
rails db:seed
```

This will create the database, set up tables, and add some sample players and matches.

**Step 4: Start the Server**

```bash
rails server -p 3000
```

You should see: `Listening on http://127.0.0.1:3000`

**Step 5: Open the Frontend**

- Go to the `frontend` folder
- Double-click on `index.html` to open it in your browser
- You should see the Badminton League Management interface

That's it! The app is now running.

## How to Use

1. **Add Players**: Enter a player name and click "Add Player"
2. **Record Matches**: Select winner and loser from dropdowns, click "Record Match"
3. **View Stats**: Check the leaderboard to see rankings and win rates
4. **Delete Players**: Click the delete button next to any player

## API Routes

The backend provides these endpoints:

- `GET /api/players` - Get all players
- `POST /api/players` - Add a new player
- `DELETE /api/players/:id` - Remove a player
- `GET /api/matches` - Get match history
- `POST /api/matches` - Record a new match
- `GET /api/leaderboard` - Get ranked players
