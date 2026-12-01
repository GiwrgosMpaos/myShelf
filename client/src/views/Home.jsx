import Header from "../components/Header";
import BookList from "../components/BookList";
import { useEffect, useState } from "react";

function Home() {

    const [tags, setTags] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/api/tags")
            .then((res) => res.json())
            .then((data) => {
                console.log("tags:", data);
                setTags(data);
            })
            .catch((err) => console.log(err));
    },[]);


    return ( <div className="page">
        <Header />
        <div className="home-card">
            <BookList con="READING"/>
            <BookList con="READ"/>
            <BookList con="UNREAD"/>
            {tags.map((tag) => (
                <BookList con={tag.tag_name} color={tag.color} key={tag.id}/>
            ))}
        </div>
    </div>);
}

export default Home;