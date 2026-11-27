"use client";

import { FormEvent, useState } from "react";
import Navbar from "../components/Navbar";
import { ArrowUpRight } from "lucide-react";

const bookingTypes = [["Lounge table", "Seats 2 to 8"], ["Restaurant table", "Seats 2 to 12"], ["Club VIP booth", "Bottle service included"], ["Event hall", "Up to 400 guests"]];
const times = ["12:00", "14:00", "16:00", "18:00", "19:30", "21:00", "22:30"];

export default function BookingPage() {
  const [type, setType] = useState(bookingTypes[0][0]); const [date, setDate] = useState(""); const [guests, setGuests] = useState("2"); const [time, setTime] = useState("18:00"); const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  return <main className="booking-page"><Navbar /><div className="booking-layout"><form className="booking-form" id="booking-form" onSubmit={submit}><h1>Book your spot</h1><p className="booking-intro">Choose a service, a date and a time. We confirm every request by phone or email.</p><section><h2>1. What are you booking?</h2><div className="booking-types">{bookingTypes.map(([label, detail]) => <label className={`booking-type ${type === label ? "selected" : ""}`} key={label}><input type="radio" name="booking-type" checked={type === label} onChange={() => setType(label)} /><span><strong>{label}</strong><small>{detail}</small></span></label>)}</div></section><section><h2>2. When, and how many?</h2><div className="booking-fields"><label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><label>Guests<input type="number" min="1" value={guests} onChange={(event) => setGuests(event.target.value)} /></label></div><div className="time-options">{times.map((slot) => <button className={time === slot ? "selected" : ""} type="button" key={slot} onClick={() => setTime(slot)}>{slot}</button>)}</div></section><section><h2>3. Your details</h2><div className="booking-fields"><label>Full name<input required name="name" /></label><label>Phone<input required name="phone" type="tel" /></label><label>Email<input name="email" type="email" /></label></div></section><button className="button button-primary booking-submit" type="submit">{sent ? "Request sent" : "Send booking request"} <ArrowUpRight size={15} aria-hidden="true" /></button></form><aside className="booking-summary"><h2>Your request</h2><dl><div><dt>Service</dt><dd>{type}</dd></div><div><dt>Date</dt><dd>{date || "[DATE]"}</dd></div><div><dt>Time</dt><dd>{time}</dd></div><div><dt>Guests</dt><dd>{guests || "2"}</dd></div></dl><button className="button button-primary" type="submit" form="booking-form">Send booking request</button></aside></div></main>;
}
