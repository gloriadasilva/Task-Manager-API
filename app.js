
import express from 'express'
const app = express();
import './routes/tasks.js' 
import { connectDB } from './db/TASKDB.js';
import route from './routes/tasks.js';
import 'dotenv/config'
import { notFound } from './middleware/not-found.js';

app.use(express.static('public'))
app.use(express.json())
app.use('/api/v1', route)
app.use(notFound)

const port = process.env.PORT || 5000;

const startApp = async ()=>{

try {
    await connectDB(process.env.MONGO_URI)
    app.listen(port, ()=>{
        console.log("server is running");
    })
} catch (error) {
    console.log("error");
}
}

startApp();
