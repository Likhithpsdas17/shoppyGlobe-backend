const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const app = express();
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require("./routes/cartRoutes");
const cors = require("cors");

// Connect to MongoDB database
connectDB();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send("shoppyGlobe Backend Running");
});

app.use("/", productRoutes);
app.use("/", authRoutes);
app.use("/", cartRoutes);

const PORT = 8080;
app.listen(PORT, ()=> {
    console.log(`server connected at port ${PORT}`);
});