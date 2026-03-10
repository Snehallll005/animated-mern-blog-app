const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();   // ⭐⭐⭐ TERA SABSE BADA MISSING PART YE HI THA

// ---------------- MIDDLEWARE ----------------
app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "public")));


// ---------------- ROUTES ----------------
const authRoute = require("./routes/auth");
const uploadRoute = require("./routes/upload");
const postRoute = require("./routes/posts");

app.use("/api/auth", authRoute);
app.use("/api/upload", uploadRoute);
app.use("/api/posts", postRoute);


// ---------------- TEST ROUTE ----------------
app.get("/", (req, res) => {
  res.send("API is running perfectly 🚀");
});


// ---------------- MONGODB ----------------
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));


// ---------------- SERVER ----------------
app.listen(5000, () => {
  console.log("Server running on port 5000");
});