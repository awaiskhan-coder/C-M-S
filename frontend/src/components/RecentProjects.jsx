const RecentProjects = ({ projects = [] }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 mt-8">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Recent Projects
        </h2>

        <button className="text-blue-600 font-semibold hover:underline">
          View All
        </button>

      </div>

      <table className="w-full text-sm">

        <thead>

          <tr className="text-gray-500 border-b uppercase text-xs tracking-wider">

            <th className="text-left py-3">Project</th>

            <th className="text-left py-3">Client</th>

            <th className="text-left py-3">Status</th>

          </tr>

        </thead>

        <tbody>

          {projects.map((project) => (

            <tr
              key={project._id}
              className="border-b hover:bg-gray-50 transition"
            >

              <td className="py-4 font-semibold">
                {project.projectName}
              </td>

              <td>
                {project.clientName}
              </td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium
                  ${
                    project.status === "Running"
                      ? "bg-green-100 text-green-700"
                      : project.status === "Completed"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {project.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default RecentProjects;