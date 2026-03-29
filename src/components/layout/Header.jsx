import { Bell, ChevronDown, Search, Menu } from "lucide-react";
import logo from "../../assets/logo.png";
import { useState } from "react";
import { Select } from "antd";

const { Option } = Select;

const Header = ({ setOpen }) => {
  const [option, setOption] = useState("Workspace 1");

  return (
    <div className="header-gradient h-14 text-white flex items-center justify-between px-4 md:px-6 rounded-xl m-2">
      <div className="flex items-center gap-3 md:gap-4">
        <Menu
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(true)}
        />

        <div className="flex gap-2 items-center">
          <img src={logo} alt="logo" className="h-8 w-8 md:h-9 md:w-9" />
          <span className="text-sm md:text-lg font-semibold">Workspace</span>
        </div>

        <div className="relative hidden sm:block">
          {" "}
          <Select
            value={option}
            onChange={setOption}
            suffixIcon={<ChevronDown size={16} />}
            className=" bg-indigo-700 text-white rounded-2xl border-0 text-xs font-medium mt-1"
          >
            {" "}
            <Option value="Workspace 1">Workspace 1</Option>{" "}
            <Option value="Workspace 2">Workspace 2</Option>{" "}
            <Option value="Workspace 3">Workspace 3</Option>{" "}
          </Select>
          <span className="pointer-events-none absolute right-2 top-2 text-white text-xs">
            {" "}
            <ChevronDown size={18} />
          </span>
        </div>
      </div>

      <div
        className="hidden md:flex items-center px-3 py-2 rounded-xl w-[300px] lg:w-[400px]
        bg-white/10 backdrop-blur-md"
      >
        <Search className="mr-2 text-indigo-200" size={18} />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none text-sm w-full text-white placeholder-indigo-200"
        />

        <span className="text-xs text-indigo-100 ml-2">⌘K</span>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <Bell size={18} className="cursor-pointer" />

        <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-semibold">
          GK
        </div>
      </div>
    </div>
  );
};

export default Header;
