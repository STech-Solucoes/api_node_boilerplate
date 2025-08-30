import app from "./src/app";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(port, async () => {
  try {
    await prisma.$connect();
    console.log("Connected to database");
  } catch (err) {
    console.error("Database connection error:", err);
  }
  console.log(`Server running on port ${port}`);
});
