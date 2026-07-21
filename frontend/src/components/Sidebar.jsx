import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaProjectDiagram,
  FaUsers,
  FaBoxes,
  FaMoneyBill,
  FaChartBar,
} from "react-icons/fa";

const Sidebar = () => {
  const menus = [
    {
      name: "Dashboard",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: <FaProjectDiagram />,
    },
    {
      name: "Labor",
      path: "/labor",
      icon: <FaUsers />,
    },
    {
      name: "Materials",
      path: "/materials",
      icon: <FaBoxes />,
    },
    {
      name: "Expenses",
      path: "/expenses",
      icon: <FaMoneyBill />,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaChartBar />,
    },
  ];

  return (
    <aside className="bg-slate-900 text-white min-h-screen w-64">
      <div className="text-2xl font-bold p-6 border-b border-slate-700">
        C_M_S
      </div>

      <nav className="mt-4">
        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`
            }
          >
            {menu.icon}
            {menu.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
