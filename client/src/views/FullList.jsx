import {useEffect, useState} from "react";
import Header from "../components/Header";
import Book from "../components/Book";
import { useSearchParams } from "react-router-dom";

const STATUS_SHELVES = {
        READING: { title: "Currently Reading", color: "#147d6f" },
        READ:    { title: "Finished",          color: "#1e3f66" },
        UNREAD:  { title: "Unread",            color: "#d9673a" },
    };

function FullList() {
    const [categoryBooks, setCategoryBooks] = useState([]);
    const [searchParams] = useSearchParams();
    const status = searchParams.get("status");
    const tag = searchParams.get("tag");
    const statusShelf = STATUS_SHELVES[status];

    useEffect(() => {
        let query = "";
        if (statusShelf) query = `status=${status}`;
        else if (tag) query = `tag=${encodeURIComponent(tag)}`;

        fetch(`http://localhost:3000/api/books?${query}`)
            .then((res) => res.json())
            .then((data) => setCategoryBooks(data))
            .catch((err) => console.log(err));
        }, [status, tag]);

    const title = statusShelf ? statusShelf.title : 
    tag ? `Tag: ${tag}` : "All Books";

    return ( <div className="page">
        <Header />
        <div className="full-list">
            <h1 style={{ color: statusShelf?.color }}> {title} </h1>
            {categoryBooks.length === 0 ? (
                <p className="no-books">No books in this category</p>
            ) : (
                <div className="book-list">
                    {categoryBooks.map((b) => (
                        <Book key={b.id} id={b.id} cover={b.cover_url}/>
                    ))}
                </div>
            )}
        </div>
    </div>);
}

export default FullList;