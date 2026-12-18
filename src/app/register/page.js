"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem(
      "bookloop-user",
      JSON.stringify({
        name: form.name,
        email: form.email,
        college: form.college
      })
    );

    setMessage("Registration successful!");
  }

  return (
    <section className="form-page">

      <form
        className="form-card"
        onSubmit={handleSubmit}
      >

        <p className="eyebrow">Join BookLoop</p>

        <h1>Student Registration</h1>

        <label>
          Full Name

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          College

          <input
            name="college"
            value={form.college}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            minLength="6"
            required
          />
        </label>

        <button className="btn full">
          Register
        </button>

        {message && (
          <p className="form-message">{message}</p>
        )}

        <p>
          Already registered?
          <Link href="/login"> Login</Link>
        </p>

      </form>

    </section>
  );
}