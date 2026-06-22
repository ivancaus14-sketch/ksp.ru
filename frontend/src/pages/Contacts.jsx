import React from "react";
import PageHeader from "../components/PageHeader";
import ContactSection from "../components/sections/ContactSection";

export default function ContactsPage() {
    return (
        <main data-testid="contacts-page">
            <PageHeader
                overline="Контакты"
                title="Поговорим о вашем проекте"
                subtitle="Свяжитесь с нами удобным способом — позвоните, напишите в WhatsApp или оставьте заявку."
                image="https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmR1c3RyaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzgyMTM0Mjc0fDA&ixlib=rb-4.1.0&q=85"
            />
            <ContactSection />
        </main>
    );
}
