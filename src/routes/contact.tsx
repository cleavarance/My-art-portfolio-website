import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { contact } from "@/lib/artworks";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cleavarance Maxwell" },
      { name: "description", content: "Commissions, purchases and inquiries." },
      { property: "og:title", content: "Contact — Cleavarance Maxwell" },
      { property: "og:description", content: "Commissions, purchases and inquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "w-full border border-border bg-transparent px-3 py-2 text-sm focus:border-foreground focus:outline-none";

function Contact() {
  const [f, setF] = useState({ name: "", email: "", type: "commission", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Inquiry (${f.type}) from ${f.name}`;
    const body = `Name: ${f.name}\nEmail: ${f.email}\nType: ${f.type}\n\n${f.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-6 py-10 md:grid-cols-2">
      <div className="space-y-6">
        <h1 className="text-4xl">Contact</h1>
        <ul className="label space-y-3">
          <li><a className="hover:text-accent" href={`mailto:${contact.email}`}>Email — {contact.email}</a></li>
          <li><a className="hover:text-accent" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">Instagram — @{contact.instagram}</a></li>
          <li><a className="hover:text-accent" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp — {contact.whatsapp}</a></li>
        </ul>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="label text-muted-foreground">Name</span><input required className={field} value={f.name} onChange={set("name")} /></label>
        <label className="block"><span className="label text-muted-foreground">Email</span><input required type="email" className={field} value={f.email} onChange={set("email")} /></label>
        <label className="block"><span className="label text-muted-foreground">Type</span>
          <select className={`${field} bg-background`} value={f.type} onChange={set("type")}>
            <option value="commission">Commission</option>
            <option value="purchase">Purchase</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block"><span className="label text-muted-foreground">Message</span><textarea required rows={5} className={field} value={f.message} onChange={set("message")} /></label>
        <button className="label border border-line px-5 py-3 hover:border-foreground">Send inquiry →</button>
      </form>
    </main>
  );
}
