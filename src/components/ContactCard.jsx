import React from "react";
export default function ContactCard({ contact, onDelete }) {
  return (
    <article className="contact-card">
      <div className="card-top">
        <img
          className="avatar"
          src={contact.avatar}
          alt={`${contact.name} avatar`}
          onError={(e) => {
            e.currentTarget.src = "https://i.pravatar.cc/150?img=5";
          }}
        />
        <button
          className="delete-btn"
          type="button"
          onClick={() => onDelete(contact.id)}
          aria-label={`Delete ${contact.name}`}
          title="Delete contact"
        >
          ×
        </button>
      </div>

      <h3>{contact.name}</h3>
      <p className="role">{contact.role}</p>
      <p className="company">⌂ {contact.company}</p>

      <div className="card-divider"></div>

      <a href={`tel:${contact.phone}`} className="contact-line">
        <span>☎</span> {contact.phone}
      </a>
      <a href={`mailto:${contact.email}`} className="contact-line email-line">
        <span>✉</span> {contact.email}
      </a>

      <p className="bio">{contact.bio}</p>
    </article>
  );
}