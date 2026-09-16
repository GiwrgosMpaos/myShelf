import { useSearchParams } from "react-router-dom";

function Result(props) {
    
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");

    

    return (
        <div className="result-box">
            <div className="result-card">
                <img className="result-img" src={props.img}/> 
            </div>
        </div>
    );
}

export default Result;