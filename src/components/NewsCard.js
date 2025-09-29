import React from "react";
import "./NewsCard.css";

const NewsCard = ({ article }) => {
  const {
    title,
    urlToImage,
    description,
    publishedAt,
    url,
    source,
    author,
  } = article;

  const dt = new Date(publishedAt).toLocaleString();

  return (
    <div className="news-card">
      {urlToImage && (
        <img src={urlToImage} alt={title} className="news-image" />
      )}
      <div className="news-content">
        <h3 className="news-title">{title}</h3>
        <p className="news-meta">
          {source?.name} &nbsp;|&nbsp; {author ?? "Unknown"} &nbsp;|&nbsp; {dt}
        </p>
        <p className="news-desc">{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer">
          Read full article
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
