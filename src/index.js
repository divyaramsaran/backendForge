import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import dotenv from "dotenv";
import express from "express";

dotenv.config({
  path: "./env",
});
const app = express();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI / DB_NAME);
    app.on("error", () => {
      console.log("ERROR your app is not working", error);
      throw error;
    });

    app.listen(process.env.PORT, () => {
      console.log("app is listening on port", process.env.PORT);
    });
  } catch (error) {
    console.error("ERROR", error);
    throw err;
  }
};
