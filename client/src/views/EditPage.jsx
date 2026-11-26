import Header from "../components/Header";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditPage() {
    //Get id to render book details
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [tags, setTags] = useState([]);
    const [user_tags,setUserTags] = useState([]);

    useEffect(() => {
        if (!id) {
            return;
        } else {
        fetch("http://localhost:3000/api/book/" + id)
            .then((res) => res.json())
            .then((data) => {
                    setBook(data.book);
                    setUserTags(
                        (data.tags || []).map((t) =>
                            Number(typeof t === "object" ? t.tag_id ?? t.id : t)
                    ));
                })
            .catch((err) => console.log(err));
        };
        }, 
    [id]);


    // RENDER ALL THE TAGS
    useEffect(() => {
    fetch("http://localhost:3000/api/tags")
            .then((res) => res.json())
            .then((data) => {
                console.log("tags:", data);
                setTags(data);
            })
            .catch((err) => console.log(err));
    },[]);

    // ERROR MESSAGE
    if (!book) {
        return <p className="loading-page">Loading…</p>;
    }

    function handleChange(e) {
        const {name, value} = e.target;
        setBook(prBook => {
            return {
                ...prBook,
                [name]:  value,
            }
        })
    };

    //UPDATE BOOK
    function handleSubmit(e) {
        e.preventDefault();
        fetch("http://localhost:3000/api/book/edit/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                status: book.status,
                preview: book.preview,
                rating: book.rating,
                total_pages: book.total_pages,
                tags: user_tags
            })
        })
        .then((res) => {
            if (!res.ok) throw new Error("Save failed: " + res.status);
            return res.json();
        })
        .then(() => {
            navigate("/book/" + id);
        })
        .catch((err)=> console.log(err));
    }


    return(<div className="page">
        <Header/>
        <div className="edit-block">
            {/*VIEW UNEDITABLE CONTENT*/}
            <div className="book-content">
                <div className="book-top">
                    <img className="book-cover" src={book.cover_url}  alt={book.title}/>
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
            </div>

            {/*VIEW EDITABLE FORM*/}
            <form className="edit-form" onSubmit={handleSubmit}>
                <h3 className="edit-form-title">Your reading details</h3>
                <div className="form-row">
                    <label className="edit-label" htmlFor="edit-select">Shelf</label>
                    <select className="edit-select" name="status" id="edit-select" defaultValue={book.status} onChange={handleChange}>
                        <option value="READING">Currently Reading</option>
                        <option value="UNREAD">Want to Read</option>
                        <option value="READ">Read</option>
                    </select>
                </div>
                <div className="form-row">
                    <label className="edit-label" htmlFor="edit-notes">Your preview</label>
                    <textarea className="edit-notes" name="preview" id="edit-notes" rows="4" defaultValue={book.preview ?? ""} onChange={handleChange}/>
                </div>
                <div className="form-row">
                    <span className="edit-label">Tags</span>
                    <div className="edit-tags-box">
                        <div className="edit-tags-group">
                            <p className="edit-sublabel">Selected · click to remove</p>
                            {user_tags.length > 0 ? (
                                <div className="tag-pills">
                                    {user_tags.map((tagId) => {
                                        const tag = tags.find((t) => Number(t.id) === tagId);
                                        if (!tag) return null;
                                        return (
                                        <span key={tagId} className="edit-selected-pill" 
                                        style={{ backgroundColor: tag.color }}
                                        onClick={() => setUserTags((prev) => prev.filter((x) => x !== tagId))}>
                                            {tag.tag_name}
                                            <span className="pill-x">✕</span>
                                        </span>
                                        );
                                    })}
                                </div>
                            ) : (
                            <p className="edit-empty-tags">No tags yet</p>
                            )}
                        </div>
                        <div className="edit-tags-group">
                            <p className="edit-sublabel">Available · click to add</p>
                            <div className="tag-pills">
                                {tags.filter((tag) => !user_tags.includes(Number(tag.id))).map((tag) => (
                                    <span key={tag.id} className="tag-pill" style={{ backgroundColor: tag.color }}
                                    onClick={() => setUserTags((prev) => [...prev, Number(tag.id)])}>
                                        + {tag.tag_name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="form-row-split">
                    <div className="form-row">
                        <label className="edit-label" htmlFor="edit-rating">Rating (1–10)</label>
                        <input className="edit-input" name="rating" type="number" id="edit-rating" min="1" max="10" defaultValue={book.rating ?? ""} onChange={handleChange}/>
                    </div>
                    <div className="form-row">
                        <label className="edit-label" htmlFor="edit-pages">Total pages</label>
                        <input className="edit-input" name="total_pages" type="number" id="edit-pages" min="1" defaultValue={book.total_pages ?? ""} onChange={handleChange} />
                    </div>
                </div>
                <div className="edit-buttons">
                    <button className="result-return-button" type="button" onClick={() => navigate(-1)}> Go Back </button>
                    <button className="edit-button" type="submit">Save changes</button>
                </div>
            </form>
        </div>
    </div>)
}

export default EditPage;