import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import { createExpense, updateExpense } from "../services/expenseService";


const AddExpenseModal = ({
  setOpen,
  fetchExpenses,
  editExpense,
  setEditExpense,
}) => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    project: "",
    expenseName: "",
    amount: "",
  });

  useEffect(() => {
    if (editExpense) {
      setFormData({
        project: editExpense.project?._id || "",
        expenseName: editExpense.expenseName,
        amount: editExpense.amount,
      });
    }
  }, [editExpense]);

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

    if (editExpense) {
      await updateExpense(editExpense._id, formData);
      toast.success("Expense Updated Successfully");
    } else {
      await createExpense(formData);
      toast.success("Expense Added Successfully");
    }

    fetchExpenses();
    setOpen(false);
    setEditExpense(null);

    setFormData({
      project: "",
      expenseName: "",
      amount: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white w-full max-w-xl rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6">Add Expense</h2>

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
            name="expenseName"
            value={formData.expenseName}
            onChange={handleChange}
            placeholder="Expense Name"
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Amount"
            className="border p-3 rounded-lg"
          />

          <div className="col-span-2 flex justify-end gap-3">
            <button
              onClick={() => {
                setOpen(false);
                setEditExpense(null);
              }}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              {editExpense ? "Update Expense" : "Save Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;
