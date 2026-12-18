"use client";

import { useState } from "react";
import { getBooks, saveBooks } from "../../lib/storage";

export default function UploadPage() {

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Engineering",
    price: "",
    condition: "Good",
    type: "Sell",
    description: "",
    seller: "",
    contact: "",
    image: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {

    const { name, value, files } = e.target;

    if (name === "image" && files?.[0]) {

      const reader = new FileReader();

      reader.onload = () => {
        setForm((previous) => ({
          ...previous,
          image: reader.result
        }));
      };

      reader.readAsDataURL(files[0]);

    } else {

      setForm((previous) => ({
        ...previous,
        [name]: value
      }));

    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const books = getBooks();

    const newBook = {
      ...form,
      id: String(Date.now()),
      price: Number(form.price)
    };

    books.unshift(newBook);

    saveBooks(books);

    setMessage("Book uploaded successfully!");
  }

  return (
    <section className="form-page">

      <form
        className="form-card wide"
        onSubmit={handleSubmit}
      >

        <p className="eyebrow">Share a Book</p>

        <h1>Upload a Book</h1>

        <label>
          Book Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Author
          <input
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Engineering</option>
            <option>Science</option>
            <option>Commerce</option>
            <option>Arts</option>
            <option>Novels</option>
            <option>Competitive Exams</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Price (₹)
          <input
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Condition
          <select
            name="condition"
            value={form.condition}
            onChange={handleChange}
          >
            <option>Like New</option>
            <option>Good</option>
            <option>Used</option>
          </select>
        </label>

        <label>
          Listing Type
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option>Sell</option>
            <option>Exchange</option>
            <option>Sell or Exchange</option>
          </select>
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Your Name
          <input
            name="seller"
            value={form.seller}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Contact Email
          <input
            name="contact"
            type="email"
            value={form.contact}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Book Photo
          <input
            name="image"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </label>

        <button className="btn full">
          Add Book
        </button>

        {message && (
          <p className="form-message">{message}</p>
        )}

      </form>

    </section>
  );
}