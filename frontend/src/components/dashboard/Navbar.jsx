import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-gray-100 px-6 py-4 mb-8">
      <div className="flex justify-between items-center">
        {/* Search */}

        <div className="flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-xl w-[350px]">
          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search projects..."
            className="bg-transparent outline-none w-full"
          />
        </div>

        {/* Right */}

        <div className="flex items-center gap-6">
          <FaBell className="text-2xl text-gray-500 cursor-pointer" />

          <div className="flex items-center gap-3">
            <FaUserCircle className="text-4xl text-blue-600" />

            <div>
              <h3 className="font-semibold">Admin</h3>

              <p className="text-sm text-gray-500">Project Manager</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
