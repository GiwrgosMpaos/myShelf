function Book(props) {
    return (
        <div className="small-book-card">
            <img src={props.cover} className="small-book-image" onError={(e) => { e.target.src = "https://placehold.co/300x445?text=No+Poster"; }} />
            <h3 className="smalll-book-title">{props.title}</h3>
        </div>
    )
}

export default Book;