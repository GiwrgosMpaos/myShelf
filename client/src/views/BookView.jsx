import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function BookView() {
    const { id } = useParams();
    const [book,setBook] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!id) {
            return;
        } else {
        fetch("http://localhost:3000/api/book/" + id)
            .then((res) => res.json())
            .then((data) => {
                    setBook(data);
                })
            .catch((err) => console.log(err));
        };
        }, 
    [id]);

    if (!book) { return <p>Loading…</p>; }

    function handleDelete(id) {
        fetch("http://localhost:3000/api/book/" + id, 
            { method: "DELETE" }).then(() => {
                navigate("/");
            }
        ).catch((err) => console.log(err));;
    }

    return (<div className="page">
        <Header/>
        <div className="book-content">
            <div className="book-top">
                <img className="book-cover" src={book.cover_url}/>
                <div className="book-details">
                    <h2 className="book-title">{book.title}</h2>
                    <p className="book-description">
                        {book.description}
                    </p>
                    <div className="book-extra-details">
                        <h3 className="result-author">{book.author_name},</h3>
                        <h3 className="result-year">{book.year_released}</h3>
                    </div>
                </div>
            </div>
            <div className="book-bottom">
                <p className="book-preview">{book.preview}</p>
                <div className="book-user-details">
                    <h3 className="book-status">{book.status}</h3>
                    <h3 className="book-rating">{book.rating} / 10</h3>
                    {(book.status == "READ") ? (
                        <h3 className="book-pages">{book.total_pages}</h3>
                    ) : ((book.status == "UNREAD") ? (
                        <h3 className="book-pages">{book.total_pages}</h3>
                    ) : (
                        <h3 className="book-pages reading-pages">{book.pages_read} / {book.total_pages}</h3>
                    ))}
                </div>
            </div>
            <div className="book-buttons">
                <button className="edit-button">Edit Book</button>
                <button className="delete-button" onClick={()=> { handleDelete(book.id)}}>Remove Book</button>
            </div>
        </div>
    </div>);
}

export default BookView;