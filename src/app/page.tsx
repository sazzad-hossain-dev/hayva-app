import Header from "@/components/global/Header";
import Hero from "@/components/pages/landing/Hero";
import HowItWorks from "@/components/pages/landing/HowItWorks";
import WhatYouDecide from "@/components/pages/landing/WhatYouDecide";
import WhyChoose from "@/components/pages/landing/WhyChoose";

export default function Home() {
    return (
        <>
            <Header />
            <Hero />
            <HowItWorks />
            <WhyChoose />
            <WhatYouDecide />
        </>
    );
}
