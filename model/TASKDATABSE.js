import mongoose from "mongoose";

const schema = new mongoose.Schema({
    taskName:{
        type: String,
        required: [true, "Task name is required"],
        trim: true  
    },
    completed:{
        type: Boolean,
        required: false
    }
})

export const Task= mongoose.model('Task', schema )