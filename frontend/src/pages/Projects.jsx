import React from "react";
import SEO, { buildBreadcrumbLd } from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Portfolio from "../components/sections/Portfolio";

export default function ProjectsPage() {
    return (
        <main data-testid="projects-page">
            <SEO
                title="Реализованные проекты металлоконструкций"
                description="Портфолио объектов: промышленные комплексы, агрокомплексы, логистические центры, ангары. Объекты в Краснодарском крае, Крыму и по всей России."
                path="/projects"
                jsonLd={buildBreadcrumbLd([
                    { name: "Главная", path: "/" },
                    { name: "Проекты", path: "/projects" },
                ])}
            />
            <PageHeader
                overline="Проекты"
                title="Реализованные объекты"
                subtitle="Жилые комплексы, отельные и общественные здания. Наше участие в проектах: проектирование, расчёт металлоконструкций, строительство, ввод в эксплуатацию."
                image="https://customer-assets.emergentagent.com/job_industrial-metal-krd/artifacts/jhdfa9jy_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5.jpeg"
            />
            <Portfolio showHeader={false} showCta={false} />
        </main>
    );
}
