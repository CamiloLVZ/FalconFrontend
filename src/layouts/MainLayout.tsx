import { Outlet } from "react-router-dom";
import { Navbar } from "../components/common/Navbar.tsx";
import { Footer } from "../components/common/Footer.tsx";

export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
