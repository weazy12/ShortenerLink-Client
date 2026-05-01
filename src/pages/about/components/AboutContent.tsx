import { ABOUT_API } from "@/services/api/about/about-api";
import apiClient from "@/services/auth/apiClient";
import type { About } from "@/types/about";
import { useEffect, useState } from "react";
import { UpdateAboutFrom } from "./UpdateAboutFrom";
import './AboutContent.scss';
import { useAuth } from "@/hooks/useAuth";

export const AboutContent = () => {
    const [aboutInfo, setAboutInfo] = useState<About | null>(null);
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ title: '', description: '', author: '' });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFetchAbout = async () => {
        try {
            const data = await ABOUT_API.getAll(apiClient);
            setAboutInfo(data);
        } catch (err) {
            console.error('Error fetching about info:', err);
        }
    };

    const isAdmin = user?.roles.includes('Admin');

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
            await ABOUT_API.put(apiClient, form);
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
                <UpdateAboutFrom
                    form={form}
                    saving={saving}
                    error={error}
                    onChange={handleChange}
                    onSubmit={handleSave}
                    onCancel={handleCancel}
                />
            </div>
        );
    }

    return (
        <div className="about-content">
            <h1 className="about-content__title">{aboutInfo?.title}</h1>
            <p className="about-content__description">{aboutInfo?.description}</p>
            <p className="about-content__author">{aboutInfo?.author}</p>
            {isAdmin && (
                <button className="about-content__edit-btn" onClick={handleEdit}>
                    Edit
                </button>
            )}
        </div>
    );
}
