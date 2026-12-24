
 // BookCard component displays individual book information.
export function BookCard({
  title,
  author,
  price,
  inStock,
  onAddToReadingList
}) {
  return (
    <div className="book-card">

      <h3>{title}</h3>

      <p>লেখক: {author}</p>

      <p>দাম: {price} টাকা</p>

      {inStock ? (
        <span className="stock-available">
          Stock-এ আছে
        </span>
      ) : (
        <span className="stock-out">
          Stock Out
        </span>
      )}

      <br />
      <br />

      <button
        onClick={onAddToReadingList}
        disabled={!inStock}
      >
        পড়ার তালিকায় যোগ করুন
      </button>

    </div>
  );
}
