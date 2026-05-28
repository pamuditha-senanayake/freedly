# Feature Priority Matrix

This matrix prioritizes development efforts based on user value and implementation effort. 
We focus on high-impact features that define the core user experience. 
The matrix guides the engineering team during the MVP development phase.

## Priority Matrix

| Feature | Impact | Effort | Priority |
| :--- | :--- | :--- | :--- |
| **Article Detail Page** | High | Medium | **P0 (Critical)** |
| **Functional Search** | High | Medium | **P0 (Critical)** |
| **Real Bookmarks** | High | Low | **P0 (Critical)** |
| **Env Var Configuration** | Medium | Low | **P1 (High)** |
| **Backend Testing** | Medium | Medium | **P1 (High)** |
| **Dynamic Categories** | Medium | Medium | **P2 (Medium)** |
| **Caching Layer** | High | High | **P2 (Medium)** |
| **Social Sharing** | Low | Low | **P3 (Low)** |

## Fake to Real Priorities

1. **Bookmark Button**: Implement the Supabase database insert and delete logic.
2. **Search Bar**: Connect the header input to a new search results page.
3. **Category Filters**: Implement dynamic backend filtering for the news feed.
4. **Swipe Actions**: Ensure right-swipe correctly triggers the article save operation.
