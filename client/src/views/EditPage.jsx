import Header from "../components/Header";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function EditPage() {
    const { id } = useParams();
    const [bookForEdit, setBookForEdit] = useState(null);
    const [tags, setTags] = useState([]);
    const [user_tags,setUserTags] = useState([]);
    const [inputInfo, setInputInfo] = useState({});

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

    if (!bookForEdit) { return <p className="loading-page">Loading…</p>; }


//FUNCTION TO HANDLE INPUT CHANGE
// function handleChange(e) {
//   const { name, value } = e.target;
//      if (name == "tags") {return;}
//         setInputInfo((prevInfo) => ({
//            ...prevInfo,
//            [name]: value,
//         }));
// };

// // FUNCTION TO HANDLE SUBMIT
// function handleSubmit(e) {
//     e.preventDefault();
//     fetch("http://localhost:3000/api/books/edit/" + bookForEdit.id, {
//             method: "POST",
//             headers: {"Content-Type": "application/json"},
//             body: JSON.stringify(completeBook)
//         })
//         .then((res)=> res.json())
//         .then(() => {
//             setWantAdd(false);
//             setBookDescription(null);
//             setInputInfo({
//                 status: "UNREAD",
//                 preview: "",
//                 rating: "",
//                 total_pages: 0,
//                 pages_read: 0
//             })
//             setWantAdd(false);
//             setUserTags([]);
//             setInputInfo({ status: "UNREAD", preview: "", rating: "", total_pages: 0, pages_read: 0 });
//             navigate("/");
//         })
//         .catch((err)=> console.log(err));

//     console.log(completeBook);   // logs the REAL thing, immediately — it's a normal variable
//     // later: POST completeBook to the backend
// }

    return(<div className="page">
        <Header/>
        <div className="edit-block">
            {/* <form onSubmit={handleSubmit} className="result-add-form">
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
            </form> */}
        </div>
    </div>)
}

export default EditPage;