import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <article className="book-card">

      <Link
        href={`/books/${book.id}`}
        className="book-cover"
      >
        {book.image ? (
          <img src={book.image} alt={book.title} />
        ) : (
          <span>BOOKLOOP</span>
        )}
      </Link>

      <div className="book-card-body">

        <span className="tag">
          {book.category}
        </span>

        <h3>
          <Link href={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="muted">
          By {book.author}
        </p>

        <div className="book-card-bottom">
          <strong>₹{book.price}</strong>

          <Link
            href={`/books/${book.id}`}
            className="small-link"
          >
            View Details →
          </Link>
        </div>

      </div>
    </article>
  );
}