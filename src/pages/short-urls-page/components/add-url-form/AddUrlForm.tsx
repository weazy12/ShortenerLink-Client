
import { useState } from 'react'
import apiClient from '@/services/auth/apiClient'
import { ShortLinkAPI } from '@/services/api/stortLink/shortlink-api'
import type { ShortLink } from '@/types/shortLink'
import { SHORTLINK_VALIDATION } from '@/validations/shortlink-schema'
import './AddUrlForm.scss'

interface AddUrlFormProps {
  onAdded?: () => void
  shortLinks?: ShortLink[]
}

export const AddUrlForm = ({ onAdded, shortLinks = [] }: AddUrlFormProps) => {
  const [longUrl, setLongUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = longUrl.trim()

    const validationError = await SHORTLINK_VALIDATION.validate(trimmed, shortLinks)
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError(null)

    try {
      await ShortLinkAPI.post(apiClient, trimmed)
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
