const express = require("express");
const userRouter = require("./routes/user");
const { connectMongoDb } = require("./connection");
const { logReqRes } = require("./middlewares");

//middleware
const app = express();
const PORT = 9000;
app.use(express.json());

//Middleware
app.use(express.json());
app.use(logReqRes("log.txt"));

//Routes
app.use("/users", userRouter);

//Connection
connectMongoDb("mongodb://127.0.0.1:27017/db1")
  .then(() => {
    console.log("DB Sucess");
  })
  .catch((err) => console.log("Error:", err));

//listening to ports
app.listen(PORT, () => {
  console.log("Server Connected...");
});
