const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");



const url= process.env.URL_DB;
mongoose.connect(url)
.then(()=> console.log("db connected"))
.catch((e)=>{
    console.log(e);
})




app.get("/", (req, res)=> {
    res.send("hello");
});

app.use("/api/auth", authRoutes);



app.listen(8000, (req, res)=> {
    console.log("server started");
});