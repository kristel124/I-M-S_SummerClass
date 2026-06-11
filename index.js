const express = require ("express");

const app = express();
const port = 3000;
require("dotenv").config();
const connectionString = process.env.CONNECT_STRING



const mongoose = require("mongoose");
mongoose
	.connect(connectionString)
	.then(() => console.log("connected to MongoDB"))
	.catch((err) => console.log(err));



app.listen(port, () => {
	console.log(`Server is running on ${port}`);
});

