import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB, prisma } from "./config/db.js";

//import routes

import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js"
import watchlistRoutes from "./routes/watchlistRoutes.js";

const app = express();

config();
connectDB();



// body parser middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));




// API routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const port = 5001;

const server = app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

process.on("unhandledRejection", async (error) => {
  console.error("Unhandled Rejection:", error);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// handle unhandled exceptions and rejections
process.on("unhandleException", async (error) => {
  console.error("Unhandled Exception:", error);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// graceful shutdown
process.on("SIGTERM", async (error) => {
  console.error("SIGTERM received, shutting down gracefully:", error);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});
