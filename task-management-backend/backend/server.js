require("dotenv").config({ path: __dirname + "/.env" });
const express = require("express");
const cors = require("cors");

const app = express();
const mongoose = require("mongoose");

app.use(express.json());
const corsOption = {
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
};

app.use(cors(corsOption));
const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Mongo db connected successfully");

    app.listen(PORT, () => {
        console.log("Task Management app is running successfully.");
    });
})
.catch(err => console.log(err));

// Create Tasks schema
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },
    dueDate: Date
}, { timestamps: true });

// Create a Task model
const Task = mongoose.model("Task", taskSchema);

// Health check
app.get("/", (req, res) => {
    res.send("Task Management app is running successfully.");
});
// Add Task
app.post("/tasks", async(req, res) => {
    const task = new Task(req.body);
    const result = await task.save();
    console.log(result);
    res.status(201).json(result);
});
// Fetch all tasks
app.get("/tasks", async (req, res) => {
    const output = await Task.find();
    res.send(output);
});
// Fetch Task by Id
app.get("/tasks/:id", async (req, res) => {
    const idd = req.params.id;

    const task = await Task.findById(idd);

    if (!task) {
        return res.status(404).json({
            error: "Task not found with ID: " + idd
        });
    }

    res.send(task);
});
// Update Task
app.put("/tasks/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const result = await Task.findByIdAndUpdate(
            idd,
            req.body,
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                error: "Task not found with ID: " + idd
            });
        }

        res.send(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});
// Update Task
app.put("/tasks/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const result = await Task.findByIdAndUpdate(
            idd,
            req.body,
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                error: "Task not found with ID: " + idd
            });
        }

        res.send(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});
// Delete Task by Id
app.delete("/tasks/:id", async (req, res) => {
    try {
        const idd = req.params.id;

        const result = await Task.findByIdAndDelete(idd);

        if (!result) {
            return res.status(404).json({
                error: "Task not found with ID: " + idd
            });
        }

        res.status(200).json({
            message: "Deleted successfully with id: " + idd
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});
// Filter tasks by status
app.get("/tasks/status/:status", async (req, res) => {
    const status = req.params.status;

    const output = await Task.find({
        status: status
    });

    res.send(output);
});
// Filter tasks by priority
app.get("/tasks/priority/:priority", async (req, res) => {
    const priority = req.params.priority;

    const output = await Task.find({
        priority: priority
    });

    res.send(output);
});
// Search tasks by title
app.get("/tasks/search/:title", async (req, res) => {
    const title = req.params.title;

    const output = await Task.find({
        title: { $regex: title, $options: "i" }
    });

    res.send(output);
});
// Count tasks by status
app.get("/tasks/count/status", async (req, res) => {
    const output = await Task.aggregate([
        {
            $group: {
                _id: "$status",
                totalTasks: { $sum: 1 }
            }
        }
    ]);

    res.send(output);
});
// Sort Tasks by Created Date
app.get("/tasks/sort", async (req, res) => {
    const output = await Task.find().sort({
        createdAt: -1
    });
    res.send(output);
});
// Sort Tasks by Due Date
app.get("/tasks/sort/dueDate", async (req, res) => {
    const output = await Task.find().sort({
        dueDate: 1
    });
    res.send(output);
});
// Task Summary
app.get("/tasks/stats", async (req, res) => {
    const total = await Task.countDocuments();
    const pending = await Task.countDocuments({ status: "Pending" });
    const inProgress = await Task.countDocuments({ status: "In Progress" });
    const completed = await Task.countDocuments({ status: "Completed" });

    res.send({
        totalTasks: total,
        pendingTasks: pending,
        inProgressTasks: inProgress,
        completedTasks: completed
    });
});
// Count tasks by priority
app.get("/tasks/count/priority", async (req, res) => {
    const output = await Task.aggregate([
        {
            $group: {
                _id: "$priority",
                totalTasks: { $sum: 1 }
            }
        }
    ]);

    res.send(output);
});
// Error Handling
app.use((err, req, res, next) => {
    console.log(err.message);
    res.status(500).json({
        error: "Internal Server Error"
    });
});
