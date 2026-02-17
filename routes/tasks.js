import express from 'express'

const route = express.Router();
import { allTask, createTask, editTask, deleteTask } from '../controllers/functionality.js';

route.get('/all-tasks', allTask)
route.post('/create-tasks', createTask)
route.patch('/edit-tasks/:id', editTask)
route.delete('/delete-task/:id', deleteTask)

export default route