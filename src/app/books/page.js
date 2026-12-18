"use client";

import { useState } from "react";
import Link from "next/link";

const sampleBooks = [
  {
    id: 1,
    title: "Engineering Mathematics",
    author: "B.S. Grewal",
    category: "Engineering",
    price: 250,
    condition: "Good",
  },
  {
    id: 2,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Computer Science",
    price: 350,
    condition: "Like New",
  },
  {
    id: 3,
    title: "Physics for Beginners",
    author: "H.C. Verma",
    category: "Science",
    price: 180,
    condition: "Good",
  },
  {
    id: 4,
    title: "Let Us C",
    author: "Yashavant Kanetkar",
    category: "Computer Science",
    price: 150,
    condition: "Fair",
  },
  {
    id: 5,
    title: "Organic Chemistry",
    author: "Morrison and Boyd",
    category: "Science",
    price: 300,
    condition: "Like New",
  },
  {
    id: 6,
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    category: "Literature",
    price: 120,
    condition: "Good",
  },
];

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  let filteredBooks = sampleBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredBooks.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredBooks.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="container section">
      <div className="eyebrow">BookLoop Collection</div>

      <h1 className="page-title">Explore Books</h1>

      <p className="muted">
        Discover affordable second-hand books from fellow students.
      </p>

      {/* SEARCH AND FILTERS */}

      <div className="filter-row">
        <input
          className="search-input"
          type="text"
          placeholder="Search by book title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Engineering">Engineering</option>
          <option value="Science">Science</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Literature">Literature</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort by Price</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* BOOK COUNT */}

      <p className="muted">
        Showing {filteredBooks.length} books
      </p>

      {/* BOOK LIST */}

      {filteredBooks.length > 0 ? (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>
              <div className="book-cover">
                {book.title}
              </div>

              <div className="book-card-body">
                <span className="tag">
                  {book.category}
                </span>

                <h3>{book.title}</h3>

                <p className="muted">
                  By {book.author}
                </p>

                <p className="muted">
                  Condition: {book.condition}
                </p>

                <div className="book-card-bottom">
                  <strong>₹{book.price}</strong>

                  <Link
                    href={`/books/${book.id}`}
                    className="btn"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No books found!</h3>
          <p>Try another search or category.</p>
          <button
            className="btn"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setSort("default");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}