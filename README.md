# 📚 MyShelf

A full-stack personal book tracker. Search any book through the Open Library API, add it to your shelf, track reading progress page by page, organise books with colour-coded tags, and keep notes for every book.

![MyShelf demo](docs/screenshots/demo.gif)

## ✨ Features
- 🔎 **Search** any book via the Open Library API (cover, author, year, description)
- 📖 **Shelves** for Currently Reading, Finished and Want to Read
- ➕ **Quick progress updates**, with a prompt to mark a book finished on the last page
- 🏷️ **Custom colour tags**, each with its own shelf on the home page
- 📝 **Notes per book**, with optional page numbers
- ✏️ **Edit** status, rating, review and tags

## 🛠️ Tech Stack
| Layer | Tools |
|-------|-------|
| Frontend | React, Vite, React Router, CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| External API | Open Library |

## 📸 Screenshots
| Home | Book view |
|------|-----------|
| ![Home](docs/screenshots/home.png) | ![Book view 1](docs/screenshots/book1.png) |
| ![Book view 2](docs/screenshots/book2.png) |

| Edit | Tags |
|------|------|
| ![Edit](docs/screenshots/edit.png) | ![Tags](docs/screenshots/tags.png) |

## 🗄️ Database Design
- `books`: each book with its status, rating, review and reading progress
- `tags`: custom tags with a colour
- `tag_book`: links books and tags (many-to-many)
- `book_notes`: notes belonging to a book

Rules are enforced in the database itself: ratings must be between 1 and 10, pages read can't exceed total pages, and deleting a book automatically removes its notes and tag links (`ON DELETE CASCADE`).

## 🚀 Run it locally

**Requirements:** Node.js 18+, PostgreSQL 15+

**1. Clone the repo**
```bash
git clone https://github.com/GiwrgosMpaos/myShelf.git
cd myShelf
```

**2. Create the database**
```bash
createdb -U postgres my_shelf
psql -U postgres -d my_shelf -f server/db/schema.sql
```

**3. Start the backend**
```bash
cd server
cp .env.example .env   # then add your PostgreSQL password
npm install
node index.js
```

**4. Start the frontend** (in a second terminal)
```bash
cd client
npm install
npm run dev
```

**5.** Open http://localhost:5173

## 📁 Project Structure
```
myShelf/
├── client/                React frontend
│   └── src/
│       ├── components/    Header, SearchBar, BookList, Book
│       └── views/         Home, BookView, EditPage, FullList, TagList, Result
├── server/                Express API
│   ├── index.js
│   └── db/schema.sql
└── docs/screenshots/
```

## 💡 What I Learned
- **Data types matter between layers.** Tag IDs arrived as strings in one place and numbers in another, so `"3" === 3` silently failed and broke tag selection. I learned to normalise data as soon as it enters the frontend.
- **Partial updates with `COALESCE`.** My quick-progress route was overwriting the book's status with `NULL` whenever only the page count was sent. Using `COALESCE` lets one endpoint update just the fields it receives.
- **Transactions keep data consistent.** Editing a book replaces all its tags, so the update runs inside `BEGIN`/`COMMIT` with a `ROLLBACK` on error. A failure never leaves half-saved data.
- **React state over page reloads.** Navigating to the page you're already on doesn't re-run `useEffect`, so I switched to updating state directly after each request. The UI now updates instantly.

## 👤 Author
**Giwrgos Mpaos** · [LinkedIn](https://linkedin.com/in/giwrgos-mpaos)
