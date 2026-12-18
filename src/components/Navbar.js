"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Books", href: "/books" },
    { name: "Upload Book", href: "/upload" },
    { name: "My Listings", href: "/my-listings" },
    { name: "Profile", href: "/profile" },
    { name: "Buy / Exchange", href: "/buy-exchange" },
    { name: "Login", href: "/login" },
    { name: "Register", href: "/register" },
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">

        <Link href="/" className="brand">
          Book<span>Loop</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links show" : "nav-links"}>
          {navLinks.map((link) => (
            <Link
  key={link.href}
  href={link.href}
  onClick={() => setMenuOpen(false)}
>
  {link.icon && <span>{link.icon}</span>}
  {link.name}
</Link>
          ))}
        </nav>

      </div>
    </header>
  );
}