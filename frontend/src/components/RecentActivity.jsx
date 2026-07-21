const RecentActivity = ({ activities = [] }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <p className="text-gray-500">No recent activity.</p>
      ) : (
        activities.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 mb-6 border-l-4 border-blue-500 pl-4"
          >
            <div>
              <h3 className="font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm">
                Project: {item.project}
              </p>

              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full mt-2 inline-block">
                {item.type}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default RecentActivity;