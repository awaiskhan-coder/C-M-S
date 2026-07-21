import Project from "../models/Project.js";
import Labor from "../models/Labor.js";
import Material from "../models/Material.js";
import Expense from "../models/Expense.js";

export const getReport = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    const labor = await Labor.find({ project: projectId });
    const materials = await Material.find({ project: projectId });
    const expenses = await Expense.find({ project: projectId });

    const laborCost = labor.reduce(
      (sum, item) => sum + item.dailyWage,
      0
    );

    const materialCost = materials.reduce(
      (sum, item) => sum + item.totalAmount,
      0
    );

    const expenseCost = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    res.json({
      projectName: project.projectName,
      laborCost,
      materialCost,
      expenseCost,
      grandTotal:
        laborCost + materialCost + expenseCost,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};