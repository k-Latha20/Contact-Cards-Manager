import React from "react";
import ContactCard from "./ContactCard";

export default function ContactList({ contacts, hasContacts, search, onDelete }) {
  if (!hasContacts) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◎</div>
        <h3>No contacts yet</h3>
        <p>Add your first contact using the form.</p>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⌕</div>
        <h3>No matches</h3>
        <p>No contacts found for “{search}”. Try another name or company.</p>
      </div>
    );
  }

  return (
    <div className="contact-grid">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}