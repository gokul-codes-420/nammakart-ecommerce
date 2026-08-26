import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn && mongoose.connection.readyState >= 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set("bufferCommands", false);
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 3000,
    };

    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
    const targetUri = (uri.includes("mongodb+srv") || uri.includes("?")) ? uri : `${uri}/nammakart`;

    cached.promise = mongoose
      .connect(targetUri, opts)
      .then((mongooseInstance) => {
        return mongooseInstance;
      })
      .catch((err) => {
        cached.promise = null;
        console.warn("MongoDB Connection Notice:", err.message);
        return null;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    return null;
  }
}

export default connectDB;
