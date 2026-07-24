import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDb = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}?ssl=true&authSource=admin`
    );
    console.log(
      `database is connected at host ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("Data base got crashed ----- ", error);
    process.exit(1);
  }
};

export default connectDb;
