"use client";

import { useEffect, useState } from "react";
import BookCard from "../../components/BookCard";
import { getBooks, saveBooks } from "../../lib/storage";

export default function MyListingsPage() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(getBooks());
  }, []);

  function removeBook(id) {

    const updatedBooks = books.filter(
      (book) => book.id !== id
    );

    saveBooks(updatedBooks);

    setBooks(updatedBooks);
  }

  return (
    <section className="container section">

      <p className="eyebrow">Your Books</p>

      <h1 className="page-title">
        My Listings
      </h1>

      <p className="muted">
        Books currently saved in this browser.
      </p>

      {books.length > 0 ? (

        <div className="book-grid">

          {books.map((book) => (
            <div key={book.id}>

              <BookCard book={book} />

              <button
                className="btn btn-danger full"
                onClick={() => removeBook(book.id)}
              >
                Remove Listing
              </button>

            </div>
          ))}

        </div>

      ) : (

        <p className="empty-state">
          No listings yet. Upload your first book.
        </p>

      )}

    </section>
  );
}