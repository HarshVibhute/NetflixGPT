# NetflixGPT

A beginner-friendly Netflix-inspired movie discovery app built with React, Redux Toolkit, Firebase Authentication, TMDB and an Express backend for AI recommendations.

## Requirements
- Node.js 18+
- A Firebase project (Web app + Email/Password authentication enabled)
- A TMDB API key
- An OpenAI API key (optional; only needed for AI recommendations)

## 1. Install frontend dependencies
Open a terminal in this folder:

```bash
cd client
npm install
```

## 2. Configure Firebase and TMDB
Copy `client/.env.example` to `client/.env` and fill in the values.

Firebase values are available in Firebase Console → Project settings → Your apps.
Enable Authentication → Sign-in method → Email/Password.

Get a TMDB API key from https://www.themoviedb.org/settings/api

If you do not configure Firebase, the app still loads the browse page in demo mode, but login/signup will show a setup message.

## 3. Configure the AI backend (optional)
Open a second terminal:

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and add your OpenAI API key.
Never put the OpenAI key in the React client's `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at http://localhost:5000.

## 4. Start the React app
In the client terminal:

```bash
npm start
```

The app opens at http://localhost:3000.

## Features
- Firebase email/password sign-up and sign-in
- Google sign-in (requires enabling Google provider in Firebase)
- Popular and trending movies from TMDB
- Search movies
- Movie details modal
- Redux Toolkit user state
- AI recommendations through a server-side OpenAI request
- Responsive Netflix-inspired layout

## Important notes
- TMDB images and movie data require a valid TMDB API key.
- AI recommendations require the backend to be running and a valid OpenAI API key.
- If Firebase is not configured, browse/search can still be explored; authentication is unavailable.
- This is a learning project, not an official Netflix product.
- TMDB attribution: This product uses the TMDB API but is not endorsed or certified by TMDB.
