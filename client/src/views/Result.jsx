import { useSearchParams } from "react-router-dom";
import {useEffect, useState} from 'react';
import Header from "../components/Header";

function Result(props) {
    console.log("Result component rendered with props:", props);
    
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const [bookResult, setBookResult] = useState(null);

    useEffect(() => {
        fetch("http://localhost:3000/api/search?title=" + title)
            .then((res) => res.json())
            .then((data) => {
                setBookResult(data.docs[0]);
                console.log(data.docs[0]);
            })
            .catch((err) => console.log(err));
        }, [title]);

    return (
        
        <div className="result-box">
            <Header/>
            <div className="result-card">
                <img className="result-img" src={props.img}/> 
            </div>
        </div>
    );
}

export default Result;