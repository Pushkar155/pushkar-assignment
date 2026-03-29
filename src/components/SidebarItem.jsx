const SidebarItem = ({ icon, label, active }) => {
  return (
    <div
      className={`relative flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer mb-1 transition-all
        ${
          active
            ? "bg-indigo-100 text-indigo-600 font-medium"
            : "text-gray-600 hover:bg-gray-100"
        }
      `}
    >
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 bg-indigo-600 rounded-r-md" />
      )}

      <div className="ml-1">{icon}</div>

      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

export default SidebarItem;
