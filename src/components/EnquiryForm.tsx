"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/site";

// Accepts Indian and international numbers: 10–15 digits, optional +, spaces or hyphens.
const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{8,18}[0-9]$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function phoneDigits(value: string) {
  return value.replace(/\D/g, "").length;
}

const field =
  "mt-1 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-navy shadow-sm outline-none placeholder:text-slate-500 focus:border-navy focus:ring-2 focus:ring-navy/15";

export default function EnquiryForm({
  defaultDestination = "",
  submitLabel = "Send on WhatsApp",
}: {
  defaultDestination?: string;
  submitLabel?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [dates, setDates] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Enter your name and phone number so the team can reply.");
      return;
    }
    const digits = phoneDigits(phone);
    if (!PHONE_PATTERN.test(phone.trim()) || digits < 10 || digits > 15) {
      setError("Enter a valid phone number, for example +91 96298 79026.");
      return;
    }
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      setError("Check the email address, or leave it empty.");
      return;
    }
    setError("");
    trackEvent("generate_lead", { form: "enquiry", destination: destination.trim() || undefined });
    const text = [
      "Hello Christ Holidays, I would like to enquire about a trip.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
      destination.trim() && `Destination: ${destination.trim()}`,
      dates.trim() && `Travel dates: ${dates.trim()}`,
      message.trim() && `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappLink(text);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="enquiry-name" className="text-sm font-semibold text-navy">
          Your name
        </label>
        <input id="enquiry-name" name="name" type="text" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="enquiry-phone" className="text-sm font-semibold text-navy">
          Phone number
        </label>
        <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="enquiry-email" className="text-sm font-semibold text-navy">
          Email <span className="font-normal text-slate-600">(optional)</span>
        </label>
        <input id="enquiry-email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="enquiry-destination" className="text-sm font-semibold text-navy">
          Destination or trip type
        </label>
        <input id="enquiry-destination" name="destination" type="text" value={destination} onChange={(event) => setDestination(event.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="enquiry-dates" className="text-sm font-semibold text-navy">
          Travel dates
        </label>
        <input id="enquiry-dates" name="dates" type="text" placeholder="For example, 12–16 April" value={dates} onChange={(event) => setDates(event.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="enquiry-message" className="text-sm font-semibold text-navy">
          Message
        </label>
        <textarea id="enquiry-message" name="message" rows={4} value={message} onChange={(event) => setMessage(event.target.value)} className={`${field} h-auto py-3`} />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-800">
          {error}
        </p>
      )}
      <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy-light">
        {submitLabel}
      </button>
      <p className="text-xs leading-relaxed text-slate-600">
        This opens WhatsApp with your message to the Salem number. Nothing is stored on the website.
      </p>
    </form>
  );
}
