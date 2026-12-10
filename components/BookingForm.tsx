"use client";

import { useState } from "react";
import type { BookingFormData } from "@/data/types";

const field = "mt-1.5 w-full rounded-xl border border-rose/30 bg-white px-4 py-3 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20";
const chip = "block cursor-pointer rounded-full border border-rose/40 bg-white px-4 py-2 text-sm font-medium text-plum transition hover:border-rose-deep peer-checked:border-rose-deep peer-checked:bg-rose-deep peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-rose";

function Chips({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="text-sm font-semibold text-plum">{legend}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2.5">
        {options.map((o, i) => (
          <label key={o}>
            <input type="radio" name={name} value={o} defaultChecked={i === 0} className="peer sr-only" />
            <span className={chip}>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function BookingForm({ labels, treatments, clinics, slots, submit, success }: BookingFormData & { clinics: string[] }) {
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
      className="grid gap-5 rounded-3xl bg-white p-6 shadow-xl shadow-rose/10 sm:grid-cols-2 sm:p-10"
    >
      <Chips legend={labels.treatment} name="treatment" options={treatments} />
      <Chips legend={labels.clinic} name="clinic" options={clinics} />
      <label className="text-sm font-medium sm:col-span-2">{labels.date}
        <input required type="date" name="date" className={field} onFocus={(e) => (e.target.min = new Date().toLocaleDateString("en-CA"))} />
      </label>
      <Chips legend={labels.time} name="time" options={slots} />
      <label className="text-sm font-medium">{labels.name}
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-medium">{labels.phone}
        <input required type="tel" name="phone" autoComplete="tel" className={field} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">{labels.email}
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <button className="shine rounded-full bg-rose px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose/30 transition hover:bg-rose-deep sm:col-span-2">
        {submit}
      </button>
    </form>
  );
}
