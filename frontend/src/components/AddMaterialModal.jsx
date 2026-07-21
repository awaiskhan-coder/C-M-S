import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import { createMaterial, updateMaterial } from "../services/materialService";

import toast from "react-hot-toast";

const AddMaterialModal = ({
  setOpen,
  fetchMaterials,
  editMaterial,
  setEditMaterial,
}) => {
  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    project: "",
    materialName: "",
    quantity: "",
    price: "",
  });

  useEffect(() => {
    if (editMaterial) {
      setFormData({
        project: editMaterial.project,
        materialName: editMaterial.materialName,
        quantity: editMaterial.quantity,
        price: editMaterial.price,
      });
    }
  }, [editMaterial]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data } = await getProjects();
    setProjects(data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editMaterial) {
        await updateMaterial(editMaterial._id, formData);
        toast.success("Material Updated Successfully");
      } else {
        await createMaterial(formData);
        toast.success("Material Added Successfully");
      }

      setEditMaterial(null);
      setOpen(false);
      fetchMaterials();

      setFormData({
        project: "",
        materialName: "",
        quantity: "",
        price: "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };
  const handleClose = () => {
    setEditMaterial(null);
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white w-full max-w-xl rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Add Material</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <select
            name="project"
            value={formData.project}
            onChange={handleChange}
            className="border p-3 rounded-lg col-span-2"
          >
            <option value="">Select Project</option>

            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.projectName}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="materialName"
            value={formData.materialName}
            onChange={handleChange}
            placeholder="Material Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            value={formData.quantity * formData.price || 0}
            className="border p-3 rounded-lg bg-gray-100"
            disabled
          />

          <div className="col-span-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              {editMaterial ? "Update Material" : "Save Material"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMaterialModal;
