"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">

        <Link href="/" className="brand">
          Book<span>Loop</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <nav className={open ? "nav-links show" : "nav-links"}>
          <Link href="/">Home</Link>
          <Link href="/books">Books</Link>
          <Link href="/upload">Sell a Book</Link>
          <Link href="/my-listings">My Listings</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/login" className="nav-login">
            Login
          </Link>
        </nav>

      </div>
    </header>
  );
}