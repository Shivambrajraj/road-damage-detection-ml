import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* The Navbar stays at the top of every page */}
      <Navbar />
      
      {/* The Outlet is where React Router injects the current page */}
      <main className="grow">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;