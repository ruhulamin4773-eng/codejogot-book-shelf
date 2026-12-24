
import { BookCard } from "./BookCard";

// BookList component displays categories and book lists.
function BookList({
  books,
  allBooks,
  selectedCategory,
  onCategoryChange,
  onAddToReadingList
}) {

  const categories = [
    "All",
    "Programming",
    "Story",
    "Science"
  ];

  const stockBooks = allBooks.filter(
    (book) => book.inStock
  );

  return (
    <main className="container">

      {/* Category Buttons */}
      <div className="category-buttons">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={
              selectedCategory === category
                ? "active"
                : ""
            }
          >
            {category}
          </button>
        ))}

      </div>

      {/* Selected Category Heading */}
      <h2>
        {selectedCategory === "All"
          ? "All"
          : selectedCategory} ({books.length}টি বই)
      </h2>

      {/* Rendering Books */}
      <div className="book-list">

        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            price={book.price}
            inStock={book.inStock}
            onAddToReadingList={() =>
              onAddToReadingList(book.id)
            }
          />
        ))}

      </div>

      {/* Available Books */}
      <section className="stock-section">

        <h2>
          Stock-এ আছে ({stockBooks.length}টি বই)
        </h2>

        <ul>
          {stockBooks.map((book) => (
            <li key={book.id}>
              {book.title}
            </li>
          ))}
        </ul>

      </section>

    </main>
  );
}

export default BookList;
