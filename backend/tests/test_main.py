from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_get_news():
    response = client.get("/news")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    if len(data) > 0:
        article = data[0]
        assert "title" in article
        assert "link" in article
        assert "published" in article
        assert "category" in article
