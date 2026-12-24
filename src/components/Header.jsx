
 // Header component displays shop name and book statistics.
function Header({ totalBooks, readingCount }) {
  return (
    <header
      style={{
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>CodeJogot Book Shelf</h1>

      <p>
        মোট বই: {totalBooks} | পড়ার তালিকা: {readingCount}
      </p>
    </header>
  );
}

export default Header;
