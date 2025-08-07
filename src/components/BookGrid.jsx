// components/BookGrid.jsx
import React from "react";
import "./BookGrid.css";
import Card from "./Card";

const BookGrid = ({ books, searchQuery }) => {
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="book-grid">
      {filteredBooks.map((book) => (
        <Card
          key={book.id}
          title={book.title}
          author={book.author}
          cover={book.cover}
          onView={() => window.open(book.viewLink, "_blank")}
          onDownload={() => window.open(book.downloadLink, "_blank")}
        />
      ))}
    </div>
  );
};

export default BookGrid;
