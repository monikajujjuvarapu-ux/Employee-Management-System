const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 🔑 Route Imports
const employeeRoutes = require("./routes/employeeRoutes");
const authRoutes = require("./routes/authRoutes"); 

const app = express();

/* ------------------ MIDDLEWARES ------------------ */
app.use(cors());
app.use(express.json()); // <--- IDHI PAKKA ROUTES KANTE PAINA UNDALI! (Error dynamic fixed)

/* -------------------- ROUTES -------------------- */
// 🟢 Employee Operations Route
app.use("/api/employees", employeeRoutes);

// 🔐 Authentication Route (Login & Signup link handler)
app.use("/api/auth", authRoutes); 

/* -------------- MONGOOSE CONNECTION -------------- */
// REMINDER: Nee custom MongoDB Atlas connection string ikkada copy-paste chesko bro
const MONGO_URI = "YOUR_MONGODB_ATLAS_CONNECTION_STRING_HERE"; 

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Database Connected Successfully! 🎉"))
  .catch((err) => console.error("Database Connection Error ❌:", err.message));

/* ----------------- SERVER START ----------------- */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running smoothly on port ${PORT} 🚀`);
});