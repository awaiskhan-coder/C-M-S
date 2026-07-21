import Labor from "../models/Labor.js";

// Create Labor
export const createLabor = async (req, res) => {
  try {
    const labor = await Labor.create(req.body);

    res.status(201).json(labor);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Labor
export const getLabor = async (req, res) => {
  try {
    const labor = await Labor.find().populate(
      "project",
      "projectName clientName"
    );

    res.status(200).json(labor);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteLabor = async (req, res) => {
  try {
    await Labor.findByIdAndDelete(req.params.id);

    res.json({
      message: "Labor deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateLabor = async (req, res) => {
  try {
    const labor = await Labor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(labor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};