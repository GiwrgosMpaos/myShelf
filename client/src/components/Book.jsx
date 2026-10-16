import { useNavigate } from "react-router-dom";

function Book(props) {

    const navigate = useNavigate();
    return (
        <div className="small-book-card">
            <img
            src={props.cover} className="small-book-image"
            onError={(e) => { e.target.src = "https://placehold.co/300x445?text=No+Poster"; }}
            onClick={()=> navigate("/book/" + props.id)}
            />
        </div>
    )
}

export default Book;