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
const bookDescription = "https://openlibrary.org";
const descUrl = ".json";

const db = new Client({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    //ssl: {rejectUnauthorized: false}
});
db.connect();

//CALL TO GET ALL BOOKS
app.get("/api/books", async (req,res)=> { 
    try {
    const {status, tag} = req.query;
    let result;

    if (tag) {
        result = await db.query(`SELECT books.* FROM books
            JOIN tag_book ON tag_book.book_id = books.id
            JOIN tags ON tags.id = tag_book.tag_id
            WHERE tags.tag_name = $1`, [tag]);
    } else if (status) {
        result = await db.query("SELECT * FROM books WHERE status = $1", [status]);
    } else {
        result = await db.query("SELECT * FROM books");
    }
    res.json(result.rows);
    } catch (e) { res.status(500).json({ error: "Server error" }); }
});

//CALL WHEN SOMEONE SEARCHES
app.get("/api/search", async (req, res) => {
  try {
    const title = encodeURIComponent(req.query.title);
    const searchRes = await axios.get(bookUrl + "?title=" + title);
    if (searchRes.data.docs.length >= 1) {
        const book = searchRes.data.docs[0];
        // CHECK IF THE BOOK IS ALREADY ON MYSHELF
        const existing = await db.query(
            "SELECT id FROM books WHERE LOWER(title) = LOWER($1) AND LOWER(author_name) IS NOT DISTINCT FROM LOWER($2) LIMIT 1",
            [book.title, book.author_name?.[0] ?? null]
        );
        if (existing.rows.length > 0) {
            return res.json({ book: book, existingId: existing.rows[0].id });
        }
        const worksRes = await axios.get(bookDescription + book.key + descUrl);
        console.log(worksRes.data);
        if (typeof worksRes.data.description === 'string') {
            res.json({ book: book, description: worksRes.data.description});
        } else if (typeof worksRes.data.description === 'object') {
            res.json({ book: book, description: worksRes.data.description.value});
        } else {
            res.json({ book: book, description: "No description available" });
        }
    } else {
        res.json({ book: null });
    }
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

//CALL TO POST BOOK
app.post("/api/books", async (req,res) => {
    try {
        const {title, cover_url, description, author_name, year_released, status, preview, rating, total_pages, pages_read, tags} = req.body;
        // DON'T ADD THE SAME BOOK TWICE
        const existing = await db.query(
            "SELECT id FROM books WHERE LOWER(title) = LOWER($1) AND LOWER(author_name) IS NOT DISTINCT FROM LOWER($2) LIMIT 1",
            [title, author_name ?? null]
        );
        if (existing.rows.length > 0) {
            return res.status(409).json({ error: "Book already on myShelf", existingId: existing.rows[0].id });
        }
        const result = await db.query(
        "INSERT INTO books (title, cover_url, description, author_name, year_released, status, preview, rating, total_pages, pages_read) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id",
        [title, cover_url, description, author_name, year_released, status, preview, rating, total_pages, pages_read ]);
        const newBookId = result.rows[0].id;
        for (const tagId of tags) {            
            await db.query(
                "INSERT INTO tag_book (book_id, tag_id) VALUES ($1, $2)",
                [newBookId, tagId]
            );
        }
        res.status(201).json({message: "Book Added"});
    } catch (e) {
        res.status(500).json({error: "Server Error"});
        console.log(e)
    }
});

// CALL TO VIEW BOOK
app.get("/api/book/:id", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [req.params.id]);
    const tagsResult = await db.query(
    `SELECT tags.id, tags.tag_name, tags.color
     FROM tag_book
     JOIN tags ON tag_book.tag_id = tags.id
     WHERE tag_book.book_id = $1`,
    [req.params.id]
);
    res.json({book: result.rows[0], tags: tagsResult.rows});
  } catch (e) { res.status(500).json({ error: "Server error" }); }
});

