import mongoose from "mongoose";

const connectToDb = async ()=> {
    const connectionUrl = process.env.MONGO_URI

    if(!connectionUrl) {
        throw new Error("MONGO_URI is not defined in your .env.local file")
    }

    // 1 = connected, 2 = connecting

    if(mongoose.connection.readyState >= 1) return;

    try{
        await mongoose.connect(connectionUrl);
        console.log("Blog database connected successfully");
    }catch (error) {
        console.error("Database connection failed", error);
        throw error;
    }
};


export default connectToDb;
