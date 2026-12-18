"use client";

import { useEffect, useMemo, useState } from "react";
import BookCard from "../../components/BookCard";
import SearchBar from "../../components/SearchBar";
import { getBooks } from "../../lib/storage";

export default function BooksPage() {

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setBooks(getBooks());
  }, []);

  const categories = [
    "All",
    ...new Set(books.map((book) => book.category))
  ];

  const filteredBooks = useMemo(() => {

    let result = books.filter((book) =>
      `${book.title} ${book.author} ${book.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (category !== "All") {
      result = result.filter(
        (book) => book.category === category
      );
    }

    if (sort === "low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    return result;

  }, [books, search, category, sort]);

  return (
    <section className="container section">

      <p className="eyebrow">Book Marketplace</p>

      <h1 className="page-title">
        Find Your Next Book
      </h1>

      <div className="filter-row">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      {filteredBooks.length > 0 ? (

        <div className="book-grid">
          {filteredBooks.map((book) => (
            <BookCard
              book={book}
              key={book.id}
            />
          ))}
        </div>

      ) : (

        <p className="empty-state">
          No books found. Try another search.
        </p>

      )}

    </section>
  );
}