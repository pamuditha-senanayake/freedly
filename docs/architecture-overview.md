# Full Architecture Overview

Freedly is a modern news platform built with a decoupled architecture. 
The system integrates a Next.js frontend with a FastAPI backend. 
Supabase provides the core database, authentication, and security services. 
Data flows from external RSS feeds to the end user interface.

## System Components

### Frontend (Next.js)
- The frontend uses the Next.js App Router for server-side rendering.
- It handles user interactions and displays dynamic news content.
- Supabase SSR manages the client authentication state and sessions.

### Backend (FastAPI)
- The FastAPI server acts as a middleware for data fetching.
- It parses external RSS feeds into a standardized JSON format.
- The backend simplifies complex data structures for the frontend.

### Database (Supabase)
- Supabase PostgreSQL stores articles, categories, and user profile data.
- Row Level Security policies ensure strict data access control.
- Triggers automate profile creation during the user signup process.

## Data Flow

1. The FastAPI backend fetches live news from RSS feeds.
2. The backend parses and formats the raw feed data.
3. The Next.js frontend requests news from the FastAPI endpoint.
4. User bookmarks and profiles are stored directly in Supabase.
5. Supabase RLS policies protect sensitive user and application data.
