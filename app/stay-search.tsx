"use client";

import { useEffect, useId, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { RoomSlug } from "@/data/rooms";
import { stayUrl } from "@/features/stay/selection";
import { arrivalBounds, validateStaySearch, type StaySearchErrors, type StaySearchValues } from "@/features/stay/stay-search";
import styles from "./stay-search.module.css";

export function StaySearch({ initialValues, category, id = "stay-search" }: { initialValues?: StaySearchValues | null; category?: RoomSlug; id?: string } = {}) {
  const fieldPrefix = useId();
  const router = useRouter();
  const [navigating, startTransition] = useTransition();
  const [bounds, setBounds] = useState<{ min: string; max: string } | null>(null);
  const [errors, setErrors] = useState<StaySearchErrors>({});

  useEffect(() => {
    const update = () => setBounds(arrivalBounds());
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      arrival: String(data.get("arrival") ?? ""),
      nights: Number(data.get("nights")),
      adults: Number(data.get("adults")),
    };
    const nextErrors = validateStaySearch(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const field = form.elements.namedItem(Object.keys(nextErrors)[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    startTransition(() => router.push(stayUrl("/stay", { ...values, category })));
  }

  return (
    <section id={id} tabIndex={-1} aria-label="Find a demo stay">
      <form className={`${styles.form} page-width`} noValidate onSubmit={submit} aria-describedby={`${fieldPrefix}-disclosure`}>
        <div className={styles.field}>
          <label htmlFor={`${fieldPrefix}-arrival`}>Arrival</label>
          <input id={`${fieldPrefix}-arrival`} name="arrival" type="date" required defaultValue={initialValues?.arrival ?? ""} min={bounds?.min} max={bounds?.max}
            aria-invalid={!!errors.arrival} aria-describedby={errors.arrival ? `${fieldPrefix}-arrival-error` : undefined} />
          {errors.arrival && <p id={`${fieldPrefix}-arrival-error`} role="alert" className={styles.error}>{errors.arrival}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${fieldPrefix}-nights`}>Duration</label>
          <select id={`${fieldPrefix}-nights`} name="nights" defaultValue={String(initialValues?.nights ?? 1)} aria-invalid={!!errors.nights} aria-describedby={errors.nights ? `${fieldPrefix}-nights-error` : undefined}>
            {Array.from({ length: 30 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} {index === 0 ? "night" : "nights"}</option>)}
          </select>
          {errors.nights && <p id={`${fieldPrefix}-nights-error`} role="alert" className={styles.error}>{errors.nights}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${fieldPrefix}-adults`}>Guests</label>
          <select id={`${fieldPrefix}-adults`} name="adults" defaultValue={String(initialValues?.adults ?? 2)} aria-invalid={!!errors.adults} aria-describedby={errors.adults ? `${fieldPrefix}-adults-error` : undefined}>
            <option value="1">1 adult</option><option value="2">2 adults</option>
          </select>
          {errors.adults && <p id={`${fieldPrefix}-adults-error`} role="alert" className={styles.error}>{errors.adults}</p>}
        </div>
        <button type="submit" className={`button button--solid ${styles.submit}`} disabled={!bounds || navigating} aria-busy={navigating}>{navigating ? "Updating selection…" : "Compare rooms"}</button>
      </form>
      <div className={`${styles.feedback} page-width`}>
        <p id={`${fieldPrefix}-disclosure`}>Fictional hotel. Demo selection only; no availability checks or real bookings.</p>
        <noscript><p>JavaScript is needed for date selection. You can still <a href="/rooms">browse the room pages</a>.</p></noscript>
      </div>
    </section>
  );
}
