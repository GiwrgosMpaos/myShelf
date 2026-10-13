import {useState, useEffect} from "react";
import Header from "../components/Header";
import DeleteIcon from '@mui/icons-material/Delete';

function TagList() {
    
    const [tagList,setTagList] = useState([]);
    const [wantAdd,setWantAdd] = useState(false);
    const [open, setOpen] = useState(false);
    const [tag,setTag] = useState({ title: "", color: ""});
    const colors = [
        "#147d6f",
        "#d9673a",
        "#5b8c5a",
        "#4a6fa5",
        "#9c6644",
        "#b5651d",
        "#8b5a83",
        "#c44536",
        "#3d6b7d",
        "#6b8e4e",
        "#a84d6f",
        "#2f7d7d",
        "#7d5ba6",
        "#c17817",
        "#5f7a61",
        "#b0523b",
        "#4c7a8c",
        "#8a6d3b",
        "#9d4e4e", 
        "#566fa0",
    ];

    useEffect(() => {
    fetch("http://localhost:3000/api/tags")
        .then((res) => res.json())
        .then((data) => setTagList(data))
        .catch((err) => console.log(err));
    }, []);


    // CONSTANT TO CHANGE THE SCREEN 
    function handleWantAdd() { setWantAdd(prValue => !prValue) }

    // FUNCTION TO HANDLE INPUT CHANGE
    function handleChange(e) {
        const { name, value } = e.target;
        setTag((prevInfo) => ({
            ...prevInfo,
            [name]: value,
        }));
    };

    function handleSubmit(e) {
        e.preventDefault();
        fetch("http://localhost:3000/api/tags", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(tag)
        })
        .then((res)=> res.json())
        .then(() => {
            setWantAdd(false);
            setTag({ title: "", color: "" })
            return fetch("http://localhost:3000/api/tags").then(r => r.json()).then(setTagList);
        })
        .catch((err)=> console.log(err));    
    }

    function handleDelete(id) {
        fetch("http://localhost:3000/api/tags/" + id,
        {method:"DELETE"})
        .then(() => fetch("http://localhost:3000/api/tags")
            .then(r => r.json())
            .then(setTagList)
        ).catch((err) => console.log(err));
    }

    return(<div className="page">
        <Header/>
        <div className="tag-list">
            <div className="tags-box">
                {tagList.map((tag) => (
                    <div className="tag-card" key={tag.id} style={{ backgroundColor: tag.color }}>
                        <span>{tag.tag_name}</span>
                        <button className="tag-delete-button" type="button" onClick={() => handleDelete(tag.id)}>
                            <DeleteIcon/>
                        </button>
                    </div>
                ))}
                {!wantAdd && (
                    <div className="tag-add-card" onClick={handleWantAdd}>+ Add New Tag</div>
                )}
            </div>
            {wantAdd && (
                <form className="new-tag-form">
                <label className="tag-add-label" htmlFor="tag-title">Add Category:</label>
                <input className="tag-add-input" name="title" type="text" id="tag-title" onChange={handleChange} required/>
                <label className="tag-add-label" htmlFor="tag-colors">Select Color:</label>
                <div className="color-picker">
                    <div className="color-selected" style={{ backgroundColor: tag.color || "#eee" }} onClick={() => setOpen(o => !o)}>
                        {!tag.color && "Select a color"}
                    </div>
                    {open && (
                        <div className="color-options">
                            {colors.map((c) => (
                                <div key={c} className="color-swatch" style={{ backgroundColor: c }}
                                onClick={() => { setTag(prev => ({ ...prev, color: c })); setOpen(false);}}
                                ></div>
                                ))}
                        </div>
                    )}
                </div>
                <div className="tag-add-buttons">
                <button className="tag-add-button" type="button" onClick={handleSubmit}>Add Tag</button>
                <button className="tag-return-button" type="button" onClick={handleWantAdd}>Go Back</button>
                </div>
            </form>
            )}
        </div>
    </div>);
}

export default TagList;
