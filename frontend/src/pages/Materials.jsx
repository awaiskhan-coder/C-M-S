import { useEffect, useState } from "react";
import AddMaterialModal from "../components/AddMaterialModal";
import {
  getMaterials,
  createMaterial,
  deleteMaterial,
} from "../services/materialService";

const Materials = () => {
  const [materials, setMaterials] = useState([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editMaterial, setEditMaterial] = useState(null);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const { data } = await getMaterials();
      setMaterials(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this material?")) return;

    try {
      await deleteMaterial(id);
      fetchMaterials();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Materials Management</h1>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search material..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64"
          />
          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Material
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Material</th>
              <th className="p-4 text-left">Project</th>
              <th className="p-4 text-left">Quantity</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Total</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {materials
              .filter((item) =>
                (item.materialName || "").toLowerCase().includes(search.toLowerCase()),
              )
              .map((item) => (
                <tr key={item._id} className="border-t">
                  <td className="p-4">{item.materialName}</td>
                  <td className="p-4">{item.project?.projectName}</td>
                  <td className="p-4">{item.quantity}</td>
                  <td className="p-4">PKR {item.price}</td>
                  <td className="p-4 font-semibold">PKR {item.totalAmount}</td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditMaterial(item);
                          setTimeout(() => {
                            setOpen(true);
                          }, 0);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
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
        <AddMaterialModal
          setOpen={setOpen}
          fetchMaterials={fetchMaterials}
          editMaterial={editMaterial}
          setEditMaterial={setEditMaterial}
        />
      )}
    </div>
  );
};

export default Materials;
