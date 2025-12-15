import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://admin:adminpass@cluster0.l8fgfd8.mongodb.net/food-del?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("DB Connected");
  } catch (error) {
    console.log("DB Error:", error);
  }
};
