import Header from "../components/Header";
import BookList from "../components/BookList";

function Home() {
    return (<div className="home">
        <Header />
        <div className="home-card">
            <BookList con="reading"/>
            <BookList con="finished"/>
            <BookList con="untouched"/>
        </div>
    </div>);
}

export default Home;