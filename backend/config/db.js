import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;

const connectDB = async () => {
    try {
        let uri = process.env.MONGODB_URI;
        const invalidUri = !uri || uri.includes('<') || uri.includes('your_') || uri.includes('example') || uri.includes('cluster0.abcde.mongodb.net');

        if (invalidUri) {
            console.log("⚠️ No valid MONGODB_URI found. Starting temporary in-memory MongoDB for local development...");
            memoryServer = await MongoMemoryServer.create();
            uri = memoryServer.getUri();
            process.env.MONGODB_URI = uri;
        }

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15000,
        });
        console.log("✅ Database Connected Successfully");
    } catch (error) {
        console.error("❌ Database Connection Error:", error.message);
        process.exit(1);
    }
};

export default connectDB;
