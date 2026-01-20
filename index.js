const express = require("express")
const app = express()

let currentKey = generateKey()

function generateKey() {
    return Math.random().toString(36).substring(2, 14).toUpperCase()
}

setInterval(() => {
    currentKey = generateKey()
    console.log("Key refreshed:", currentKey)
}, 86400000)

app.get("/", (req, res) => {
    res.send(`<h1>Today's Key</h1><h2>${currentKey}</h2>`)
})

app.get("/key", (req, res) => {
    res.json({ key: currentKey })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("Server running")
})
