import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div>
          <Link href="/" className="brand footer-brand">
            Book<span>Loop</span>
          </Link>

          <p>
            Give books a second life.
            Share knowledge and make reading affordable.
          </p>
        </div>

        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/books">Books</Link>
          <Link href="/upload">Upload Book</Link>
          <Link href="/profile">Profile</Link>
        </div>

        <small>
          © 2026 BookLoop. All rights reserved.
        </small>

      </div>
    </footer>
  );
}