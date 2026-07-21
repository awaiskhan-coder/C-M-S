import { createProject, updateProject } from "../services/projectService";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const AddProjectModal = ({
  setOpen,
  fetchProjects,
  selectedProject,
  setSelectedProject,
}) => {
  const [formData, setFormData] = useState({
    projectName: "",
    clientName: "",
    location: "",
    budget: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "Pending",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedProject) {
      setFormData({
        projectName: selectedProject.projectName,
        clientName: selectedProject.clientName,
        location: selectedProject.location,
        budget: selectedProject.budget,
        description: selectedProject.description,
        startDate: selectedProject.startDate?.split("T")[0],
        endDate: selectedProject.endDate?.split("T")[0],
        status: selectedProject.status,
      });
    }
  }, [selectedProject]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedProject) {
        await updateProject(selectedProject._id, formData);
        toast.success("Project Added Successfully");
      } else {
        await createProject(formData);
        toast.success("Project Updated Successfully");
      }

      fetchProjects();

      setOpen(false);

      setSelectedProject(null);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white w-full max-w-2xl rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Add New Project</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="projectName"
            value={formData.projectName}
            onChange={handleChange}
            placeholder="Project Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            placeholder="Client Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            placeholder="Budget"
            className="border p-3 rounded-lg"
          />

          <input
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            type="date"
            className="border p-3 rounded-lg"
          />

          <input
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            type="date"
            className="border p-3 rounded-lg"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option>Pending</option>
            <option>Running</option>
            <option>Completed</option>
          </select>

          <textarea
            placeholder="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="border p-3 rounded-lg col-span-2"
            rows="4"
          ></textarea>

          <div className="col-span-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-gray-300 rounded-lg"
              onClick={() => {
                setOpen(false);
                setSelectedProject(null);
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Save Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectModal;
