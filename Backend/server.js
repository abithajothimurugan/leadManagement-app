const express = require("express");
const cors = require("cors");

const connectDB = require('./DB/db')
const leadRouter = require('./Route/leadRoutes')
const app = express();

app.use(cors());
app.use(express.json());

connectDB()
app.use('/leads', leadRouter)


const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
