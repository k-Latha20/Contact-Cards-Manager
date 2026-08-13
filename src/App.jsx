import React, { useEffect, useMemo, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function getSavedContacts(defaultContacts) {
  const saved = localStorage.getItem("contacts");

  if (saved) {
    return JSON.parse(saved);
  }

  return defaultContacts;
}
const initialContacts = [
  {
    id: 1,
    name: "Ananya Reddy",
    role: "UI/UX Designer",
    company: "Pixel Studio",
    phone: "+91 98765 43210",
    email: "ananya@example.com",
    bio: "Creates simple, accessible and beautiful digital experiences.",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 2,
    name: "Rahul Kumar",
    role: "Frontend Developer",
    company: "TechNova",
    phone: "+91 91234 56780",
    email: "rahul@example.com",
    bio: "React developer focused on responsive interfaces and clean code.",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Meera Sharma",
    role: "Product Manager",
    company: "Bright Labs",
    phone: "+91 99887 66554",
    email: "meera@example.com",
    bio: "Turns product ideas into useful solutions through teamwork.",
    avatar: "https://i.pravatar.cc/150?img=32"
  }
];

export default function App() {
  const [contacts, setContacts] = useState(() =>
  getSavedContacts(initialContacts)
);
  const [search, setSearch] = useState("");
useEffect(() => {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}, [contacts]);

  const filteredContacts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return contacts;

    return contacts.filter((contact) =>
      `${contact.name} ${contact.company}`.toLowerCase().includes(term)
    );
  }, [contacts, search]);

  function addContact(contact) {
    setContacts((current) => [
      { ...contact, id: Date.now() },
      ...current
    ]);
  }

  function deleteContact(id) {
    setContacts((current) => current.filter((contact) => contact.id !== id));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">CC</div>
          <div>
            <h1>Contact Cards</h1>
            <p>Personal contact manager</p>
          </div>
        </div>
        <div className="stats-pill">
          <span>{contacts.length}</span> contacts
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">REACT SPA</p>
            <h2>Manage your contacts beautifully.</h2>
            <p className="hero-copy">
              Add digital business cards, search your contacts instantly,
              and keep everything organized in one clean dashboard.
            </p>
          </div>
          <div className="hero-orb">✦</div>
        </section>

        <section className="workspace">
          <ContactForm onAddContact={addContact} />

          <div className="list-panel">
            <div className="list-heading">
              <div>
                <p className="eyebrow">DIRECTORY</p>
                <h2>Your contacts</h2>
              </div>
              <div className="search-wrap">
                <span>⌕</span>
                <input
                  type="search"
                  placeholder="Search name or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search contacts"
                />
              </div>
            </div>

            <ContactList
              contacts={filteredContacts}
              hasContacts={contacts.length > 0}
              search={search}
              onDelete={deleteContact}
            />
          </div>
        </section>
      </main>

      <footer>
        <span>Contact Cards Manager</span>
        <span>Built with React + Hooks</span>
      </footer>
    </div>
  );
}