import {
  Bot,
  Database,
  Library,
  Layers,
  Cpu,
  List,
  Zap,
  Briefcase,
  Play,
  Shield,
  BookOpen,
  Key,
  Building,
  Plug,
} from "lucide-react";
import SidebarItem from "../SidebarItem";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r h-full p-4 text-sm">
      <div>
        <p className="text-gray-400 text-xs mb-2 font-semibold">MY PROJECTS</p>

        <SidebarItem icon={<Bot size={16} />} label="Agents" />
        <SidebarItem icon={<Cpu size={16} />} label="AI Models" />
        <SidebarItem icon={<Library size={16} />} label="Library" />
      </div>

      <div className="mt-6">
        <p className="text-gray-400 text-xs mb-2 font-semibold">ORCHESTRATOR</p>

        <SidebarItem icon={<Layers size={16} />} label="Published" />
        <SidebarItem icon={<Database size={16} />} label="Machines" />
        <SidebarItem icon={<List size={16} />} label="Queues" />
        <SidebarItem icon={<Zap size={16} />} label="Triggers" />
        <SidebarItem icon={<Briefcase size={16} />} label="Jobs" />
        <SidebarItem icon={<Play size={16} />} label="Executions" />
        <SidebarItem icon={<Shield size={16} />} label="Vault" />

        <SidebarItem
          icon={<BookOpen size={16} />}
          label="Knowledge Base"
          active
        />

        <SidebarItem icon={<Key size={16} />} label="Key Store" />
      </div>

      <div className="mt-6">
        <p className="text-gray-400 text-xs font-semibold mb-2">ADMIN</p>

        <SidebarItem icon={<Building size={16} />} label="Tenant" />
        <SidebarItem icon={<Plug size={16} />} label="Integrations" />
      </div>
    </div>
  );
};

export default Sidebar;
