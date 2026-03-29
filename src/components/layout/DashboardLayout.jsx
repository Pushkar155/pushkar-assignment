import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      <Header setOpen={setOpen} />

      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:block w-64 border-r bg-white overflow-y-auto no-scrollbar">
          <Sidebar />
        </div>

        {open && (
          <div className="fixed inset-0 z-50 flex">
            {/* Overlay */}
            <div
              className="bg-black/40 w-full"
              onClick={() => setOpen(false)}
            />

            <div className="w-64 bg-white h-full shadow-lg">
              <Sidebar />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
