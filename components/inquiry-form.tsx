"use client";

import { FormEvent, useState } from "react";
import { ArrowIcon } from "./arrow-icon";

export function InquiryForm() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const idea = String(form.get("idea") || "").trim();
    const company = String(form.get("company") || "").trim();

    setSending(true);
    setMessage("Sending…");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, idea, company }),
      });
      if (res.ok) {
        setMessage("Sent. We’ll reply from enquiries@pixelheads.com.");
        setSending(false);
        return;
      }
    } catch {
      // fall through to the mailto fallback below
    }

    const subject = encodeURIComponent(`Pixelheads enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Pixelheads,\n\n${idea}\n\nFrom: ${name}\nEmail: ${email}`);
    setMessage("Opening a ready-to-send email to enquiries@pixelheads.com…");
    setSending(false);
    window.location.href = `mailto:enquiries@pixelheads.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
        </label>
      </div>
      <label>
        <span>What are you working on?</span>
        <textarea name="idea" rows={4} placeholder="A short note is plenty." required />
      </label>
      <input
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="form-honeypot"
      />
      <div className="form-submit-row">
        <button className="form-submit" type="submit" disabled={sending}>
          Send enquiry <ArrowIcon direction="diagonal" />
        </button>
        <p className={`form-helper${message ? " form-helper--active" : ""}`} role="status" aria-live="polite">
          {message || "Goes straight to enquiries@pixelheads.com, nowhere else."}
        </p>
      </div>
    </form>
  );
}
