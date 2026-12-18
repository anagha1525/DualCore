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
            Affordable books. Better learning. Less waste.
          </p>
        </div>

        <div className="footer-links">
          <Link href="/books">Browse Books</Link>
          <Link href="/upload">Upload Book</Link>
          <Link href="/profile">Profile</Link>
        </div>

        <small>
          © {new Date().getFullYear()} BookLoop.
          Student Project.
        </small>

      </div>
    </footer>
  );
}