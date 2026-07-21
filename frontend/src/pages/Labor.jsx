import { useEffect, useState } from "react";
import { getLabor, deleteLabor } from "../services/laborService";
import AddLaborModal from "../components/AddLaborModal";

const Labor = () => {
  const [labor, setLabor] = useState([]);
  const [open, setOpen] = useState(false);
  const [editLabor, setEditLabor] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchLabor();
  }, []);

  const fetchLabor = async () => {
    try {
      const { data } = await getLabor();
      setLabor(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this labor?")) return;

    try {
      await deleteLabor(id);
      fetchLabor();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Labor Management</h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search labor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64"
          />

          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Labor
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Project</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Daily Wage</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {labor
              .filter((item) =>
                (item.name || "").toLowerCase().includes(search.toLowerCase()),
              )
              .map((item) => (
                <tr key={item._id} className="border-t">
                  <td className="p-4">{item.name}</td>
                  <td className="p-4">{item.project?.projectName}</td>
                  <td className="p-4">{item.role}</td>
                  <td className="p-4">PKR {item.dailyWage}</td>
                  <td className="p-4">{item.phone}</td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditLabor(item);
                          setOpen(true);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {open && (
        <AddLaborModal
          setOpen={setOpen}
          fetchLabor={fetchLabor}
          editLabor={editLabor}
        />
      )}
    </div>
  );
};

export default Labor;
