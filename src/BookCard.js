import React from 'react';

const BookCard = ({
  book,
  role,
  editId,
  editTitle,
  editAuthor,
  setEditTitle,
  setEditAuthor,
  startEdit,
  saveEdit,
  deleteBook
}) => {
  const styles = {
    card: {
      backgroundColor: '#FFF9C4',
      padding: '20px',
      borderRadius: '20px',
      boxShadow: '0 5px 12px rgba(0,0,0,0.08)'
    },

    input: {
      width: '95%',
      padding: '8px',
      marginBottom: '8px',
      borderRadius: '10px',
      border: 'none',
      backgroundColor: '#F8BBD0'
    },

    btn: {
      padding: '8px 14px',
      marginRight: '8px',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.card}>
      {editId === book.id ? (
        <>
          <input
            style={styles.input}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />

          <input
            style={styles.input}
            value={editAuthor}
            onChange={(e) => setEditAuthor(e.target.value)}
          />

          <button
            style={{ ...styles.btn, backgroundColor: '#A5D6A7' }}
            onClick={saveEdit}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{book.title}</h3>
          <p> {book.author}</p>

          {role === 'admin' ? (
            <>
              <button
                style={{ ...styles.btn, backgroundColor: '#90CAF9' }}
                onClick={() => startEdit(book)}
              >
                Edit
              </button>

              <button
                style={{ ...styles.btn, backgroundColor: '#FFAB91' }}
                onClick={() => deleteBook(book.id)}
              >
                Delete
              </button>
            </>
          ) : (
            <p> User View</p>
          )}
        </>
      )}
    </div>
  );
};

export default BookCard;