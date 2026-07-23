import express from "express";
import router from "./routes/routes.js";
import cors from 'cors';
import connectDB from "./Database/db.js";

//const express = require("express");
const app = express();
app.use(cors());
app.use('/', router);

connectDB();



app.listen(3000, () => {
  console.log("server is app listening on port 3000");
});