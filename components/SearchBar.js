"use client";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search by book title, author or category..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}