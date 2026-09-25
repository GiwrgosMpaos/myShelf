import { useSearchParams } from "react-router-dom";
import {useEffect, useState} from 'react';
import Header from "../components/Header";

function Result(props) {
    
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const [bookResult, setBookResult] = useState(null);
    const [bookDescription, setBookDescription] = useState(null);
    const [wantAdd, setWantAdd] = useState(false);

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
            {(wantAdd) ? (
            <div>
            <div className="result-card-text">
                <h2 className="result-title">{bookResult.title}</h2>
                <label for="result-preview" className="resprev-label">Enter Your Preview:</label>
                <textarea className="result-preview">
                    
                </textarea>
                <div className="result-info">
                    <h3 className="result-author">{bookResult.author_name?.[0]},</h3>
                    <h3 className="result-year">{bookResult.first_publish_year}</h3>
                </div>
            </div>
                <div className="result-want-buttons">
                    <button className="result-add-button" onClick={handleWantAdd}>Return</button>
                    <button className="result-add-button" onClick={handlePost}>Add to my Shelf</button>
                </div>    
            </div>
            ):(<div>
            <div className="result-card-text">
                <h2 className="result-title">{bookResult.title}</h2>
                <p className="result-description">
                    {bookDescription}
                </p>
                <div className="result-info">
                    <h3 className="result-author">{bookResult.author_name?.[0]},</h3>
                    <h3 className="result-year">{bookResult.first_publish_year}</h3>
                </div>
            </div>
            <button className="result-add-button" onClick={handleWantAdd}>Add to my Shelf</button>
            </div>
            )}
        </div>
    </div>
);
}

export default Result;