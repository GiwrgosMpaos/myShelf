import {useEffect, useState} from 'react';
import Book from "./Book";

function BookList(props) {
    const [finishedBooks, setFinishedBooks] = useState([]);
    const [readingBooks,setReadingBooks] = useState([]);
    const [untouchedBooks,setUntouchedBooks] = useState([]);

    useEffect(() => {
    fetch("http://localhost:3000/api/books?condition=finished")
        .then((res) => res.json())
        .then((data) => setFinishedBooks(data))
        .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/books?condition=reading")
            .then((res) => res.json())
            .then((data) => setReadingBooks(data))
            .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/books?condition=untouched")
            .then((res) => res.json())
            .then((data) => setUntouchedBooks(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="list-shelf">
            <h2 className="shelf-title">{
            (props.con === "reading" ) ? ("CurrentlyReading") : ((props.con === "finished") ? ("Finished") : ("Untouched"))
            }</h2>
            {
            (props.con === "reading" ) ? 
            readingBooks.map((b) => {
                <Book
                key={b.id}
                id={b.id}
                title={b.title}
                cover={b.cover}
                />
            })
            : ((props.con === "finished") ?
            finishedBooks.map((b) => {
                <Book
                key={b.id}
                id={b.id}
                title={b.title}
                cover={b.cover}
                />
            })
            :
            untouchedBooks.map((b) => {
                <Book
                key={b.id}
                id={b.id}
                title={b.title}
                cover={b.cover}
                />
            })
            )
            }
        </div>
    );
}

export default BookList;