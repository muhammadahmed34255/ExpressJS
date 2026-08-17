import express from "express";
import router from "./routes/user.routes.js";
import errorHandler from "./middlewear/errorhandler.js";
const app = express();

app.use(express.json());

app.use("/users", router);
app.use(errorHandler);


const server = app.listen(3000, () => {
    console.log("Server running on port 3000");
});
