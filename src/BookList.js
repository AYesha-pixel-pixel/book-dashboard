import React, { useState, useContext } from 'react';
import { RoleContext } from './RoleContext';
import BookCard from './BookCard';

const BookList = () => {
  const { role } = useContext(RoleContext);

  const [books, setBooks] = useState([
    { id: 1, title: 'React Basics', author: 'Ali' },
    { id: 2, title: 'JavaScript Guide', author: 'Sara' },
    { id: 3, title: 'CSS Magic', author: 'Ayesha' }
  ]);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [search, setSearch] = useState('');

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');

  const addBook = () => {
    if (title === '' || author === '') return;

    const newBook = {
      id: Date.now(),
      title,
      author
    };

    setBooks([...books, newBook]);
    setTitle('');
    setAuthor('');
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const startEdit = (book) => {
    setEditId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  };

  const saveEdit = () => {
    setBooks(
      books.map((book) =>
        book.id === editId
          ? { ...book, title: editTitle, author: editAuthor }
          : book
      )
    );

    setEditId(null);
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const styles = {
    box: {
      backgroundColor: '#FFF3E0',
      padding: '20px',
      borderRadius: '20px'
    },

    input: {
      padding: '10px',
      margin: '8px',
      borderRadius: '10px',
      border: 'none',
      backgroundColor: '#F8BBD0'
    },

    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))',
      gap: '20px',
      marginTop: '20px'
    },

    btn: {
      padding: '10px 16px',
      border: 'none',
      borderRadius: '10px',
      backgroundColor: '#FFCC80',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.box}>
      <h2> Book Dashboard</h2>

      {/* Search */}
      <input
        style={styles.input}
        placeholder="Search Book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Admin Add Book */}
      {role === 'admin' && (
        <div>
          <input
            style={styles.input}
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <button style={styles.btn} onClick={addBook}>
            Add Book
          </button>
        </div>
      )}

      {/* Books */}
      <div style={styles.grid}>
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            role={role}
            editId={editId}
            editTitle={editTitle}
            editAuthor={editAuthor}
            setEditTitle={setEditTitle}
            setEditAuthor={setEditAuthor}
            startEdit={startEdit}
            saveEdit={saveEdit}
            deleteBook={deleteBook}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;