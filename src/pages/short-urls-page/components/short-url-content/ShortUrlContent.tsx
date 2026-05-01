import { useEffect, useState } from 'react'
import apiClient from '@/services/auth/apiClient'
import { ShortLinkAPI } from '@/services/api/stortLink/shortlink-api'
import type { ShortLink } from '@/types/shortLink'
import { AddUrlForm } from '../add-url-form/AddUrlForm'
import './ShortUrlContent.scss'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export const ShortUrlContent = () => {
  const [shortLinks, setShortLinks] = useState<ShortLink[]>([])
  const { user } = useAuth();
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate();

  const fetchShortLinks = async () => {
    try {
      const data = await ShortLinkAPI.getAll(apiClient)
      setShortLinks(data)
    } catch {
      setError('Failed to fetch short links')
    } finally {
      setLoading(false)
    }
  }
  const handleDetails = (id: number) => {
    navigate(`/urls/${id}`);
  }

  const handleDelete = async (id: number) => {
    try {
      await ShortLinkAPI.delete(apiClient, id)
      await fetchShortLinks()
    } catch {
      setError('Failed to delete short link')
    }
  }

  const isAdmin = user?.roles.includes('Admin');

  useEffect(() => {
    fetchShortLinks()
  }, [])

  return (
    <div className="short-url-content">
      <AddUrlForm onAdded={fetchShortLinks} shortLinks={shortLinks} />
      {loading && <div className="short-url-status">Loading...</div>}
      {error && <div className="short-url-status error">{error}</div>}
      {!loading && !error && (
      <table className="short-url-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Long URL</th>
            <th>Short URL</th>
            <th>Created At</th>
            <th>User</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shortLinks.map((link) => (
            <tr key={link.id}>
              <td>{link.id}</td>
              <td>
                <a href={link.longUrl} target="_blank" rel="noreferrer">
                  {link.longUrl}
                </a>
              </td>
              <td>
                <a href={link.shortUrl} target="_blank" rel="noreferrer">
                  {link.shortUrl}
                </a>
              </td>
              <td>{new Date(link.createdAt).toLocaleDateString('uk-UA')}</td>
              <td>{link.userName}</td>
              <td>
                <div className="short-url-table__actions">
                  <button className="short-url-table__btn short-url-table__btn--details" onClick={() => handleDetails(link.id)}>
                    Details
                  </button>
                  {(isAdmin || link.userId === user?.id) && (
                    <button className="short-url-table__btn short-url-table__btn--delete" onClick={() => handleDelete(link.id)}>Delete</button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
    </div>
  )
}
