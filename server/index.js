import express from 'express';
import env from "dotenv";
import cors from "cors";
import {Client} from "pg";
import axios from "axios";

const app = express();
const PORT = 3000;
env.config();

app.use(cors());
app.use(express.json());

const bookUrl = "https://openlibrary.org/search.json";
const coverUrl = "https://covers.openlibrary.org/b/id/";
const sizeUrl =  "-M.jpg";

const db = new Client({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    //ssl: {rejectUnauthorized: false}
});
//db.connect();

//CALL TO GET ALL BOOKS
app.get("/api/books", (req,res)=> { 
    const {condition} = req.query;
    if (condition === undefined || condition === "") { //IF THERE IS NOT CONDITION
        db.query("SELECT * FROM books", (err,result) => {
            if (err) {
                return res.status(500).json({ error: "Server Error" });
            } else {
                return res.json(result.rows);
            }
        });
    } else { //FILTERING THE BOOKS
        db.query("SELECT * FROM books WHERE condition = $1", [condition], (err,result) => {
                if (err) {
                    return res.status(500).json({ error: "Server Error" });
                } else {
                    return res.json(result.rows);
                }
            });
    }
}); 

//CALL WHEN SOMEONE SEARCHES
app.get("/api/search", async (req, res) => {
  try {
    const title = encodeURIComponent(req.query.title);
    const response = await axios.get(bookUrl + "?title=" + title);
    res.json(response.data);
    console.log(response.data.docs[0]);
  } catch (error) { res.status(500).json({ error: "Something went wrong" }); }
});


app.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`);
});
