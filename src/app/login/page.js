"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    localStorage.setItem(
      "bookloop-user",
      JSON.stringify({ email })
    );

    setMessage("Demo login successful!");
  }

  return (
    <section className="form-page">

      <form
        className="form-card"
        onSubmit={handleSubmit}
      >

        <p className="eyebrow">Welcome Back</p>

        <h1>Student Login</h1>

        <label>
          Email

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button className="btn full">
          Login
        </button>

        {message && (
          <p className="form-message">{message}</p>
        )}

        <p>
          New to BookLoop?
          <Link href="/register"> Create an account</Link>
        </p>

      </form>

    </section>
  );
}