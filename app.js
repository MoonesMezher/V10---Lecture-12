const express = require("express");
const app = express();

// middlewares
app.use(express.json())

const users = [
    { id: 1, name: "Moones" },
    { id: 2, name: "Heba" },
]

// GET /api/users -> status: 200, data: [{ id, name }, ...]
app.get("/api/users", (req, res) => {
    res.status(200).json(users)
})

// find by id
app.get("/api/users/:id", (req, res) => {
    // url: req.params 
    const id = +req.params.id; // +"1"

    const user = users.find(e => e.id === id); // === 

    if(!user) {
        return res.status(404).json("This User Does Not Exist");
    }

    return res.status(200).json(user)
    /* res.status(200).json(id); */
    // url: req.query
    // NOTE: anything get from url => as string
    // req.body
    // req.headers

    // why i get empty page (white) => data = undefined
})

// create user
app.post("/api/users", (req, res) => {
    const { name } = req.body;

    users.push({ id: new Date().getTime(), name })

    res.status(201).json({ message: "Added Successfully" })
})

app.listen(3000, () => {
    console.log("Server is Running Successfully");
})

// url -> domain: server, path: function

// "http://localhost:3000/api/users"