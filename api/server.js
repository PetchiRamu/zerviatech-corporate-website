// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const sequelize = require("./config/db");
// const contactRoutes = require("./routes/contactRoutes");

// const Career = require("./models/Career"); 
// const Contact = require("./models/Contact");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api", contactRoutes);

// // Start Server
// const startServer = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log("✅ DB Connected");

//     await sequelize.sync();
//     console.log("✅ Tables Created");

//     app.listen(process.env.PORT, () => {
//       console.log(`🚀 Server running on port ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("❌ Error:", error);
//   }
// };

// startServer();


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Contact API Routes
app.use("/api", contactRoutes);

// Health Check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Zervia Tech Solutions API is running",
  });
});

// Server Configuration
const PORT = process.env.PORT || 5000;

// Start Server (No Database Connection)
app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Zervia Tech Solutions API Started");
  console.log(`Server running on port ${PORT}`);
  console.log("Database: Not required for Contact Form");
  console.log("--------------------------------");
});
