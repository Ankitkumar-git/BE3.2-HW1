const express = require("express")
const app = express()

app.use(express.json())

const PORT = process.env.PORT || 3000

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
]

const todos = [
    { id: 1, title: "Water the plants", day: "Saturday" },
]

// 1. Home route
app.get("/", (req, res) => {
    res.send("Hello, Express server.")
})

// 2. Add a book
app.post("/books", (req, res) => {
    const { id, title, author, year } = req.body || {}

    if (!id || !title || !author || !year) {
        return res.status(400).json({ error: "id, title, author and year are required." })
    }

    const newBook = { id, title, author, year }
    books.push(newBook)
    res.status(201).json(newBook)
})

// 3. Get all books
app.get("/books", (req, res) => {
    res.json(books)
})

// 4. Add a todo
app.post("/todos", (req, res) => {
    const { id, title, day } = req.body || {}

    if (!id || !title || !day) {
        return res.status(400).json({ error: "id, title and day are required." })
    }

    const newTodo = { id, title, day }
    todos.push(newTodo)
    res.status(201).json(newTodo)
})

// 5. Get all todos
app.get("/todos", (req, res) => {
    res.json(todos)
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
