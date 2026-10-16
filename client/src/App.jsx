import {Routes, Route} from "react-router-dom";
import Home from "./views/Home";
import Result from "./views/Result";
import TagList from "./views/TagList";
import BookView from "./views/BookView";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/search" element={<Result name="search"/>}/>
            <Route path="/tags" element={<TagList/>}/>
            <Route path="/book/:id" element={<BookView />} />
        </Routes>
    )
}

export default App;
