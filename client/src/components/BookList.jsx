import {useEffect, useState} from 'react';
import Book from "./Book";
import {useNavigate} from "react-router-dom";

function BookList(props) {
    const [finishedBooks, setFinishedBooks] = useState([]);
    const [readingBooks,setReadingBooks] = useState([]);
    const [unreadBooks,setUnreadBooks] = useState([]);
    const [tagBooks, setTagBooks] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
    fetch("http://localhost:3000/api/books?status=READ")
        .then((res) => res.json())
        .then((data) => setFinishedBooks(data))
        .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/books?status=READING")
            .then((res) => res.json())
            .then((data) => setReadingBooks(data))
            .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/books?status=UNREAD")
            .then((res) => res.json())
            .then((data) => setUnreadBooks(data))
            .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        fetch(`http://localhost:3000/api/books?tag=${props.con}`)
            .then((res) => res.json())
            .then((data) => {
                setTagBooks(data);
            })
            .catch((err) => console.log(err));
    }, [props.con]);

    function handleRedirectToList() {
        if (props.con === "READING" ) {
            navigate("/list?status=READING");
        } else if (props.con === "READ") {
            navigate("/list?status=READ");
        } else if (props.con === "UNREAD") {
            navigate("/list?status=UNREAD");
        } else {
            navigate(`/list?tag=${encodeURIComponent(props.con)}`);
        }
    }

    const shelfBooks =
    props.con === "READING" ? readingBooks :
    props.con === "READ"    ? finishedBooks :
    props.con === "UNREAD"  ? unreadBooks :
    tagBooks;

    return (
        <div className="list-shelf" style={{backgroundColor: props.color ? props.color : 
                (props.con === "READING" ? "#147d6f" :
                (props.con === "READ" ? "#1e3f66" : 
                (props.con === "UNREAD" && "#d9673a")))
            }}>
            <h2 className="shelf-title">{
            (props.con === "READING" ) ? ("Currently Reading") : 
            ((props.con === "READ") ? ("Finished") : 
            (props.con === "UNREAD") ? ("Unread") : 
            ("Tag: " + props.con))
            }</h2>
            {(
            (props.con === "READING" && !readingBooks.length) ||
            (props.con === "READ" && !finishedBooks.length) || 
            (props.con === "UNREAD" && !unreadBooks.length) ||
            (!["READING", "READ", "UNREAD"].includes(props.con) 
            && !tagBooks.length)) 
            && <p className="no-books">No books in this category</p>
            }
            <div className="book-shelf">
                {(props.con === "READING" ) ? 
                    readingBooks.slice(0,5).map((b) => {
                    return(<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : ((props.con === "READ") ?
                    finishedBooks.slice(0,5).map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : (props.con === "UNREAD") ? 
                    unreadBooks.slice(0,5).map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : 
                    tagBooks.slice(0,5).map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                })
                )}
                {shelfBooks.length > 5 && (
                    <button className="see-more" onClick={handleRedirectToList}>See More</button>
                )}
            </div>
        </div>
    );
}

export default BookList;