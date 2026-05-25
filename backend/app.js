const express = require("express");
const app = express();
const cors = require("cors");
const port = 5000;

const messageRouter = require("./routes/message");

app.use(express.json());
app.use(cors());

app.use("/messages", messageRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
