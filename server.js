import express from "express";
import { connectDB } from "./config/db.js";
import pasteRoutes from "./routes/pasteRoutes.js";

const app = express();
const PORT = 3000;
app.use(express.json());

connectDB();

app.use("/api", pasteRoutes);


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});