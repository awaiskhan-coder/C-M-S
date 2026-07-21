const Progress = ({ projectProgress = [] }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">Project Progress</h2>

      {projectProgress.map((project) => (
        <div key={project.name} className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="font-medium">{project.name}</span>

            <span className="text-gray-500">{project.progress}%</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${
                project.progress === 100
                  ? "bg-green-500"
                  : project.progress >= 70
                    ? "bg-blue-500"
                    : "bg-yellow-500"
              }`}
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Progress;
