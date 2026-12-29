function Book(props) {
  return (
    <div className="book">
      <div className="avatar">{props.title[0]}</div>
      <div className="book-box">
        <b>{props.title}</b>
        <p>{props.author} {props.year && `(${props.year})`}</p>
      </div>
      <button className="delete-button" onClick={props.onDelete} aria-label={"Delete " + props.title}>Delete</button>
    </div>
  );
}

export default Book
