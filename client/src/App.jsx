import {Routes, Route} from "react-router-dom";
import Home from "./views/Home";
import Result from "./views/Result";
import TagList from "./views/TagList";
import BookView from "./views/BookView";
import EditPage from "./views/EditPage";
import FullList from "./views/FullList";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/search" element={<Result name="search"/>}/>
            <Route path="/tags" element={<TagList/>}/>
            <Route path="/book/:id" element={<BookView />} />
            <Route path="/book/edit/:id" element={<EditPage/>}/>
            <Route path="/list" element={<FullList/>}/>
        </Routes>
    )
}

export default App;
