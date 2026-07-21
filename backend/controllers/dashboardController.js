import Project from "../models/Project.js";
import Labor from "../models/Labor.js";
import Material from "../models/Material.js";
import Expense from "../models/Expense.js";

export const getDashboardData = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const totalLabor = await Labor.countDocuments();

    const materials = await Material.find();
    const expenses = await Expense.find();

    const totalMaterialCost = materials.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
      0,
    );

    const totalExpense = expenses.reduce(
      (sum, item) => sum + (item.amount || 0),0
    );

    const recentProjects = await Project.find()
      // .sort({ createdAt: -1 })
      // .limit(5);
    const latestLabor = await Labor.find()
      .sort({ createdAt: -1 })
      .limit(2)
      .populate("project", "projectName");

    const latestMaterials = await Material.find()
      .sort({ createdAt: -1 })
      .limit(2)
      .populate("project", "projectName");

    res.json({
      totalProjects,
      totalLabor,
      totalMaterialCost,
      totalExpense,
      recentProjects,

      projectProgress: recentProjects.map((project) => ({
        name: project.projectName,
        progress:
          project.status === "Completed"
            ? 100
            : project.status === "Running"
              ? 70
              : 30,
      })),

      activities: [
        ...latestLabor.map((item) => ({
          type: "Labor",
          title: `${item.laborName} added`,
          project: item.project?.projectName || "Unknown",
        })),

        ...latestMaterials.map((item) => ({
          type: "Material",
          title: `${item.materialName} added`,
          project: item.project?.projectName || "Unknown",
        })),
      ],
    });
    
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
  
};
