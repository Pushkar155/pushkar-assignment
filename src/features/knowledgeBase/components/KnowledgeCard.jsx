import { Popover } from "antd";
import { MoreVertical } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import CommonDeleteModal from "../../../components/common/CommonDeleteModal";

const KnowledgeCard = ({ item, setOpen, setSelectedItem }) => {
  const [openPopover, setOpenPopover] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const content = (
    <div className="flex flex-col text-sm">
      <button
        onClick={() => {
          setSelectedItem(item);
          setOpen(true);
          setOpenPopover(false);
        }}
        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-md"
      >
        <Pencil size={14} /> Edit
      </button>

      <button
        onClick={() => {
          console.log("Delete:", item);
          setDeleteModal(true);
          setOpenPopover(false);
        }}
        className="flex items-center gap-2 px-3 py-2 hover:bg-red-50 text-red-500 rounded-md"
      >
        <Trash2 size={14} /> Delete
      </button>
    </div>
  );

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-[2px] transition-all duration-200">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>

          <Popover
            content={content}
            open={openPopover}
            onOpenChange={(visible) => setOpenPopover(visible)}
            trigger="click"
            placement="bottomRight"
          >
            <button className="p-1 rounded-md hover:bg-gray-100 transition">
              <MoreVertical size={16} className="text-gray-500" />
            </button>
          </Popover>
        </div>

        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {item.description}
        </p>

        <div className="border-t border-gray-100 my-4"></div>

        <p className="text-xs text-gray-400">
          Created On:{" "}
          <span className="font-medium text-gray-500">{item.date}</span>
        </p>
      </div>
      <CommonDeleteModal
        deleteModal={deleteModal}
        setDeleteModal={setDeleteModal}
      />
    </>
  );
};

export default KnowledgeCard;
