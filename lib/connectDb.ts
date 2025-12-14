import mongoose from 'mongoose';
const MONGODB_URI = process.env.MONGODB_URI;


const connection = {
    isConnected: 0,
}

const connectDb = async () => {
    if (connection.isConnected) {
        return;
    }
    try {
        const db = await mongoose.connect(MONGODB_URI!);
        connection.isConnected = db.connections[0].readyState;
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection error", error);
    }
}
export default connectDb;