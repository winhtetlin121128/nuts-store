import express from 'express';
import product  from './user.js'

const app = express();

app.get("/", (req, res) => {
    res.send("Server is ready");
});

app.get("/api/product", (req, res) => {
    res.send(product)
})

app.use(express.static('public'))

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`)
})