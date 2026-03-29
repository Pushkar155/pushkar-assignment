import KnowledgeCard from "./KnowledgeCard";
const data = [
  {
    id: 1,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
  {
    id: 2,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
  {
    id: 3,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
  {
    id: 4,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
  {
    id: 5,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
  {
    id: 6,
    name: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    date: "14/07/2025",
  },
];

const KnowledgeGrid = ({ open, setOpen, selectedItem, setSelectedItem }) => {
  if (!data.length) {
    return <div className="text-center text-gray-400">No Data</div>;
  }

  return (
    <div
      className="grid 
  grid-cols-1 
  sm:grid-cols-2 
  lg:grid-cols-3 
  xl:grid-cols-3
  gap-4 border p-2 rounded-md"
    >
      {data.map((item, index) => (
        <KnowledgeCard
          open={open}
          setOpen={setOpen}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          key={index}
          item={item}
        />
      ))}
    </div>
  );
};

export default KnowledgeGrid;
