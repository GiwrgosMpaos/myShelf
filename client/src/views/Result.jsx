import { useSearchParams } from "react-router-dom";
import {useEffect, useState} from 'react';

function Result(props) {
    
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const [bookResult, setBookResult] = useState(null);

    useEffect(() => {
        fetch("http://localhost:3000/api/search?title=" + title)
            .then((res) => res.json())
            .then((data) => setBookResult(data.docs[0]))
            .then(() => console.log(bookResult))
            .catch((err) => console.log(err));
        }, []);

    return (
        <div className="result-box">
            <div className="result-card">
                <img className="result-img" src={props.img}/> 
            </div>
        </div>
    );
}

export default Result;