import {Routes, Route} from "react-router-dom";
import Home from "./views/Home";
import Result from "./views/Result";
import TagList from "./views/TagList";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/search" element={<Result name="search"/>}/>
            <Route path="/tags" element={<TagList/>}/>
        </Routes>
    )
}

export default App;
