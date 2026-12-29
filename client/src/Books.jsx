import Book from './Book.jsx'

function Books(props) {
  return (
    <>
      {props.books.map((book) => (
        <Book
          key={book._id}
          title={book.title}
          author={book.author}
          year={book.year}
          onDelete={() => props.deleteBook(book._id)}
        />
      ))}
    </>
  );
}

export default Books
