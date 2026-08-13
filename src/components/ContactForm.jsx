import React, { useState } from "react";

const emptyForm = {
  name: "",
  role: "",
  company: "",
  phone: "",
  email: "",
  bio: "",
  avatar: ""
};

export default function ContactForm({ onAddContact }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.role.trim() || !form.company.trim() ||
        !form.phone.trim() || !form.email.trim() || !form.bio.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    onAddContact({
      ...form,
      name: form.name.trim(),
      role: form.role.trim(),
      company: form.company.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      bio: form.bio.trim(),
      avatar: form.avatar.trim() || "https://i.pravatar.cc/150?img=5"
    });

    setForm(emptyForm);
  }

  return (
    <aside className="form-panel">
      <div className="panel-title">
        <div className="title-icon">+</div>
        <div>
          <p className="eyebrow">NEW CARD</p>
          <h2>Add contact</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Full name <span>*</span>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Abhi Pandu" />
        </label>

        <div className="two-col">
          <label>
            Job title <span>*</span>
            <input name="role" value={form.role} onChange={handleChange} placeholder="Frontend Developer" />
          </label>
          <label>
            Company <span>*</span>
            <input name="company" value={form.company} onChange={handleChange} placeholder="Tech Corp" />
          </label>
        </div>

        <label>
          Phone <span>*</span>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
        </label>

        <label>
          Email <span>*</span>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="name@example.com" />
        </label>

        <label>
          Short bio <span>*</span>
          <textarea name="bio" value={form.bio} onChange={handleChange} rows="3" placeholder="A short description..."></textarea>
        </label>

        <label>
          Avatar URL <small>(optional)</small>
          <input name="avatar" value={form.avatar} onChange={handleChange} placeholder="https://..." />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="add-btn" type="submit">
          Add Contact <span>→</span>
        </button>
      </form>
    </aside>
  );
}