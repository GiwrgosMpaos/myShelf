import {useState} from 'react';
import SearchIcon from '@mui/icons-material/Search';


function SearchBar(props) {
    const [input, setInput] = useState("");

    function handleChange(e) { 
        setInput(e.target.value);
    }

    function handleSubmit() {
        props.onSearch(input);
    }

    return (
        <div  className="search-box">
            <input type="text" name="search" className="search" 
            value={input} onChange={handleChange}
            placeholder="Enter book title" autoFocus
            onKeyDown={(e) => e.key === 'Enter' ? handleSubmit() : ''}
            />
            <button className="search-button" onClick={handleSubmit} >
                <SearchIcon/>
            </button>
        </div>
    );
}

export default SearchBar;