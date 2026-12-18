"use client";

import { useState } from "react";

export default function BuyExchangePage() {

  const [choice, setChoice] = useState("Buy");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setMessage(
      `${choice} request submitted for this frontend demo.`
    );
  }

  return (
    <section className="form-page">

      <form
        className="form-card"
        onSubmit={handleSubmit}
      >

        <p className="eyebrow">Book Transaction</p>

        <h1>Buy or Exchange</h1>

        <label>
          Choose an Option

          <select
            value={choice}
            onChange={(e) => setChoice(e.target.value)}
          >
            <option>Buy</option>
            <option>Exchange</option>
          </select>
        </label>

        <label>
          Book Title
          <input required placeholder="Enter book title" />
        </label>

        <label>
          Your Name
          <input required placeholder="Enter your name" />
        </label>

        <label>
          Contact Email
          <input
            type="email"
            required
            placeholder="Enter your email"
          />
        </label>

        {choice === "Exchange" && (
          <label>
            Book You Want to Offer
            <input
              required
              placeholder="Enter your book title"
            />
          </label>
        )}

        <button className="btn full">
          Submit Request
        </button>

        {message && (
          <p className="form-message">
            {message}
          </p>
        )}

      </form>

    </section>
  );
}