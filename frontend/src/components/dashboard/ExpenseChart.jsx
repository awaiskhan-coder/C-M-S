import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#3B82F6", "#F97316"];

const ExpenseChart = ({ materialCost, expenseCost }) => {
  const data = [
    {
      name: "Materials",
      value: materialCost,
    },
    {
      name: "Expenses",
      value: expenseCost,
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6 h-[380px]">
      <h2 className="text-2xl font-bold mb-6">
        Expense Overview
      </h2>

      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={110}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;