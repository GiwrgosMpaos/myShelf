import Header from "../components/Header";
import { useSearchParams } from "react-router-dom";
import {useEffect, useState} from 'react';
import { useNavigate } from "react-router-dom";

function Result() {
    // Constants to find the book
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const navigate = useNavigate();

    // Contstants to render information to the user
    const [bookResult, setBookResult] = useState(null);
    const [bookDescription, setBookDescription] = useState(null);
    const [tags, setTags] = useState([]);
    const [user_tags,setUserTags] = useState([]);
    const [inputInfo, setInputInfo] = useState({
        status: "UNREAD",
        preview: "",
        rating: "",
        total_pages: 0,
        pages_read: 0
    });

    // Constants about getting info back from the user
    const [wantAdd, setWantAdd] = useState(false);

    // RENDER THE BOOK AND DESCRIPTION
    useEffect(() => {
        if (!title) {
            return;
        } else {
        fetch("http://localhost:3000/api/search?title=" + title)
            .then((res) => res.json())
            .then((data) => {
                // BOOK ALREADY ON MYSHELF -> SHOW ITS VIEW PAGE INSTEAD
                if (data.existingId) {
                    navigate("/book/" + data.existingId, { replace: true });
                    return;
                }
                if (data.book) {
                    setBookResult(data.book);
                    setBookDescription(data.description);
                } else {
                    setBookResult(null);
                }
})
            .catch((err) => console.log(err));
        };
        }, 
    [title]);

    // RENDER ALL THE TAGS
    useEffect(() => {
            if (!wantAdd) {
                return;
            }
    fetch("http://localhost:3000/api/tags")
            .then((res) => res.json())
            .then((data) => {
                console.log("tags:", data);
                setTags(data);
            })
            .catch((err) => console.log(err));
    },[wantAdd]);

    // CONSTANT TO CHANGE THE SCREEN
    function handleWantAdd() { setWantAdd(prValue => !prValue) }

    // ERROR MESSAGE
    if (!bookResult) {
        return <p className="loading-page">Loading…</p>;
    }

    // FUNCTION TO HANDLE INPUT CHANGE
    function handleChange(e) {
        const { name, value } = e.target;
        if (name == "tags") {return;}
        setInputInfo((prevInfo) => ({
            ...prevInfo,
            [name]: value,
        }));
    };

    // FUNCTION TO HANDLE SUBMIT
function handleSubmit(e) {
    e.preventDefault();
    const completeBook = {
        title: bookResult.title,
        cover_url: "https://covers.openlibrary.org/b/id/" + bookResult.cover_i + "-L.jpg",
        description: bookDescription,
        author_name: bookResult.author_name?.[0],
        year_released: bookResult.first_publish_year,
        ...inputInfo,          // status, preview, rating, total_pages, pages_read
        tags: user_tags
    };

    fetch("http://localhost:3000/api/books", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(completeBook)
        })
        .then((res)=> res.json())
        .then(() => {
            setWantAdd(false);
            setBookDescription(null);
            setInputInfo({
                status: "UNREAD",
                preview: "",
                rating: "",
                total_pages: 0,
                pages_read: 0
            })
            setWantAdd(false);
            setUserTags([]);
            setInputInfo({ status: "UNREAD", preview: "", rating: "", total_pages: 0, pages_read: 0 });
            navigate("/");
        })
        .catch((err)=> console.log(err));

    console.log(completeBook);   // logs the REAL thing, immediately — it's a normal variable
    // later: POST completeBook to the backend
}

    return (<div className="page">
    <Header/>
    <div className="result-box">
        <div className="result-card">
            <img className="result-img" src={"https://covers.openlibrary.org/b/id/" + bookResult.cover_i + "-L.jpg"}/>
            {(wantAdd) ? 
            <form onSubmit={handleSubmit} className="result-add-form">
                <h2 className="result-add-title">Add {bookResult.title} to myShelf</h2>
                <label className="result-add-label" htmlFor="result-add-select">Select a shelf:</label>
                <select className="result-add-select" name="status" id="result-add-select" onChange={handleChange}>
                    <option value="READING">Currently Reading</option>
                    <option value="UNREAD">Want to Read</option>
                    <option value="READ">Read</option>
                </select>
                <label className="result-add-label" htmlFor="result-add-notes">Add Preview:</label>
                <textarea className="result-add-notes" name="preview" id="result-add-notes" rows="4" cols="50" onChange={handleChange}>

                </textarea>
                <label className="result-add-label">Select tags:</label>
                <div className="tag-pills">
                    {tags.filter((tag) => !user_tags.includes(tag.id)).map((tag) => (
                        <span key={tag.id} className="tag-pill" 
                        style={{ backgroundColor: tag.color }}
                        onClick={() => setUserTags((prev) => [...prev, tag.id])}
                        > {tag.tag_name}
                        </span>
                    ))}
                    </div>
                    {user_tags.length > 0 && (
                        <div className="selected-pills">
                            {user_tags.map((id) => {
                                const tag = tags.find((t) => t.id === id);
                                return (
                                <span key={id} className="selected-pill"
                                onClick={() => setUserTags((prev) => prev.filter((tId) => tId !== id))}
                                > {tag?.tag_name} ✕
                                </span>
                                );
                            })}
                        </div>
                    )}
                <label className="result-add-label" htmlFor="result-add-rating">Add your Rating:</label>
                <input className="result-add-input" name="rating" type="number" id="result-add-rating" min="1" max="10" onChange={handleChange}/>
                <label className="result-add-label" htmlFor="result-add-pages">Total Pages</label>
                <input className="result-add-input" type="number" name="total_pages" id="result-add-pages" min="1" placeholder={bookResult.number_of_pages} onChange={handleChange}/>
                <div className="result-want-add-buttons">
                <button className="result-add-button" type="submit">Add on MyShelf</button>
                <button className="tag-return-button" type="button" onClick={handleWantAdd}>Go Back</button>
                </div>
            </form> : 
            <div className="result-card-text">
                <h2 className="result-title">{bookResult.title}</h2>
                <p className="result-description">
                    {bookDescription}
                </p>
                <div className="result-info">
                    <h3 className="result-author">{bookResult.author_name?.[0]},</h3>
                    <h3 className="result-year">{bookResult.first_publish_year}</h3>
                </div>
                <button className="result-add-button" onClick={handleWantAdd}>Edit Details</button>
            </div>
            }
        </div>
    </div>
</div>);
}

export default Result;