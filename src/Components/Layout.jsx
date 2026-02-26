import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <>
      <Sidebar />
      <div style={{ padding: 0 }}>
        <Outlet />
      </div>
    </>
  );
}