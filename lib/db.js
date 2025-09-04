import mongoose from "mongoose";

export const ConnectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`😁:Database has connected Successfully:${conn.connection.host}`);
    } catch (error) {
        console.log(`😟:Database connection failed:${error}`);
        process.exit(1);
    }
}