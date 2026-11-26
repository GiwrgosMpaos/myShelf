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
    const [bookNotes,setBookNotes] = useState([]);
    const [wantAddNote,setWantAddNote] = useState(false);
    const [fullNotes, setFullNotes] = useState({ title: "", content: "", page: "" });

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

    useEffect(() => {
        if (!id) {
            return;
        } else {
        fetch("http://localhost:3000/api/notes/" + id)
            .then((res) => res.json())
            .then((data) => {
                setBookNotes(data);
            })
            .catch((err) => console.log(err));
        }
    }, [id]);

    if (!book) { return <p>Loading…</p>; }

const showHints = book.status === "READING" && !wantUpdate;
const bookRead = pages >= book.total_pages;



    // UPDATE QUICK PROGRESS
function handleProgress(e) {
    e.preventDefault();
    fetch("http://localhost:3000/api/book/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pages: pages })
    })
    .then((res) => res.json())
    .then(() => {
        setBook({ ...book, pages_read: pages });
        setWantUpdate(false);
    })
    .catch((err) => console.log(err));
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "READ" })
    })
    .then((res) => res.json())
    .then(() => {
        setBook({ ...book, status: "READ" });
    })
    .catch((err) => console.log(err));
}

    function handleNoteChange(e) {
        const {name, value} = e.target;
        setFullNotes(prNotes => {
            return { ...prNotes, [name]: value };
        });
    }

    function handleNoteSubmit(e) {
    e.preventDefault();
    fetch("http://localhost:3000/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: fullNotes.title,
            content: fullNotes.content,
            page: fullNotes.page,
            book_id: Number(id)
        })
    })
    .then((res) => res.json())
    .then((newNote) => {
        setBookNotes((prev) => [...prev, newNote]);
        setFullNotes({ title: "", content: "", page: "" });
        setWantAddNote(false);
    })
    .catch((err) => console.log(err));
}

function handleDeleteNote(noteId) {
    fetch("http://localhost:3000/api/notes/" + noteId, { method: "DELETE" })
    .then(() => {
        setBookNotes((prev) => prev.filter((n) => n.id !== noteId));
    })
    .catch((err) => console.log(err));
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
                {showHints && (
    bookRead ? (
        <div className="warning-block">
            <p className="book-warning">Would you like to mark this as finished?</p>
            <button type="button" className="status-change-button" onClick={handleStatusChange}>
                Add to finished
            </button>
        </div>
    ) : (
        <p className="book-warning">You can click on pages for a quick update</p>
    )
)}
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
        <div className="book-notes-list">
    <h2>Comments & Notes</h2>
    {bookNotes.length === 0 ? (
        <p className="no-notes">No notes yet. Add some!</p>
    ) : (
        <div className="book-notes">
            {bookNotes.map((note) => (
                <div key={note.id} className="book-note">
                    {note.title && <h3 className="note-title">{note.title}</h3>}
                    <p className="note-content">{note.content}</p>
                    {note.page && <p className="note-page">Page: {note.page}</p>}
                    <button type="button" className="delete-note-button" onClick={() => handleDeleteNote(note.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    )}

    {!wantAddNote ? (
        <button type="button" className="add-note-button" onClick={() => setWantAddNote(true)}>
            Add Note
        </button>
    ) : (
        <form className="add-note-form" onSubmit={handleNoteSubmit}>
            <label className="label-note-title" htmlFor="note-title">Note Title</label>
            <input className="note-title-input" type="text" id="note-title" name="title"
                value={fullNotes.title} placeholder="Note Title" onChange={handleNoteChange} />

            <label className="label-note-content" htmlFor="note-content">Note Content</label>
            <textarea className="note-textarea" id="note-content" name="content"
                value={fullNotes.content} placeholder="Write your note here..." onChange={handleNoteChange} required />

            <label className="label-note-page" htmlFor="note-page">Page Number</label>
            <input className="note-page-input" type="number" id="note-page" name="page" min="1"
                value={fullNotes.page} placeholder="Page Number" onChange={handleNoteChange} />

            <div className="note-form-buttons">
                <button className="submit-note-button" type="submit">Save Note</button>
                <button type="button" className="result-return-button" onClick={() => setWantAddNote(false)}>
                    Cancel
                </button>
            </div>
        </form>
    )}
</div>
    </div>);
}

export default BookView;