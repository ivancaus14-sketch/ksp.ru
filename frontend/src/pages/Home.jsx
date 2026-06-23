import React from "react";
import SEO, { buildOrganizationLd, buildLocalBusinessLd } from "../components/SEO";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Advantages from "../components/sections/Advantages";
import Portfolio from "../components/sections/Portfolio";
import Calculator from "../components/sections/Calculator";
import Testimonials from "../components/sections/Testimonials";
import LeadMagnet from "../components/sections/LeadMagnet";
import ContactSection from "../components/sections/ContactSection";

export default function Home() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [buildOrganizationLd(), ...buildLocalBusinessLd()],
    };
    return (
        <main data-testid="home-page">
            <SEO
                title="Металлоконструкции полного цикла в Краснодаре"
                description="Производство, проектирование и монтаж металлоконструкций любой сложности в Краснодаре и по всей России. 15 лет опыта, 540+ объектов, гарантия 5 лет."
                path="/"
                jsonLd={jsonLd}
            />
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
