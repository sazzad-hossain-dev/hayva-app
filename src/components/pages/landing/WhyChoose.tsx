import React from "react";
import top from "@/assets/shapes/top.png";
import bottom from "@/assets/shapes/bottom.png";
import Image from "next/image";
import icon from "@/assets/shapes/icon1.png";
import icon1 from "@/assets/shapes/icon2.png";
import WhyChooseCard from "@/components/ui/item/WhyChooseCard";
import smile from "@/assets/icons/smile.svg"
import brain from "@/assets/icons/brain.svg"
import contact from "@/assets/icons/contact.svg"
const WhyChooseCardData = [
    {
        icon: smile,
        title: "Quick & fun",
        description: "Make decisions in minutes, not hours."
    },
    {
        icon: contact,
        title: "Group-friendly",
        description: "Everyone gets a say. No hard feelings."
    },
    {
        icon: brain,
        title: "Smart suggestions",
        description: "Tailored to mood and context."
    },
]
const WhyChoose: React.FC = () => {
    return (
        <div className="w-full">
            <div>
                <Image src={top} alt="" className="w-full h-auto" />
            </div>
            <div className="bg-primery w-full pt-60 pb-30 sm:py-50 xl:py-10 relative">
                {/* top icons */}
                <div className="absolute right-10 -top-0 sm:-top-10 xl:-top-30">
                    <Image src={icon} alt="" />
                </div>
                {/* bottom icons */}
                <div className="absolute bottom-0 xl:top-full right-10">
                    <Image src={icon1} alt="" />
                </div>
                <h2 className="font-nunito font-extrabold text-white text-4xl lg:text-6xl leading-[110%] tracking-[-2%] text-center">
                    Why choose Hayya?
                </h2>
                {/* Cards */}
                <div className="container w-fit py-15 bg-primery flex flex-wrap justify-center gap-6">
                    {
                        WhyChooseCardData.map(({icon,description,title})=>(
                            <WhyChooseCard key={title} icon={icon} description={description} title={title} />
                        ))
                    }
                </div>
            </div>
            <div>
                <Image src={bottom} alt="" className="w-full h-auto absolute -z-10" />
            </div>
        </div>
    );
};

export default WhyChoose;
