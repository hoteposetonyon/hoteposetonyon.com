import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Meeting",
  description: "Schedule a 30-minute conversation with Hotepo Setonyon.",
  alternates: { canonical: `${site.url}/book-meeting` },
  openGraph: {
    title: "Book a Meeting | Hotepo Setonyon",
    description: "Choose a convenient time for a 30-minute conversation.",
    url: `${site.url}/book-meeting`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Meeting | Hotepo Setonyon",
    description: "Choose a convenient time for a 30-minute conversation.",
    images: ["/opengraph-image"],
  },
};

const bookingUrl = "https://calendly.com/hoteposetonyon/30min";

export default function BookMeetingPage() {
  return (
    <main id="main-content" className="detail-page booking-page">
      <div className="container detail-container booking-container">
        <Link className="detail-back" href="/">← Back to portfolio</Link>
        <p className="section-kicker">Booking / 30-minute meeting</p>
        <h1>Let&apos;s make time for <span className="gradient-text">a conversation.</span></h1>
        <p className="detail-intro">Choose a date and time that works for you. Once your booking is confirmed, Calendly will send the meeting details.</p>
        <section className="booking-panel" aria-label="Calendly booking calendar">
          <div className="booking-panel-heading">
            <div>
              <p className="section-kicker">Schedule directly</p>
              <h2>Book a 30-minute meeting</h2>
            </div>
            <span className="booking-duration">30 min · Online</span>
          </div>
          <div className="booking-direct-action">
            <p>Calendar not loading? You can book directly on Calendly.</p>
            <a className="button button-primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Open Calendly booking ↗</a>
          </div>
          <iframe
            title="Schedule a 30-minute meeting with Hotepo Setonyon using Calendly"
            src={bookingUrl}
            width="100%"
            height="760"
            frameBorder="0"
            loading="lazy"
            allow="payment"
          />
          <p className="booking-fallback">If the embedded calendar is unavailable, use the direct Calendly booking link above.</p>
        </section>
        <p className="detail-note">Your booking is managed securely by Calendly. Google Meet availability depends on the location configured for this Calendly event.</p>
      </div>
    </main>
  );
}
