import Image, { StaticImageData } from "next/image";
import React from "react";

type HeroBtnProps = {
    logo: StaticImageData;
    title: string;
    subtitle: string;
};

const HeroBtn: React.FC<HeroBtnProps> = ({ logo, title, subtitle }) => {
    return (
        <button className="bg-white rounded-[10px] flex py-2 px-3">
            <Image src={logo} alt={title} />
            <div className="flex flex-col items-start">
                <p className="font-inter-tight leading-[140%] text-[10px] font-medium text-secondery">{subtitle}</p>
                <h6 className="font-inter-tight leading-[140%] text-sm font-extrabold">{title}</h6>
            </div>
        </button>
    );
};

export default HeroBtn;
