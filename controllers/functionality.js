
import { Task } from "../model/TASKDATABSE.js"

const allTask = async (req, res)=>{
  try {
    const getAll = await Task.find({})
    res.status(200).json(getAll)
  } catch (error) {
    res.status(500).json({msg:err})
  }
}

const createTask = async(req, res)=>{
  try {
    const task = await Task.create(req.body)    
    res.status(201).json({task})
  } catch (error) {
    res.status(500).json({msg:error})
  }
}

const editTask = async (req, res)=>{
  const {id} = req.params;
  try {
    const edit = await Task.findByIdAndUpdate({_id:id}, req.body, {new:true, runValidators: true,  })
    res.status(201).json(edit)
  if(edit){
    res.status(404).json({msg: "in correct id"})
  }

  } catch (error) {
    res.status(500).json({msg:error})
  }
  res.send("Task edited")
}

const deleteTask = async (req, res)=>{
  const {id} =req.params
  try {
    const deleteItem = await Task.findByIdAndDelete({_id:id})
  
    if(!deleteItem){
      return res.status(404).json({msg: "in correct id"})
    }
    res.status(200).json(deleteItem)
  } catch (error) {
    res.status(404).json({msg: error})
  }
}
export {
    allTask,
    createTask,
    editTask,
    deleteTask
}