//CALL TO DELETE BOOK
app.delete("/api/book/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM books WHERE id = $1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (e) { res.status(500).json({ error: "Server error" }); }
});

//CALL TO GET INFO TO EDIT
app.get("/api/book/edit/:id", async (req,res) => {
    try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [req.params.id]);
    const tagsResult = await db.query(
        `SELECT tags.id, tags.tag_name, tags.color
        FROM tag_book
        JOIN tags ON tag_book.tag_id = tags.id 
        WHERE tag_book.book_id = $1`,
        [req.params.id]);
        res.json({book: result.rows[0], tags: tagsResult.rows});
        } catch (e) { 
            res.status(500).json({ error: "Server error" });
        }       
});

//CALL TO UPDATE BOOK BUT THE QUICK UPDATE
app.put("/api/book/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { pages, status } = req.body;
    await db.query(
        "UPDATE books SET pages_read = COALESCE($1, pages_read), status = COALESCE($2, status) WHERE id = $3",
        [pages ?? null, status ?? null, id]
    );
    res.json({ message: "Updated" });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Server error" });
  }
});

//CALL TO UPDATE BOOK
app.put("/api/book/edit/:id", async (req, res) => {
  try {
    const {id} = req.params;
    const { status, preview, tags = [], rating, total_pages } = req.body;
    await db.query("BEGIN");
    const result = await db.query(
        "UPDATE books SET status = $1, preview = $2, rating = $3, total_pages = $4 WHERE id = $5",
        [status, preview, rating || null, total_pages || null, id]
    );

    if (result.rowCount === 0) {
      await db.query("ROLLBACK");
      return res.status(404).json({ error: "Book not found" });
    }

    await db.query(
        "DELETE FROM tag_book WHERE book_id = $1",
        [id]
    );
    for (const tagId of tags) {            
            await db.query(
                "INSERT INTO tag_book (book_id, tag_id) VALUES ($1, $2)",
                [id, tagId]
            );
        }
    await db.query("COMMIT");
    res.json({ message: "Updated" });
    }catch (e) { 
        await db.query("ROLLBACK");
        console.log(e);
        res.status(500).json({ error: "Server error" });
    }
});

//GET NOTES FOR A BOOK
app.get("/api/notes/:bookId", async (req, res) => {
    try {
        const { bookId } = req.params;
        const result = await db.query("SELECT * FROM book_notes WHERE book_id = $1", [bookId]);
        res.json(result.rows);
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: "Server error" });
    }
});

//POST A NEW NOTE
//POST A NEW NOTE
app.post("/api/notes", async (req, res) => {
    try {
        const { book_id, title, content, page } = req.body;
        const result = await db.query(
            "INSERT INTO book_notes (book_id, title, content, page) VALUES ($1, $2, $3, $4) RETURNING *",
            [book_id, title, content, page || null]
        );
        res.status(201).json(result.rows[0]);
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE NOTES
app.delete("/api/notes/:id", async (req, res) => {
    try {
        const { id } = req.params; 
        await db.query("DELETE FROM book_notes WHERE id = $1", [id]);
        res.json({ message: "Deleted" });
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: "Server error" });
    }
});

//CALL TO GET ALL TAGS
app.get("/api/tags", (req,res)=> { 
    db.query("SELECT * FROM tags", (err,result) => {
        if (err) {
            return res.status(500).json({ error: "Server Error" });
        } else {
            return res.json(result.rows);
        }
    });
});

//CALL TO POST TAG
app.post("/api/tags", async (req,res) => {
    try {
        const {title, color} = req.body;
        await db.query(
        "INSERT INTO tags (tag_name, color) VALUES ($1, $2) RETURNING *",
        [title, color]);
        res.status(201).json({message: "Added"});
    } catch (e) {
        res.status(500).json({error: "Server Error"});
    }
});

// DELETE TAG
app.delete("/api/tags/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM tags WHERE id = $1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (e) { res.status(500).json({ error: "Server error" }); }
});

app.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`);
});
