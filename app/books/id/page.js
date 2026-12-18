"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBooks } from "../../../lib/storage";

export default function BookDetailsPage({ params }) {

  const [book, setBook] = useState(null);

  useEffect(() => {
    const allBooks = getBooks();

    const selectedBook = allBooks.find(
      (item) => item.id === params.id
    );

    setBook(selectedBook || null);

  }, [params.id]);

  if (!book) {
    return (
      <section className="container section">
        <h1>Book Not Found</h1>
        <Link href="/books">Back to Books</Link>
      </section>
    );
  }

  return (
    <section className="container section detail-layout">

      <div className="detail-cover">
        {book.image ? (
          <img src={book.image} alt={book.title} />
        ) : (
          "BOOKLOOP"
        )}
      </div>

      <div>

        <span className="tag">
          {book.category}
        </span>

        <h1>{book.title}</h1>

        <p className="muted">
          By {book.author}
        </p>

        <h2 className="price">
          ₹{book.price}
        </h2>

        <p>
          <b>Condition:</b> {book.condition}
        </p>

        <p>
          <b>Available for:</b> {book.type}
        </p>

        <p>{book.description}</p>

        <div className="seller-box">
          <h3>Seller Details</h3>
          <p>{book.seller}</p>
          <p>{book.contact}</p>
        </div>

        <Link className="btn" href="/buy-exchange">
          Continue to Buy / Exchange
        </Link>

      </div>

    </section>
  );
}
