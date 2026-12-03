import express from "express";
import prisma from "../prisma.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all routes
router.use(authMiddleware);

// ==================== TASKS ====================

// Get all tasks
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch tasks." });
  }
});

// Add task
router.post("/tasks", async (req, res) => {
  try {
    const { title } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({ message: "Task title is required." });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        userId: req.userId,
      },
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Could not add task." });
  }
});

// Update task
router.put("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, completed } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const result = await prisma.task.updateMany({
      where: { id, userId: req.userId },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(completed !== undefined && { completed }),
      },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Task not found." });
    }

    const task = await prisma.task.findFirst({
      where: { id, userId: req.userId },
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Could not update task." });
  }
});

// Delete task
router.delete("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await prisma.task.deleteMany({
      where: { id, userId: req.userId },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete task." });
  }
});


// ==================== HABITS ====================

// Get all habits
router.get("/habits", async (req, res) => {
  try {
    const habits = await prisma.habit.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch habits." });
  }
});

// Add habit
router.post("/habits", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: "Habit name is required." });
    }

    const habit = await prisma.habit.create({
      data: {
        name: name.trim(),
        userId: req.userId,
      },
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: "Could not add habit." });
  }
});

// Update habit
router.put("/habits/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, completed } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid habit ID." });
    }

    const result = await prisma.habit.updateMany({
      where: { id, userId: req.userId },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(completed !== undefined && { completed }),
      },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Habit not found." });
    }

    const habit = await prisma.habit.findFirst({
      where: { id, userId: req.userId },
    });

    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: "Could not update habit." });
  }
});

// Delete habit
router.delete("/habits/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await prisma.habit.deleteMany({
      where: { id, userId: req.userId },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Habit not found." });
    }

    res.json({ message: "Habit deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete habit." });
  }
});


// ==================== EXPENSES ====================

// Get all expenses
router.get("/expenses", async (req, res) => {
  try {
    const expenses = await prisma.expense.findMany({
      where: { userId: req.userId },
      orderBy: { date: "desc" },
    });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch expenses." });
  }
});

// Add expense
router.post("/expenses", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    const parsedAmount = Number(amount);

    if (
      !title?.trim() ||
      amount === undefined ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0 ||
      !category?.trim()
    ) {
      return res.status(400).json({ message: "Please provide valid expense details." });
    }

    const expense = await prisma.expense.create({
      data: {
        title: title.trim(),
        amount: parsedAmount,
        category: category.trim(),
        ...(date && { date: new Date(date) }),
        userId: req.userId,
      },
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not add expense." });
  }
});

// Update expense
router.put("/expenses/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, amount, category, date } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid expense ID." });
    }

    const data = {};

    if (title !== undefined) data.title = title.trim();
    if (amount !== undefined) data.amount = Number(amount);
    if (category !== undefined) data.category = category.trim();
    if (date !== undefined) data.date = new Date(date);

    if (
      (data.title !== undefined && !data.title) ||
      (data.amount !== undefined &&
        (!Number.isFinite(data.amount) || data.amount <= 0)) ||
      (data.category !== undefined && !data.category) ||
      (data.date !== undefined && isNaN(data.date.getTime()))
    ) {
      return res.status(400).json({ message: "Invalid expense details." });
    }

    const result = await prisma.expense.updateMany({
      where: { id, userId: req.userId },
      data,
    });

    if (!result.count) {
      return res.status(404).json({ message: "Expense not found." });
    }

    const expense = await prisma.expense.findFirst({
      where: { id, userId: req.userId },
    });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not update expense." });
  }
});

// Delete expense
router.delete("/expenses/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await prisma.expense.deleteMany({
      where: { id, userId: req.userId },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Expense not found." });
    }

    res.json({ message: "Expense deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete expense." });
  }
});


// ==================== JOURNAL ====================

// Get all journal entries
router.get("/journal", async (req, res) => {
  try {
    const entries = await prisma.journalEntry.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch journal entries." });
  }
});

// Add journal entry
router.post("/journal", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content?.trim()) {
      return res.status(400).json({ message: "Journal entry is required." });
    }

    const entry = await prisma.journalEntry.create({
      data: {
        content: content.trim(),
        userId: req.userId,
      },
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: "Could not add journal entry." });
  }
});

// Delete journal entry
router.delete("/journal/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await prisma.journalEntry.deleteMany({
      where: { id, userId: req.userId },
    });

    if (!result.count) {
      return res.status(404).json({ message: "Journal entry not found." });
    }

    res.json({ message: "Journal entry deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete journal entry." });
  }
});

export default router;