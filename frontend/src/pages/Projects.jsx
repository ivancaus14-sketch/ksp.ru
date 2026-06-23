import React from "react";
import SEO, { buildBreadcrumbLd } from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Portfolio from "../components/sections/Portfolio";

export default function ProjectsPage() {
    return (
        <main data-testid="projects-page">
            <SEO
                title="Реализованные проекты металлоконструкций"
                description="Портфолио объектов: промышленные комплексы, агрокомплексы, логистические центры, ангары. 540+ построенных объектов в Краснодарском крае и по России."
                path="/projects"
                jsonLd={buildBreadcrumbLd([
                    { name: "Главная", path: "/" },
                    { name: "Проекты", path: "/projects" },
                ])}
            />
            <PageHeader
                overline="Проекты"
                title="Реализованные объекты"
                subtitle="540+ объектов в Краснодарском крае и по всей России: от агрокомплексов до многотысячных промышленных производств."
                image="https://images.unsplash.com/photo-1601074231509-dce351c05199?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85"
            />
            <Portfolio showHeader={false} showCta={false} />
        </main>
    );
}
