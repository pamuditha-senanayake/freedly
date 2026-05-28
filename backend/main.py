import os
import re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import feedparser
from datetime import datetime

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

def clean_html(raw_html):
    if not raw_html:
        return ""
    # Strip HTML tags
    cleanr = re.compile('<.*?>')
    cleantext = re.sub(cleanr, '', raw_html)
    # Decode basic HTML entities
    cleantext = cleantext.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')
    return cleantext.strip()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def parse_feed_entry(entry, source_title):
    # Try parsing date
    dt = None
    if hasattr(entry, 'published_parsed') and entry.published_parsed:
        try:
            dt = datetime(*entry.published_parsed[:6])
        except:
            pass
    
    if not dt:
        # Try to parse string date
        pub_str = entry.get('published')
        if pub_str:
            try:
                dt = datetime.strptime(pub_str, "%a, %d %b %Y %H:%M:%S %z")
            except:
                try:
                    dt = datetime.fromisoformat(pub_str.replace("Z", "+00:00"))
                except:
                    dt = datetime.utcnow()
        else:
            dt = datetime.utcnow()

    time_str = dt.strftime("%B %d, %Y")

    # Get categories if available
    category = source_title or "Blockchain News"
    if hasattr(entry, 'tags') and len(entry.tags) > 0:
        category = entry.tags[0].term.title()

    # Get thumbnail if available
    thumbnail = None
    if hasattr(entry, 'media_content') and len(entry.media_content) > 0:
        thumbnail = entry.media_content[0].get('url')
    elif hasattr(entry, 'media_thumbnail') and len(entry.media_thumbnail) > 0:
        thumbnail = entry.media_thumbnail[0].get('url')

    # Fallback: extract img src from summary HTML
    summary_html = getattr(entry, 'summary', '')
    if not thumbnail and summary_html:
        img_match = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', summary_html)
        if img_match:
            thumbnail = img_match.group(1)

    clean_summary = clean_html(summary_html)
    if len(clean_summary) > 300:
        clean_summary = clean_summary[:300].strip() + "..."

    return {
        "title": getattr(entry, 'title', 'No Title'),
        "link": getattr(entry, 'link', ''),
        "published": time_str,
        "published_dt": dt,
        "category": category,
        "thumbnail": thumbnail,
        "summary": clean_summary
    }

@app.get("/news")
def get_news():
    urls = os.getenv("RSS_FEED_URLS", "https://cointelegraph.com/rss").split(",")
    all_articles = []
    
    for url in urls:
        url = url.strip()
        if not url:
            continue
        try:
            feed = feedparser.parse(url)
            source_title = getattr(feed.feed, 'title', '')
            for entry in feed.entries:
                article = parse_feed_entry(entry, source_title)
                all_articles.append(article)
        except Exception as e:
            print(f"Error parsing feed {url}: {e}")
            
    # Sort all articles by published_dt descending
    all_articles.sort(key=lambda x: x["published_dt"], reverse=True)
    
    # Return top 20 articles
    serialized = []
    for art in all_articles[:20]:
        serialized.append({
            "title": art["title"],
            "link": art["link"],
            "published": art["published"],
            "category": art["category"],
            "thumbnail": art["thumbnail"],
            "summary": art["summary"]
        })
    return serialized

@app.get("/search")
def search_news(q: str = ""):
    if not q:
        return []
    
    articles = get_news()
    query_lower = q.lower()
    
    filtered = []
    for art in articles:
        if query_lower in art["title"].lower() or query_lower in art["summary"].lower():
            filtered.append(art)
            
    return filtered

