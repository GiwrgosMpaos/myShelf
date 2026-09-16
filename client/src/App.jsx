import {Routes, Route} from "react-router-dom";
import Home from "./views/Home";
import Result from "./views/Result";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/search" element={<Result name="search"/>}/>
        </Routes>
    )
}

export default App;
