"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site-data";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(
      `[NTCD Inquiry] ${service || "General Enquiry"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    );

    setStatus("ready");
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="form-panel">
      <form onSubmit={handleSubmit}>
        <div className="field-group">
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" placeholder="Enter your name" required />
          </div>
          <div className="field">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" type="text" placeholder="Company name" />
          </div>
        </div>

        <div className="field-group">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="name@company.com" required />
          </div>
          <div className="field">
            <label htmlFor="service">Service</label>
            <select id="service" name="service" defaultValue="Software Development">
              <option>Software Development</option>
              <option>Networking, Cloud & Datacenter</option>
              <option>Cyber Security</option>
              <option>Cyber Academy</option>
              <option>General Enquiry</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="message">Project summary</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us about the challenge, timeline, and expected outcome."
            required
          />
        </div>

        <div className="button-row">
          <button className="button" type="submit">
            Send inquiry
          </button>
          {status === "ready" ? (
            <span className="muted">Your email app will open with the inquiry drafted.</span>
          ) : null}
        </div>
      </form>
    </div>
  );
}
