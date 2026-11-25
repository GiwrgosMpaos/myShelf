import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function BookView() {
    //Contants to render the book details
    const { id } = useParams();
    const [book,setBook] = useState(null);
    const navigate = useNavigate();
    const [pages,setPages] = useState(null);
    const [wantUpdate,setWantUpdate] = useState(false);
    const [bookTags,setBookTags] = useState([]);

    useEffect(() => {
        if (!id) {
            return;
        } else {
        fetch("http://localhost:3000/api/book/" + id)
            .then((res) => res.json())
            .then((data) => {
                    setBook(data.book);
                    setPages(data.book.pages_read);
                    setBookTags(data.tags);
                })
            .catch((err) => console.log(err));
        };
        }, 
    [id]);

    if (!book) { return <p>Loading…</p>; }

    // UPDATE QUICK PROGRESS
    function handleProgress(e) {
        e.preventDefault();
        fetch("http://localhost:3000/api/book/" + id, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({pages: pages})
        })
        .then((res)=> res.json())
        .then(() => {
            navigate("/book/" + id);
        })
        .then(setWantUpdate(false))
        .catch((err)=> console.log(err));    
    }

    function handleDelete(id) {
        fetch("http://localhost:3000/api/book/" + id, 
            { method: "DELETE" }).then(() => {
                navigate("/");
            }
        ).catch((err) => console.log(err));;
    }

    function handleEdit(id) {
        navigate("/book/edit/" + id);
    }

    function handleUpdate() {
        setWantUpdate(prUpdate => !prUpdate);
    }

    function handleStatusChange() {
        fetch("http://localhost:3000/api/book/" + id, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({status: "READ"})
        })
        .then((res)=> res.json())
        .then(() => {
            navigate("/book/" + id);
        })
        .catch((err)=> console.log(err)); 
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
                {(book.status === "READING" && !wantUpdate) && (pages >= book.total_pages) ? (
                    <div className="warning-block">
                        <p className="book-warning">Would you like to mark this as finished?</p>
                        <button type="button" className="status-change-button" onClick={handleStatusChange()}>Add to finished</button>
                    </div>
                ) : (
                <p className="book-warning">YOU CAN CLICK ON PAGES FOR QUICK UPDATE</p>
                )
                }
                <div className="book-user-details">
                    <h3 className="book-status">{book.status}</h3>
                    <h3 className="book-rating">{book.rating} / 10</h3>
                    {(book.status == "READ") ? (
                        <h3 className="book-pages">{book.total_pages}</h3>
                    ) : ((book.status == "UNREAD") ? (
                        <h3 className="book-pages">{book.total_pages}</h3>
                    ) : (
                        (wantUpdate) ? (
                            <div className="progress-editor">
                                <div className="progress-pill">
                                    <button type="button" className="progress-button" onClick={() => setPages(p => Math.max(0, p - 10))}>−10</button>
                                    <button type="button" className="progress-button" onClick={() => setPages(p => Math.max(0, p - 1))}>−</button>
                                    <span className="book-pages reading-pages">{pages} / {book.total_pages}</span>
                                    <button type="button" className="progress-button" onClick={() => setPages(p => Math.min(book.total_pages, p + 1))}>+</button>
                                    <button type="button" className="progress-button" onClick={() => setPages(p => Math.min(book.total_pages, p + 10))}>+10</button>
                                    <button className="save-progress-button" onClick={handleProgress}>Save Progress</button>
                                </div>
                                
                            </div>
                        ) : (
                            <h3 className="book-pages reading-pages" onClick={handleUpdate}>{pages} / {book.total_pages}</h3>
                        )
                    ))}
                    {bookTags.map((bt)=>(
                        <h3 key={bt.id} className="book-tag" style={{backgroundColor: bt.color}}>{bt.tag_name.toUpperCase()}</h3>
                    ))}
                </div>
            </div>
            <div className="book-buttons">
                <button className="edit-button" onClick={()=> {handleEdit(book.id)}}>Edit Book</button>
                <button className="delete-button" onClick={()=> { handleDelete(book.id)}}>Remove Book</button>
            </div>
        </div>
    </div>);
}

export default BookView;