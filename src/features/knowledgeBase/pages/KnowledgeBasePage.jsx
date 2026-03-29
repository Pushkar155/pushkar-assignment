import { useState } from "react";
import KnowledgeGrid from "../components/KnowledgeGrid";
import CreateKnowledgeModal from "../components/modal/CreateKnowledgeModal";
import { Plus, Search, ChevronLeft, ChevronRight } from "lucide-react";

const KnowledgeBasePage = () => {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // 🔥 Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const totalRows = 6; // dummy
  const totalPages = 1;

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <h1 className="text-lg md:text-xl font-semibold">Knowledge Base</h1>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="flex items-center px-3 py-2 w-full sm:w-[240px] border rounded-md bg-white">
            <Search size={16} className="mr-2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
            />
          </div>

          <button
            onClick={() => {
              setOpen(true);
              setSelectedItem(null);
            }}
            className="bg-primary hover:bg-indigo-500 text-white px-4 py-2 text-sm rounded-md flex gap-1 items-center justify-center transition"
          >
            <Plus size={16} /> Create New
          </button>
        </div>
      </div>

      <div className="flex-1">
        <KnowledgeGrid
          open={open}
          setOpen={setOpen}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
        />
      </div>

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mt-6 border-t pt-4 text-sm text-gray-500">
        <div className="text-center md:text-left">
          <span className="font-medium text-gray-600">{totalRows} rows</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">Rows per page</span>

            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="border rounded-md px-2 py-1 text-sm bg-white"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <span className="text-gray-600 text-xs sm:text-sm">
            {page} / {totalPages}
          </span>

          <div className="flex items-center gap-1">
            <button
              className="p-1 border rounded-md disabled:opacity-40"
              disabled={page === 1}
              onClick={() => setPage(1)}
            >
              ⏮
            </button>

            <button
              className="p-1 border rounded-md disabled:opacity-40"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              className="p-1 border rounded-md disabled:opacity-40"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              <ChevronRight size={16} />
            </button>

            <button
              className="p-1 border rounded-md disabled:opacity-40"
              disabled={page === totalPages}
              onClick={() => setPage(totalPages)}
            >
              ⏭
            </button>
          </div>
        </div>
      </div>

      <CreateKnowledgeModal
        open={open}
        setOpen={(val) => {
          setOpen(val);
          if (!val) setSelectedItem(null);
        }}
        selectedItem={selectedItem}
      />
    </div>
  );
};

export default KnowledgeBasePage;
