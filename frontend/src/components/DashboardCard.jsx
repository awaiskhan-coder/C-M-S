import React from "react";

const DashboardCard = ({ title, value, icon, color, subtitle }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm mt-3">{title}</p>

          <h2 className="text-4xl font-extrabold mt-2 text-gray-900">{value}</h2>

          <p className="text-green-500 text-sm mt-3">{subtitle}</p>
        </div>

        <div
          className={`w-18 h-18 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
