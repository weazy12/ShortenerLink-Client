import { ABOUT_API } from "@/services/api/about/about-api";
import { axiosInstance } from "@/services/api/axios";
import type { About } from "@/types/about";
import { useEffect, useState } from "react";
import './AboutContent.scss';

export const AboutContent = () => {
    const [aboutInfo, setAboutInfo] = useState<About | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ title: '', description: '', author: '' });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFetchAbout = async () => {
        try {
            const data = await ABOUT_API.getAll(axiosInstance);
            setAboutInfo(data);
        } catch (err) {
            console.error('Error fetching about info:', err);
        }
    };

    useEffect(() => {
        handleFetchAbout();
    }, []);

    const handleEdit = () => {
        if (!aboutInfo) return;
        setForm({ title: aboutInfo.title, description: aboutInfo.description, author: aboutInfo.author });
        setError(null);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setError(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            await ABOUT_API.put(axiosInstance, form);
            await handleFetchAbout();
            setIsEditing(false);
        } catch {
            setError('Failed to save changes');
        } finally {
            setSaving(false);
        }
    };

    if (isEditing) {
        return (
            <div className="about-content">
                <form className="about-form" onSubmit={handleSave}>
                    <div className="about-form__field">
                        <label className="about-form__label">Title</label>
                        <input
                            className="about-form__input"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="about-form__field">
                        <label className="about-form__label">Description</label>
                        <textarea
                            className="about-form__textarea"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={5}
                            required
                        />
                    </div>
                    <div className="about-form__field">
                        <label className="about-form__label">Author</label>
                        <input
                            className="about-form__input"
                            name="author"
                            value={form.author}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {error && <p className="about-form__error">{error}</p>}
                    <div className="about-form__actions">
                        <button className="about-form__btn about-form__btn--save" type="submit" disabled={saving}>
                            {saving ? 'Saving...' : 'Save'}
                        </button>
                        <button className="about-form__btn about-form__btn--cancel" type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="about-content">
            <h1 className="about-content__title">{aboutInfo?.title}</h1>
            <p className="about-content__description">{aboutInfo?.description}</p>
            <p className="about-content__author">{aboutInfo?.author}</p>
            <button className="about-content__edit-btn" onClick={handleEdit}>Edit</button>
        </div>
    );
}
