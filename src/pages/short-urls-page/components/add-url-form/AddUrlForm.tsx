
import { useState } from 'react'
import { axiosInstance } from '@/services/api/axios'
import { ShortLinkAPI } from '@/services/api/stortLink/shortlink-api'
import './AddUrlForm.scss'

interface AddUrlFormProps {
  onAdded?: () => void
}

export const AddUrlForm = ({ onAdded }: AddUrlFormProps) => {
  const [longUrl, setLongUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!longUrl.trim()) return

    setLoading(true)
    setError(null)

    try {
      await ShortLinkAPI.post(axiosInstance, longUrl.trim())
      setLongUrl('')
      onAdded?.()
    } catch {
      setError('Failed to shorten URL')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="add-url-form" onSubmit={handleSubmit}>
      <input
        className="add-url-form__input"
        type="text"
        placeholder="Enter long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        disabled={loading}
      />
      <button className="add-url-form__button" type="submit" disabled={loading || !longUrl.trim()}>
        {loading ? 'Shortening...' : 'Shorten'}
      </button>
      {error && <span className="add-url-form__error">{error}</span>}
    </form>
  )
}
