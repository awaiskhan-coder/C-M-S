import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import { getReport } from "../services/reportService";

const Reports = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [report, setReport] = useState(null);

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

  const handleReport = async () => {
    if (!projectId) return alert("Select a project");

    try {
      const { data } = await getReport(projectId);
      setReport(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Project Report
      </h1>

      <div className="flex gap-4">

        <select
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="border p-3 rounded-lg flex-1"
        >
          <option value="">Select Project</option>

          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.projectName}
            </option>
          ))}
        </select>

        <button
          onClick={handleReport}
          className="bg-blue-600 text-white px-6 rounded-lg"
        >
          Generate
        </button>

      </div>

      {report && (
        <div className="bg-white shadow rounded-xl p-6 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            {report.projectName}
          </h2>

          <div className="space-y-3">

            <p>Labor Cost: PKR {report.laborCost}</p>

            <p>Material Cost: PKR {report.materialCost}</p>

            <p>Expense Cost: PKR {report.expenseCost}</p>

            <hr />

            <h3 className="text-xl font-bold">
              Grand Total: PKR {report.grandTotal}
            </h3>

          </div>

          <button
            onClick={() => window.print()}
            className="mt-6 bg-green-600 text-white px-5 py-2 rounded-lg"
          >
            Print Report
          </button>

        </div>
      )}
    </div>
  );
};

export default Reports;