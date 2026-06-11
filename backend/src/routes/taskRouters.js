import express from "express";
import Task from "../models/Task.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const data = await Task.find().sort({ createdAt: "ascending" });
    res.status(200).json(data);
  } catch (error) {
    console.error("Error with the tasks");
  }
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const task = new Task({ title });

    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: "Loi Post" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      { new: true } // sau khi update thì sẽ trả về giá trị
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Error 404" });
    }
    res.json(updatedTask);
  } catch (error) {
    res.json({ message: "Error System" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleteTask = await Task.findByIdAndDelete(req.params.id);
    if (!deleteTask) {
      res.status(404).json({ message: "Error with delete the task" });
    }
    res.json(deleteTask);
  } catch (error) {
    res.json({ message: "Error System" });
  }
});

export default router;
