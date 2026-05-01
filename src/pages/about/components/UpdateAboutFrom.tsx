
interface UpdateAboutFormProps {
  form: { title: string; description: string; author: string };
  saving: boolean;
  error: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const UpdateAboutFrom = ({ form, saving, error, onChange, onSubmit, onCancel }: UpdateAboutFormProps) => {
  return (
    <form className="about-form" onSubmit={onSubmit}>
      <div className="about-form__field">
        <label className="about-form__label">Title</label>
        <input
          className="about-form__input"
          name="title"
          value={form.title}
          onChange={onChange}
          required
        />
      </div>
      <div className="about-form__field">
        <label className="about-form__label">Description</label>
        <textarea
          className="about-form__textarea"
          name="description"
          value={form.description}
          onChange={onChange}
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
          onChange={onChange}
          required
        />
      </div>
      {error && <p className="about-form__error">{error}</p>}
      <div className="about-form__actions">
        <button className="about-form__btn about-form__btn--save" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button className="about-form__btn about-form__btn--cancel" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};
