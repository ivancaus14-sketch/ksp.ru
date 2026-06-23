import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation, Outlet } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import ServicesPage from "@/pages/Services";
import ProjectsPage from "@/pages/Projects";
import AboutPage from "@/pages/About";
import ContactsPage from "@/pages/Contacts";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import ProjectCase from "@/pages/ProjectCase";

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);
    return null;
}

function PublicLayout() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
            <WhatsAppButton />
        </>
    );
}

function App() {
    return (
        <div className="App">
            <HelmetProvider>
                <BrowserRouter>
                    <ScrollToTop />
                    <Toaster position="top-right" theme="light" richColors closeButton />
                    <Routes>
                        <Route element={<PublicLayout />}>
                            <Route path="/" element={<Home />} />
                            <Route path="/services" element={<ServicesPage />} />
                            <Route path="/projects" element={<ProjectsPage />} />
                            <Route path="/projects/:slug" element={<ProjectCase />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/contacts" element={<ContactsPage />} />
                        </Route>
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Routes>
                </BrowserRouter>
            </HelmetProvider>
        </div>
    );
}

export default App;
