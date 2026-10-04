import Header from "../components/Header";
import BookList from "../components/BookList";

function Home() {
    return ( <div className="page">
        <Header />
        <div className="home-card">
            <BookList con="READING"/>
            <BookList con="READ"/>
            <BookList con="UNREAD"/>
        </div>
    </div>);
}

export default Home;