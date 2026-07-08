import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen" style={{ background: "var(--color-void)" }}>
      <Sidebar />
      <div className="flex-1 min-w-0">
        <MobileNav />
        <main className="px-4 py-6 lg:px-8 lg:py-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
