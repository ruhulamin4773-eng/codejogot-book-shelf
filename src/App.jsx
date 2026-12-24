import { useState } from "react";
import Header from "./components/Header";
import BookList from "./components/BookList";
import { books } from "./data";

// App component manages the application states and components.
function App() {

  // Selected category state
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // Reading list state
  const [readingList, setReadingList] = useState([]);

  // Filter books according to selected category
  const filteredBooks =
    selectedCategory === "All"
      ? books
      : books.filter(
          (book) => book.category === selectedCategory
        );

  // Add book to reading list
  function handleAddToReadingList(bookId) {
    setReadingList((previousList) => [
      ...previousList,
      bookId
    ]);
  }

  return (
    <div>

      <Header
        totalBooks={books.length}
        readingCount={readingList.length}
      />

      <BookList
        books={filteredBooks}
        allBooks={books}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onAddToReadingList={handleAddToReadingList}
      />

    </div>
  );
}

export default App;
