require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const productRoutes = require("./routes/routes");

const app = express();


app.use(cors());
app.use(express.json());


connectDB();

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.send("<h1>Product Management Server Running</h1>");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
