import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import { createLabor,updateLabor, } from "../services/laborService";
import toast from "react-hot-toast";

const AddLaborModal = ({
  setOpen,
  fetchLabor,
  fetchMaterials,
  editLabor = null,
}) => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    project: "",
    name: "",
    role: "",
    dailyWage: "",
    phone: "",
  });

  useEffect(() => {
  if (editLabor) {
    setFormData({
      project: editLabor.project,
      name: editLabor.name,
      role: editLabor.role,
      dailyWage: editLabor.dailyWage,
      phone: editLabor.phone,
    });
  }
}, [editLabor]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await getProjects();
      setProjects(data);
    } catch (error) {
      console.log(error);
    }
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
      if (editLabor) {
        await updateLabor(editLabor._id, formData);
        toast.success("Labor Updated Successfully");
      } else {
        await createLabor(formData);
        toast.success("Labor Added Successfully");
      }
      fetchLabor();


      setOpen(false);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white w-full max-w-xl rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Add Labor</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Labor Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Role"
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="dailyWage"
            value={formData.dailyWage}
            onChange={handleChange}
            placeholder="Daily Wage"
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="border p-3 rounded-lg"
          />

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

          <div className="col-span-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              {editLabor ? "Update Labor" : "Save Labor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLaborModal;
