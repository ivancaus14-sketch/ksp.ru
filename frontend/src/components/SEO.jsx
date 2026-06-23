import React from "react";
import { Helmet } from "react-helmet-async";
import { COMPANY } from "../data/site";

const SITE_URL = (process.env.REACT_APP_SITE_URL || "https://krasnodarstal-proekt.ru").replace(/\/$/, "");
const DEFAULT_OG = "https://images.pexels.com/photos/30790481/pexels-photo-30790481.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=630&w=1200";

export default function SEO({
    title,
    description,
    path = "/",
    image = DEFAULT_OG,
    type = "website",
    keywords,
    jsonLd,
}) {
    const fullTitle = title
        ? `${title} · ${COMPANY.name}`
        : `${COMPANY.name} — Металлоконструкции полного цикла в Краснодарском крае и Крыму`;
    const fullDescription = description ||
        "Производство, проектирование и монтаж металлоконструкций с 1997 года. Цех в Анапе, завод в Краснодаре. Работаем по Краснодарскому краю, Крыму и всей России. Гарантия 5 лет.";
    const url = `${SITE_URL}${path}`;
    const fullKeywords = keywords || "металлоконструкции краснодар, изготовление металлоконструкций, проектирование металлоконструкций, монтаж металлоконструкций, металлопрокат краснодар, ангары, фермы, балки, нестандартные металлоконструкции";

    return (
        <Helmet>
            <html lang="ru" />
            <title>{fullTitle}</title>
            <meta name="description" content={fullDescription} />
            <meta name="keywords" content={fullKeywords} />
            <link rel="canonical" href={url} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:locale" content="ru_RU" />
            <meta property="og:site_name" content={COMPANY.name} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={fullDescription} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={fullDescription} />
            <meta name="twitter:image" content={image} />

            {/* Robots */}
            <meta name="robots" content="index, follow, max-image-preview:large" />

            {/* Optional JSON-LD */}
            {jsonLd && (
                <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            )}
        </Helmet>
    );
}

/* ---------- JSON-LD builders ---------- */

export function buildOrganizationLd() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: COMPANY.name,
        legalName: 'ООО "КраснодарСталь Проект"',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description: "Производство, проектирование и монтаж металлоконструкций полного цикла. С 1997 года работаем по Краснодарскому краю, Крыму и всей России.",
        foundingDate: "1997",
        telephone: COMPANY.phone,
        email: COMPANY.email,
        areaServed: { "@type": "Country", name: "Россия" },
        sameAs: [],
        contactPoint: [
            {
                "@type": "ContactPoint",
                telephone: COMPANY.phone,
                contactType: "sales",
                areaServed: "RU",
                availableLanguage: ["Russian"],
            },
        ],
    };
}

export function buildLocalBusinessLd() {
    return COMPANY.addresses.map((a, idx) => ({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#office-${idx + 1}`,
        name: `${COMPANY.name} — ${a.city}`,
        url: SITE_URL,
        telephone: COMPANY.phone,
        email: COMPANY.email,
        address: {
            "@type": "PostalAddress",
            addressLocality: a.city,
            streetAddress: a.line,
            addressCountry: "RU",
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "19:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "09:00",
                closes: "15:00",
            },
        ],
        priceRange: "$$$",
        image: "https://images.pexels.com/photos/30790481/pexels-photo-30790481.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=630&w=1200",
    }));
}

export function buildBreadcrumbLd(items) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            item: `${SITE_URL}${it.path}`,
        })),
    };
}

export function buildServiceLd(service) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.full,
        provider: { "@type": "Organization", name: COMPANY.name, url: SITE_URL },
        areaServed: { "@type": "Country", name: "Россия" },
    };
}
