import { Trash } from "lucide-react";

const CommonDeleteModal = ({ deleteModal, setDeleteModal, selectedItem }) => {
  if (!deleteModal) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
      onClick={() => setDeleteModal(false)}
    >
      {/* Modal Box */}
      <div
        className="bg-white w-[380px] rounded-lg shadow-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="flex justify-center">
          <div className="bg-red-100 p-3 rounded-full">
            <Trash size={28} className="text-red-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-center text-lg font-semibold mt-4">
          Delete Knowledge Base
        </h2>

        {/* Message */}
        <p className="text-center text-sm text-gray-500 mt-2">
          Are you sure you want to delete{" "}
          <span className="font-medium text-gray-700">
            {selectedItem?.name || "this item"}
          </span>
          ? This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => setDeleteModal(false)}
            className="px-4 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              console.log("Delete:", selectedItem);
              setDeleteModal(false);
            }}
            className="px-4 py-2 text-sm rounded-md bg-red-600 text-white hover:bg-red-500 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommonDeleteModal;
