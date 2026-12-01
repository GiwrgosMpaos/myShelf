import SearchBar from "./SearchBar";
import {useNavigate} from "react-router-dom"

function Header() {

    const navigate = useNavigate();

    function handleClick(r) {
        navigate("/" + r);
    }

    function handleSearch(title) {
        navigate('/search?title=' + encodeURIComponent(title));
    }

    return (
        <div className="header">
            <h1 className="header-title" onClick={()=>handleClick("")}> 
                MyShelf
            </h1>
            <div className="header-buttons">
                <button className="header-button home-button" onClick={()=>handleClick("")}>
                    Home
                </button>
                <button className="header-button cat-button" onClick={()=>handleClick("tags")}>
                    Tags
                </button>
            </div>
            <SearchBar onSearch={handleSearch}/>
        </div>
    );
}

export default Header;