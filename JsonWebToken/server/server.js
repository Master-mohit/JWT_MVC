const express = require("express");
const app = express();
const router = require("../routers/UserRouter");
const connect = require('../config/db');

app.use(express.json());

connect();

app.get("/", (req, res) => {
    res.send("hello world")
})

app.use('/api', router);



app.listen(3000, () => {
    console.log("Server is running on port 3000");
})