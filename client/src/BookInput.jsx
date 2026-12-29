import { useState } from 'react'

const empty = { title: "", author: "", year: "" }

function BookInput(props) {

  const [book, setBook] = useState(empty);

  function change(e) {
    setBook({ ...book, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    const added = await props.addBook(book);
    if (added) setBook(empty);
  }

  return (
    <form className="input-container" onSubmit={submit}>
      <input name="title" placeholder="Title" aria-label="Title" value={book.title} onChange={change} required />
      <input name="author" placeholder="Author" aria-label="Author" value={book.author} onChange={change} required />
      <input name="year" type="number" placeholder="Year" aria-label="Year" value={book.year} onChange={change} />
      <button>Add</button>
    </form>
  );
}

export default BookInput
