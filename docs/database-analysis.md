# Database/Schema Analysis

The application uses Supabase PostgreSQL for persistent data storage. 
A relational schema manages articles, categories, user profiles, and bookmarks. 
The database implements Row Level Security for robust data protection. 
Automated triggers maintain data integrity and simplify user onboarding.

## Table Schema

### `categories`
- Stores article categories with unique names and URL slugs.
- Serves as a lookup table for organizing news content.

### `articles`
- Contains news article metadata including titles, summaries, and links.
- References the `categories` table via a foreign key relationship.
- Tracks view counts and featured status for each article.

### `profiles`
- Linked to the Supabase Auth system using unique user identifiers.
- Stores user-specific information like usernames, full names, and avatars.
- Includes a role column for simple administrative access control.

### `bookmarks`
- A join table representing many-to-many relationships between users and articles.
- Allows users to save articles for later reading and reference.

## Security and Automation

### Row Level Security (RLS)
- Public users have read-only access to articles and categories.
- Users can only view and update their own profile data.
- Bookmark management is restricted to the owning user only.
- Administrators have full access to manage categories and articles.

### Triggers and Functions
- `handle_new_user`: Automatically creates a profile record upon user signup.
- `update_updated_at_column`: Refreshes timestamps whenever an article is modified.
