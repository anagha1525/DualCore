export const STORAGE_KEY = "bookloop-books";

export const starterBooks = [
  {
    id: "1",
    title: "Engineering Mathematics",
    author: "B. S. Grewal",
    category: "Engineering",
    price: 250,
    condition: "Good",
    type: "Sell",
    description: "Useful reference book for engineering students.",
    seller: "Student One",
    contact: "student@example.com",
    image: ""
  },
  {
    id: "2",
    title: "Introduction to Physics",
    author: "Classroom Edition",
    category: "Science",
    price: 180,
    condition: "Like New",
    type: "Exchange",
    description: "Well-maintained textbook.",
    seller: "Student Two",
    contact: "student2@example.com",
    image: ""
  },
  {
    id: "3",
    title: "Business Studies",
    author: "Poonam Gandhi",
    category: "Commerce",
    price: 150,
    condition: "Good",
    type: "Sell",
    description: "Second-hand textbook with clean pages.",
    seller: "Student Three",
    contact: "student3@example.com",
    image: ""
  }
];

export function getBooks() {
  if (typeof window === "undefined") {
    return starterBooks;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? JSON.parse(saved)
      : starterBooks;

  } catch {
    return starterBooks;
  }
}

export function saveBooks(books) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(books)
  );
}