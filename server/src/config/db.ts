import mongoose from "mongoose";


export async function connectDB(): Promise<void> {

  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {

    throw new Error(
      "MONGODB_URI is missing from environment variables."
    );

  }


  try {

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });


    console.log(
      `MongoDB Connected: ${mongoose.connection.host}`
    );

    console.log(
      `Database Name: ${mongoose.connection.name}`
    );

  } catch (error) {

    console.error("MongoDB connection failed:", error);

    throw error;

  }

}