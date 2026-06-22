import React from "react";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Advantages from "../components/sections/Advantages";
import Portfolio from "../components/sections/Portfolio";
import Calculator from "../components/sections/Calculator";
import Testimonials from "../components/sections/Testimonials";
import LeadMagnet from "../components/sections/LeadMagnet";
import ContactSection from "../components/sections/ContactSection";

export default function Home() {
    return (
        <main data-testid="home-page">
            <Hero />
            <Services />
            <Advantages />
            <Portfolio limit={6} />
            <Calculator />
            <Testimonials />
            <LeadMagnet />
            <ContactSection />
        </main>
    );
}
