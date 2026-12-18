import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <div className="book-card">

      <img
        src={book.image || "/book-placeholder.png"}
        alt={book.title}
        className="book-image"
      />

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>Author: {book.author}</p>

        <p>Condition: {book.condition}</p>

        <h4>₹{book.price}</h4>

        <Link href={`/books/${book.id}`} className="view-button">
          View Details
        </Link>
      </div>

    </div>
  );
}
