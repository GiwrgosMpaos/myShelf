import { useSearchParams } from "react-router-dom";
import {useEffect, useState} from 'react';
import Header from "../components/Header";

function Result(props) {
    
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const [bookResult, setBookResult] = useState(null);
    const [bookDescription, setBookDescription] = useState(null);
    const [wantAdd, setWantAdd] = useState(false);
    const [tags, setTags] = useState([]);

    useEffect(() => {
        if (!title) {
            return;
        } else {
        fetch("http://localhost:3000/api/search?title=" + title)
            .then((res) => res.json())
            .then((data) => {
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

        useEffect(() => {
            if (!wantAdd) {
                return;
            }
        fetch("http://localhost:3000/api/tags")
            .then((res) => res.json())
            .then((data) => {
                setTags(data);
            })
            .catch((err) => console.log(err));
        },[wantAdd]);


    function handleWantAdd() { setWantAdd(prValue => !prValue) }

    function handlePost() {
        
    }

    if (!bookResult) {
        return <p>Loading…</p>;
    }

    return (
    <div className="result-box">
        <Header/>
        <div className="result-card">
            <img className="result-img" src={"https://covers.openlibrary.org/b/id/" + bookResult.cover_i + "-L.jpg"}/>
            {(wantAdd) ? 
            <div className="result-add-form">
                <h2 className="result-add-title">Add {bookResult.title} to myShelf</h2>
                <label className="result-add-label" htmlFor="result-add-select">Select a shelf:</label>
                <select className="result-add-select" id="result-add-select">
                    <option value="currentlyReading">Currently Reading</option>
                    <option value="wantToRead">Want to Read</option>
                    <option value="read">Read</option>
                </select>
                <label className="result-add-label" htmlFor="result-add-notes">Add Preview:</label>
                <textarea className="result-add-notes" id="result-add-notes" rows="4" cols="50">

                </textarea>
                <label className="result-add-label" htmlFor="result-add-tags">Select tags:</label>
                <select className="result-add-select" id="result-add-tags" multiple>
                    {tags.map((tag) => (
                        <option key={tag.id} value={tag.id}>{tag.name}</option>
                    ))}
                </select>
                <label className="result-add-label" htmlFor="result-add-rating">Add your Rating:</label>
                <input className="result-add-input" type="number" id="result-add-rating" min="1" max="10"/>
                <label className="result-add-label" htmlFor="result-add-pages">Total Pages</label>
                <input className="result-add-input" type="number" id="result-add-pages" min="1" placeholder={bookResult.number_of_pages}/>
                <button className="result-add-button" onClick={handleWantAdd}>Add to myShelf</button>
            </div> : 
            <div className="result-card-text">
                <h2 className="result-title">{bookResult.title}</h2>
                <p className="result-description">
                    {bookDescription}
                </p>
                <div className="result-info">
                    <h3 className="result-author">{bookResult.author_name?.[0]},</h3>
                    <h3 className="result-year">{bookResult.first_publish_year}</h3>
                </div>
                <button className="result-add-button" onClick={handleWantAdd}>Add to my Shelf</button>
            </div>
            }
        </div>
    </div>
);
}

export default Result;