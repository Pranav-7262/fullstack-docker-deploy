import express from "express";
import cors from "cors";
const app = express();

app.use(express.json({ limit: "100mb" }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      " http://localhost:5174",
      "http://localhost:3000",
      //add prod origin
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
const PORT = 3000;
app.get("/api/message", (req, res) => {
  res.json({ message: "HI from DEVELOPMENT !" });
});
app.listen(PORT, "0.0.0.0", () => console.log(`Running on PORT ${PORT}`));
