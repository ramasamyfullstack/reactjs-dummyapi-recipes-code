import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import "./NewsList.css";

const API_KEY = "b2d1d945dd0a440ead4491977a22a9fb";

const NewsList = ({ query }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // For pagination / load more
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setPage(1); // reset page when query changes
  }, [query]);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);

      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - 30); // last 30 days, you can adjust
      const fromStr = fromDate.toISOString().split("T")[0];

      const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        query
      )}&from=${fromStr}&sortBy=publishedAt&pageSize=${pageSize}&page=${page}&apiKey=${API_KEY}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.status === "ok") {
          if (page === 1) {
            setArticles(data.articles);
          } else {
            // append on load more
            setArticles((prev) => [...prev, ...data.articles]);
          }
        } else {
          setError(data.message || "Error fetching news");
        }
      } catch (err) {
        setError(err.message || "Network error");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [query, page]);

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div className="news-list">
      {loading && page === 1 && <p>Loading news...</p>}
      {error && <p className="error">{error}</p>}

      {articles.length === 0 && !loading && !error && (
        <p>No articles found for “{query}”.</p>
      )}

      <div className="cards-container">
        {articles.map((art, idx) => (
          <NewsCard key={idx} article={art} />
        ))}
      </div>

      {articles.length >= pageSize && !loading && (
        <div className="load-more-wrapper">
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}

      {loading && page > 1 && <p>Loading more...</p>}
    </div>
  );
};

export default NewsList;
