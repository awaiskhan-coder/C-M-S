import RecentProjects from "../components/RecentProjects";
import Progress from "../components/Progress";
import ExpenseChart from "../components/dashboard/ExpenseChart";
import RecentActivity from "../components/RecentActivity";
import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import DashboardCard from "../components/DashboardCard";
import Navbar from "../components/dashboard/Navbar";
import {
  FaFolderOpen,
  FaUsers,
  FaMoneyBillWave,
  FaHammer,
} from "react-icons/fa";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalProjects: 0,
    totalLabor: 0,
    totalMaterialCost: 0,
    totalExpense: 0,
    recentProjects: [],
    projectProgress: [],
    activities: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await getDashboardData();
      console.log(data);
      setDashboard(data);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Total Projects",
      value: dashboard.totalProjects,
      subtitle: "All Projects",
      color: "bg-blue-500",
      icon: <FaFolderOpen />,
    },
    {
      title: "Total Labor",
      value: dashboard.totalLabor,
      subtitle: "Workers",
      color: "bg-green-500",
      icon: <FaUsers />,
    },
    {
      title: "Material Cost",
      value: `PKR ${dashboard.totalMaterialCost.toLocaleString()}`,
      subtitle: "Materials",
      color: "bg-orange-500",
      icon: <FaHammer />,
    },
    {
      title: "Expenses",
      value: `PKR ${dashboard.totalExpense.toLocaleString()}`,
      subtitle: "Expenses",
      color: "bg-purple-500",
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <Navbar  />
      <div className="flex flex-col lg:flex-row justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Welcome Back 👋</h1>

          <p className="text-gray-500 mt-2">
            Here's what's happening with your construction projects today.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4 mt-6 lg:mt-0">
          <p className="text-gray-500 text-sm">Today's Date</p>

          <h2 className="text-xl font-bold mt-1">
            {new Date().toLocaleDateString()}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        {cards.map((card) => (
          <DashboardCard
            key={card.title}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            color={card.color}
            icon={card.icon}
          />
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <RecentProjects projects={dashboard.recentProjects} />

        <Progress projectProgress={dashboard.projectProgress} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity activities={dashboard.activities} />

        <ExpenseChart
          materialCost={dashboard.totalMaterialCost}
          expenseCost={dashboard.totalExpense}
        />
      </div>
    </div>
  );
};

export default Dashboard;
