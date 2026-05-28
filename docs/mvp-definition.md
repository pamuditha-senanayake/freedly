# Minimum Viable Product Definition

The Freedly MVP focuses on a functional end-to-end news discovery experience. 
We prioritize real utility over complex, unpolished experimental features. 
The goal is to provide a reliable platform for daily reading. 
All core features must be fully implemented and production-ready for launch.

## Smallest Coherent MVP

- **Functional Search**: Users must be able to search for specific news.
- **Article Reading**: An internal page for reading full article summaries.
- **Persistent Bookmarks**: Users can save articles to their personal accounts.
- **Secure Authentication**: Robust user management and secure session handling.

## Features for Removal (Non-MVP)

- **Hardcoded Categories**: Remove empty category buttons until dynamic filtering works.
- **Complex AI Recommendations**: Simplify the recommendation logic for the initial launch.
- **Social Features**: Postpone comments and likes for future development phases.

## Critical Launch Features

- **Article Detail Page**: A dedicated route for reading individual news articles.
- **Bookmark Persistence**: Saving and retrieving bookmarked articles from Supabase storage.
- **Backend Search Integration**: FastAPI endpoint for querying news articles by keywords.
