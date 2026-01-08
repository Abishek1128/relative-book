import { AiFillMessage } from "react-icons/ai";
import { IoIosCall } from "react-icons/io";
import { IoSettings } from "react-icons/io5";

import { TiGroup } from "react-icons/ti";
import { FaUserAlt } from "react-icons/fa";
import Sidebar, { SidebarItem } from "./Sidebar";

export default function AppSidebar({ mobileOpen, setMobileOpen }) {
  return (
    <main className="">

        {/* <SidebarItem icon={<AiFillMessage size={20} />} text="Chats" />
        <SidebarItem icon={<IoIosCall size={20} />} text="Calls" active />
        <SidebarItem icon={<TiGroup size={20} />} text="Relatives" />
        <SidebarItem icon={<IoSettings size={20} />} text="Settings" />
        <SidebarItem icon={<FaUserAlt size={20} />} text="Profile" /> */}

        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}>
          <SidebarItem
            icon={<AiFillMessage size={20} />}
            text="Chats"
            to="/chats"
          />

          <SidebarItem
            icon={<IoIosCall size={20} />}
            text="Calls"
            to="/calls"
          />

          <SidebarItem
            icon={<TiGroup size={20} />}
            text="Relatives"
            to="/relatives"
          />

          <SidebarItem
            icon={<IoSettings size={20} />}
            text="Settings"
            to="/settings"
          />

          <SidebarItem
            icon={<FaUserAlt size={20} />}
            text="Profile"
            to="/profile"
          />
        </Sidebar>

    </main>
  );
}
