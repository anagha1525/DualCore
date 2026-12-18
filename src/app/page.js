import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="eyebrow">
            Welcome to BookLoop
          </div>

          <h1>
            Give Books a <span>Second Life.</span>
          </h1>

          <p>
            Discover affordable second-hand books,
            sell your old books, and exchange stories
            with fellow students. Make reading
            affordable and sustainable!
          </p>

          <div className="hero-actions">
            <Link href="/books" className="btn">
              Explore Books
            </Link>

            <Link href="/upload" className="btn btn-light">
              Sell Your Books
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              Browse Collection
            </div>
            <h2>Explore Categories</h2>
          </div>

          <Link href="/books" className="text-link">
            View All Books →
          </Link>
        </div>

        <div className="category-grid">
          <Link href="/books?category=Engineering" className="category-card">
            Engineering Books <span>→</span>
          </Link>

          <Link href="/books?category=Science" className="category-card">
            Science Books <span>→</span>
          </Link>

          <Link href="/books?category=Literature" className="category-card">
            Literature <span>→</span>
          </Link>

          <Link href="/books?category=Computer Science" className="category-card">
            Computer Science <span>→</span>
          </Link>

          <Link href="/books?category=Mathematics" className="category-card">
            Mathematics <span>→</span>
          </Link>

          <Link href="/books" className="category-card">
            Other Books <span>→</span>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section container">
        <div className="eyebrow">
          Why BookLoop?
        </div>

        <h2>A Better Way to Share Books</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <b>01</b>
            <h3>Affordable Reading</h3>
            <p>
              Find second-hand books at student-friendly prices.
            </p>
          </div>

          <div className="feature-card">
            <b>02</b>
            <h3>Easy Exchange</h3>
            <p>
              Exchange your old books with other students.
            </p>
          </div>

          <div className="feature-card">
            <b>03</b>
            <h3>Sustainable Future</h3>
            <p>
              Give used books another chance instead of wasting them.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="section container">
        <div className="hero">
          <div className="container">
            <h2>Have Books You No Longer Need?</h2>

            <p>
              Upload your books and help another student discover
              their next favourite read.
            </p>

            <Link href="/upload" className="btn">
              Upload a Book
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}