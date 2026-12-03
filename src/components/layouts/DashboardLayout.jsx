import { useState } from "react";
import Sidebar from "../../features/Sidebar/Sidebar";
import Topbar from "../../features/Topbar/Topbar";
import { Outlet } from "react-router";
import BackgroundOverlay from "../common/BackgroundOverlay";

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <main className="flex h-dvh overflow-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <div className="shrink-0 px-4 md:px-6">
          <Topbar onMenuClick={() => setIsSidebarOpen(true)} />
        </div>

        <div id="content" className="relative flex min-h-0 flex-1 flex-col">
          <div className="dashboard-scroll relative z-10 min-h-0 flex-1 overflow-y-scroll px-4 py-4 md:py-6 md:pl-6 md:pr-2">
            <div className="dashboard-scroll-content container mx-auto">
              <Outlet />
            </div>
          </div>

          <BackgroundOverlay />
        </div>
      </section>
    </main>
  );
}

export default DashboardLayout;
