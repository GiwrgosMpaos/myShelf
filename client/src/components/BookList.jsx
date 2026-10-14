import {useEffect, useState} from 'react';
import Book from "./Book";

function BookList(props) {
    const [finishedBooks, setFinishedBooks] = useState([]);
    const [readingBooks,setReadingBooks] = useState([]);
    const [unreadBooks,setUnreadBooks] = useState([]);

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

    return (
        <div className="list-shelf">
            <h2 className="shelf-title">{
            (props.con === "READING" ) ? ("Currently Reading") : ((props.con === "READ") ? ("Finished") : ("Unread"))
            }</h2>
            <div className="book-shelf">
                {(props.con === "READING" ) ? 
                    readingBooks.map((b) => {
                    return(<Book key={b.id} id={b.id}
                    title={b.title} cover={b.cover_url}/>)
                }) : ((props.con === "READ") ?
                    finishedBooks.map((b) => {
                    return (<Book key={b.id} id={b.id}
                    title={b.title} cover={b.cover_url}/>)
                }) :
                    unreadBooks.map((b) => {
                    return (<Book key={b.id} id={b.id}
                    title={b.title} cover={b.cover_url}/>)
                })
            )}
            </div>
        </div>
    );
}

export default BookList;