import { useState } from "react";
import FeaturedBlogs from "../components/FeaturedBlogs";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import CreateBlogModal from "../components/CreateBlogModal";

// Main App Component
export default function Home() {
    const [currentScreen, setCurrentScreen] = useState('home');
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <>
            <HeroSection />
            <FeaturedBlogs />
        </>
    );
}
