import Material from "../models/Material.js";

// Create Material
export const createMaterial = async (req, res) => {
  try {
    const { project, materialName, quantity, price } = req.body;

    const totalAmount = quantity * price;

    const material = await Material.create({
      project,
      materialName,
      quantity,
      price,
      totalAmount,
    });

    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Materials
export const getMaterials = async (req, res) => {
  try {
    const materials = await Material.find().populate(
      "project",
      "projectName"
    );

    res.status(200).json(materials);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteMaterial = async (req, res) => {
  try {
    await Material.findByIdAndDelete(req.params.id);

    res.json({
      message: "Material deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateMaterial = async (req, res) => {
  try {
    const material = await Material.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};