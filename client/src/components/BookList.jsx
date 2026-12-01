import {useEffect, useState} from 'react';
import Book from "./Book";

function BookList(props) {
    const [finishedBooks, setFinishedBooks] = useState([]);
    const [readingBooks,setReadingBooks] = useState([]);
    const [unreadBooks,setUnreadBooks] = useState([]);
    const [tagBooks, setTagBooks] = useState([]);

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
            {!readingBooks.length && !finishedBooks.length && !unreadBooks.length && !tagBooks.length ? (
                <p className="no-books">No books currently added</p>
            ) : null}
            <div className="book-shelf">
                {(props.con === "READING" ) ? 
                    readingBooks.map((b) => {
                    return(<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : ((props.con === "READ") ?
                    finishedBooks.map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : (props.con === "UNREAD") ? 
                    unreadBooks.map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                }) : 
                    tagBooks.map((b) => {
                    return (<Book key={b.id} id={b.id} cover={b.cover_url}/>)
                })
            )}
            </div>
        </div>
    );
}

export default BookList;