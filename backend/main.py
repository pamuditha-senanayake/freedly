from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import feedparser
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

RSS_FEED_URL = "https://cointelegraph.com/rss"

@app.get("/news")
def get_news():
    feed = feedparser.parse(RSS_FEED_URL)
    articles = []
    
    for entry in feed.entries[:10]: # Get top 10 articles
        # Format the published date nicely
        try:
            # RSS typically has published_parsed
            dt = datetime(*entry.published_parsed[:6])
            time_str = dt.strftime("%B %d, %Y")
        except:
            time_str = entry.get('published', "Just now")

        # Get categories if available
        category = "Blockchain News"
        if hasattr(entry, 'tags') and len(entry.tags) > 0:
            category = entry.tags[0].term.title()

        # Get thumbnail if available
        thumbnail = None
        if hasattr(entry, 'media_content') and len(entry.media_content) > 0:
            thumbnail = entry.media_content[0].get('url')
        elif hasattr(entry, 'media_thumbnail') and len(entry.media_thumbnail) > 0:
            thumbnail = entry.media_thumbnail[0].get('url')

        articles.append({
            "title": entry.title,
            "link": entry.link,
            "published": time_str,
            "category": category,
            "thumbnail": thumbnail,
            "summary": getattr(entry, 'summary', '')[:200] + '...' # Add a short summary
        })
        
    return articles
