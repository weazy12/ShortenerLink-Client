import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { axiosInstance } from '@/services/api/axios';
import { ShortLinkAPI } from '@/services/api/stortLink/shortlink-api';
import type { ShortLink } from '@/types/shortLink';
import './ShortUrlInfoContent.scss';

export const ShortUrlInfoContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shortLink, setShortLink] = useState<ShortLink | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchShortLink = async () => {
    try {
      const data = await ShortLinkAPI.getById(axiosInstance, Number(id));
      setShortLink(data);
    } catch {
      setError('Failed to fetch short link');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShortLink();
  }, [id]);

  if (loading) return <div className="short-url-info__status">Loading...</div>;
  if (error) return <div className="short-url-info__status error">{error}</div>;
  if (!shortLink) return null;

  return (
    <div className="short-url-info">
      <button className="short-url-info__back" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <h1 className="short-url-info__title">Short URL Info</h1>
      <div className="short-url-info__card">
        <div className="short-url-info__row">
          <span className="short-url-info__label">ID</span>
          <span className="short-url-info__value">{shortLink.id}</span>
        </div>
        <div className="short-url-info__row">
          <span className="short-url-info__label">Long URL</span>
          <a className="short-url-info__value short-url-info__link" href={shortLink.longUrl} target="_blank" rel="noreferrer">
            {shortLink.longUrl}
          </a>
        </div>
        <div className="short-url-info__row">
          <span className="short-url-info__label">Short URL</span>
          <a className="short-url-info__value short-url-info__link" href={shortLink.shortUrl} target="_blank" rel="noreferrer">
            {shortLink.shortUrl}
          </a>
        </div>
        <div className="short-url-info__row">
          <span className="short-url-info__label">Created At</span>
          <span className="short-url-info__value">{new Date(shortLink.createdAt).toLocaleString()}</span>
        </div>
        <div className="short-url-info__row">
          <span className="short-url-info__label">User</span>
          <span className="short-url-info__value">{shortLink.userName}</span>
        </div>
      </div>
    </div>
  );
};
