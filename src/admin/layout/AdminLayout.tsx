import { useState } from "react";
import { Outlet } from "react-router-dom";
import { TopBar } from "../components/TopBar.tsx";
import { Sidebar } from "../components/Sidebar.tsx";

export const AdminLayout = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-canvas text-ink">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <TopBar onMenuToggle={() => setMobileNavOpen((prev) => !prev)} />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
