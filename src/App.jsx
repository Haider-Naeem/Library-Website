import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import BookGrid from "./components/BookGrid";
import Button from "./components/Button"; // Reuse your existing button component

const DemoBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    cover: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    viewLink: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    downloadLink: "#",
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    cover: "https://covers.openlibrary.org/b/id/1535611-L.jpg",
    viewLink: "https://covers.openlibrary.org/b/id/1535611-L.jpg",
    downloadLink: "#",
  },
  {
    id: 3,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    cover: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    viewLink: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    downloadLink: "#",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    cover: "https://covers.openlibrary.org/b/id/8281992-L.jpg",
    viewLink: "https://covers.openlibrary.org/b/id/8281992-L.jpg",
    downloadLink: "#",
  },
];

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`app-container ${isDarkMode ? "dark" : "light"}`}>
      <header className="header">
        <h1>📚 Book Library</h1>
        <Button onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </Button>
      </header>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <BookGrid books={DemoBooks} searchQuery={searchQuery} />
    </div>
  );
};

export default App;
