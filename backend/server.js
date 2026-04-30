import express from "express"

const app = express()

app.get("/", (req, res) => {
    res.json({
        message: "Hello DOcker COntainer is working"
    })
})

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})