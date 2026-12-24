"use client";
import { Button } from "../ui/Button";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

const labelClass = "text-sm font-medium leading-relaxed text-ink-faint";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("delivery");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setError(
        "Your message could not be sent. Your draft is still here — try again or email me directly.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div hidden aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <fieldset
        disabled={status === "sending"}
        className="flex min-w-0 flex-col gap-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              value={form.name}
              onChange={set("name")}
              placeholder="Jane Doe"
              className="field w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={form.email}
              onChange={set("email")}
              placeholder="jane@company.com"
              className="field w-full rounded-xl px-4 py-3 text-base"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            maxLength={5000}
            value={form.message}
            onChange={set("message")}
            placeholder="A sentence or two is plenty to start."
            className="field w-full resize-y rounded-xl px-4 py-3 text-base"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="primary"
            type="submit"
            loading={status === "sending"}
            className="group"
          >
            {status === "sending" ? "Sending…" : "Send message"}
            <ArrowRight
              size={17}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Button>

          <p
            role="status"
            className="text-sm font-semibold leading-relaxed text-ink-soft"
          >
            {status === "sent"
              ? "Message sent — thank you for getting in touch."
              : status === "error"
                ? error
                : ""}
          </p>
        </div>
      </fieldset>
    </form>
  );
};

export default ContactForm;
