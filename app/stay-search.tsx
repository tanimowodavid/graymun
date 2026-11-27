"use client";

import { useEffect, useState, type FormEvent } from "react";
import { arrivalBounds, validateStaySearch, type StaySearchErrors } from "@/features/stay/stay-search";
import styles from "./stay-search.module.css";

export function StaySearch() {
  const [bounds, setBounds] = useState<{ min: string; max: string } | null>(null);
  const [errors, setErrors] = useState<StaySearchErrors>({});
  const [summary, setSummary] = useState("");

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
      setSummary("");
      const field = form.elements.namedItem(Object.keys(nextErrors)[0]);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    const arrival = new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(`${values.arrival}T12:00:00`));
    setSummary(`Compare rooms for ${arrival}, ${values.nights} ${values.nights === 1 ? "night" : "nights"}, ${values.adults} ${values.adults === 1 ? "adult" : "adults"}. This selection does not create a booking.`);
    const heading = document.getElementById("rooms-title");
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start" });
  }

  return (
    <section id="stay-search" tabIndex={-1} aria-label="Find a demo stay">
      <form className={`${styles.form} page-width`} noValidate onSubmit={submit} aria-describedby="stay-disclosure">
        <div className={styles.field}>
          <label htmlFor="arrival">Arrival</label>
          <input id="arrival" name="arrival" type="date" required min={bounds?.min} max={bounds?.max}
            aria-invalid={!!errors.arrival} aria-describedby={errors.arrival ? "arrival-error" : undefined} />
          {errors.arrival && <p id="arrival-error" role="alert" className={styles.error}>{errors.arrival}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="nights">Duration</label>
          <select id="nights" name="nights" defaultValue="1" aria-invalid={!!errors.nights} aria-describedby={errors.nights ? "nights-error" : undefined}>
            {Array.from({ length: 30 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} {index === 0 ? "night" : "nights"}</option>)}
          </select>
          {errors.nights && <p id="nights-error" role="alert" className={styles.error}>{errors.nights}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="adults">Guests</label>
          <select id="adults" name="adults" defaultValue="2" aria-invalid={!!errors.adults} aria-describedby={errors.adults ? "adults-error" : undefined}>
            <option value="1">1 adult</option><option value="2">2 adults</option>
          </select>
          {errors.adults && <p id="adults-error" role="alert" className={styles.error}>{errors.adults}</p>}
        </div>
        <button type="submit" className={`button button--solid ${styles.submit}`} disabled={!bounds}>Explore rooms</button>
      </form>
      <div className={`${styles.feedback} page-width`}>
        <p id="stay-disclosure">Fictional hotel. Demo selection only; no availability checks or real bookings.</p>
        <p role="status" className={styles.summary}>{summary}</p>
        <noscript><p>JavaScript is needed for date selection. You can still <a href="#rooms">browse the rooms below</a>.</p></noscript>
      </div>
    </section>
  );
}
