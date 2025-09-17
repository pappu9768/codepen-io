import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import router from './Routes/authRoutes.js';
import cors from 'cors'
dotenv.config()
const app = express();

app.use(cors({
    origin:' http://localhost:5173'
}))
app.use(express.json())

app.use('/auth',router);




const port = process.env.PORT || 5000
const url = process.env.MONGO_URI


const connectDB = async() => {
    try {
        await mongoose.connect(url);
        console.log('Database Connected Successfully')
    } catch (error) {
        console.log(error);
    }
}


app.listen(port,() => {
    connectDB();
    console.log(`Server is running on ${port}`);
})