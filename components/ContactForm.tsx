"use client";

import { useState } from "react";
import type { ContactFormData } from "@/data/types";

const field = "w-full rounded-xl border border-rose/30 bg-white px-4 py-3 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20";

export default function ContactForm({ labels, interests, submit, success }: ContactFormData) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-sm" role="status">
        <p className="text-5xl">{success.icon}</p>
        <h2 className="mt-4 text-2xl font-bold">{success.title}</h2>
        <p className="mt-2 text-ink/75">{success.text}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-10"
    >
      <label className="text-sm font-medium">{labels.name}
        <input required name="name" className={`${field} mt-1.5`} autoComplete="name" />
      </label>
      <label className="text-sm font-medium">{labels.email}
        <input required type="email" name="email" className={`${field} mt-1.5`} autoComplete="email" />
      </label>
      <label className="text-sm font-medium">{labels.phone}
        <input type="tel" name="phone" className={`${field} mt-1.5`} autoComplete="tel" />
      </label>
      <label className="text-sm font-medium">{labels.interest}
        <select name="interest" className={`${field} mt-1.5`} defaultValue={interests[0]}>
          {interests.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">{labels.message}
        <textarea name="message" rows={5} className={`${field} mt-1.5`} />
      </label>
      <button className="rounded-full bg-rose px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose/30 transition hover:bg-rose-deep sm:col-span-2 sm:w-fit">
        {submit}
      </button>
    </form>
  );
}
