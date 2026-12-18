import Link from "next/link";

const categories = [
  "Engineering",
  "Science",
  "Commerce",
  "Arts",
  "Novels",
  "Competitive Exams"
];

export default function HomePage() {
  return (
    <div>

      <section className="hero">
        <div className="container hero-content">

          <p className="eyebrow">
            A smarter way to reuse books
          </p>

          <h1>
            Give books a second life with
            <span> BookLoop.</span>
          </h1>

          <p>
            Find affordable second-hand books,
            sell the books you no longer need,
            or exchange them with other students.
          </p>

          <div className="hero-actions">
            <Link className="btn" href="/books">
              Explore Books
            </Link>

            <Link className="btn btn-light" href="/upload">
              List Your Book
            </Link>
          </div>

        </div>
      </section>

      <section className="container section">

        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore</p>
            <h2>Browse by Category</h2>
          </div>

          <Link href="/books" className="text-link">
            View All Books →
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              className="category-card"
              href={`/books?category=${encodeURIComponent(category)}`}
              key={category}
            >
              {category}
              <span>→</span>
            </Link>
          ))}
        </div>

      </section>

      <section className="container section">

        <p className="eyebrow">Simple Process</p>
        <h2>How BookLoop Works</h2>

        <div className="feature-grid">

          <article className="feature-card">
            <b>01</b>
            <h3>Find a Book</h3>
            <p>
              Search for books by title, subject
              or category.
            </p>
          </article>

          <article className="feature-card">
            <b>02</b>
            <h3>Connect with a Student</h3>
            <p>
              View book details and contact the seller.
            </p>
          </article>

          <article className="feature-card">
            <b>03</b>
            <h3>Buy or Exchange</h3>
            <p>
              Purchase or exchange books with
              another student.
            </p>
          </article>

        </div>

      </section>

    </div>
  );
}