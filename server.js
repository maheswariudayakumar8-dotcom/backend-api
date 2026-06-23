const express = require("express");
const userRoutes = require("./routes/users");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend API Running Successfully"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});