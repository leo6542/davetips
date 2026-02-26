import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Components/Layout";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import Vip from "./pages/VipAccess";
import TipsToday from "./pages/TipsToday";
import UsersLogin from "./pages/UsersLogin";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import ArchiveFixed from "./pages/ArchiveFixed";
import About from "./pages/About";
import { useState, useEffect } from "react";
import { AuthContext } from "./auth";

const Protected = ({ children, isAuth }) =>
  isAuth ? children : <Navigate to="/users" />;

export default function App() {
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem('isAuth') === '1';
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('isAdmin') === '1';
  });

  const [username, setUsername] = useState(() => {
    return localStorage.getItem('username') || "";
  });

  useEffect(() => {
    localStorage.setItem('isAuth', isAuth ? '1' : '0');
  }, [isAuth]);

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin ? '1' : '0');
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('username', username);
  }, [username]);

  return (
    <AuthContext.Provider value={{isAuth,setIsAuth,isAdmin,setIsAdmin,username,setUsername}}>
    <BrowserRouter>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route
              path="vip"
              element={
                <Protected isAuth={isAuth}>
                  <Vip />
                </Protected>
              }
            />
            <Route path="tips" element={<TipsToday />} />
            <Route path="contact" element={<Contact />} />
            <Route path="users" element={<UsersLogin />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="archive-fixed" element={<ArchiveFixed />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
    </AuthContext.Provider>
  );
}