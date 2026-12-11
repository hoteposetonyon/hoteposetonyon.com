"use client";

import { FormEvent, useEffect, useState } from "react";

type Review = { id: number; name: string; rating: number; message: string; created_at: string };

export default function ReviewSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch("/api/reviews").then((r) => r.ok ? r.json() : { reviews: [] })
      .then((data) => setReviews(data.reviews ?? [])).catch(() => setReviews([]));
  }, []);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setNotice("");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating: Number(rating), message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your review could not be submitted.");
      setName(""); setRating("5"); setMessage("");
      setNotice("Thank you. Your review has been received and is awaiting approval before it appears publicly.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <section className="detail-panel review-panel" aria-labelledby="visitor-review-heading">
      <p className="section-kicker">Your feedback</p>
      <h2 id="visitor-review-heading">Share your experience.</h2>
      <p>Your feedback is appreciated. Every submission is reviewed before it is published on this website.</p>
      <form className="review-form" onSubmit={submitReview}>
        <label htmlFor="review-name">Your name</label>
        <input id="review-name" name="name" autoComplete="name" maxLength={70} required value={name} onChange={(e) => setName(e.target.value)} placeholder="How should I identify you?" />
        <label htmlFor="review-rating">Your rating</label>
        <select id="review-rating" value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="5">★★★★★ — Excellent</option><option value="4">★★★★☆ — Very good</option><option value="3">★★★☆☆ — Good</option><option value="2">★★☆☆☆ — Fair</option><option value="1">★☆☆☆☆ — Needs improvement</option>
        </select>
        <label htmlFor="review-message">Your review</label>
        <textarea id="review-message" required minLength={8} maxLength={1200} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share your thoughts about working with me, my projects or this portfolio." />
        <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit review"}</button>
        {notice && <p className="review-notice" role="status">{notice}</p>}
      </form>
      <div className="published-reviews">
        <p className="section-kicker">Approved reviews</p>
        {reviews.length === 0 ? <p>Approved reviews will appear here.</p> : reviews.map((review) => (
          <article className="published-review" key={review.id}>
            <p className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
            <p>{review.message}</p><p className="review-author">{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
