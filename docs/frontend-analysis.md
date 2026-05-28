# Frontend Structure Analysis

The frontend is a Next.js application using the App Router. 
It follows a component-based architecture for maximum reusability and clarity. 
The styling strategy utilizes modular CSS for scoped component styles. 
Dynamic animations are implemented using the Framer Motion library.

## Directory Structure

- `src/app/`: Contains the main application routes and layout files.
- `src/components/`: Houses reusable UI elements and complex feature components.
- `src/utils/`: Stores utility functions and Supabase client configuration.
- `public/`: Serves static assets like icons and images.

## Core Patterns

### Routing
- The application uses file-based routing within the `src/app` directory.
- Nested layouts provide consistent UI structures across different pages.
- Server components handle initial data fetching from the backend API.

### Components
- Components are organized by feature area for better maintainability.
- Reusable elements like `ArticleCard` promote a consistent design language.
- Client components manage interactive features and local state updates.

### Styling
- Vanilla CSS with CSS Modules prevents global style collisions.
- Theme variables ensure consistency across the entire user interface.
- Responsive designs adapt to various screen sizes and device types.

## Key Features

- **Home Page**: Displays a curated feed of top news stories.
- **Recommended**: Features a swipeable card interface for personalized news.
- **Authentication**: Provides custom forms for user login and registration.
- **Profile**: Allows users to view and manage their personal information.
