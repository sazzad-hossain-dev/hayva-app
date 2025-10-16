import Image, { StaticImageData } from "next/image";
import React from "react";

type whatYouDecideCardProps = {
    icon: StaticImageData;
    title: string;
    description: string;
    isComing: boolean;
};

const WhatYouDecideCard: React.FC<whatYouDecideCardProps> = ({
    description,
    icon,
    isComing,
    title,
}) => {
    return (
        <div className="pt-10 px-5 text-center relative h-full min-h-[307px] w-full max-w-[364px] flex flex-col justify-center shadow-md rounded-[20px] items-center">
            <div>
                <Image src={icon} alt={`${title} icon`} />
            </div>
            <h4 className="font-nunito pt-8 pb-2.5 font-extrabold text-2xl lg:text-[32px] text-secondery leading-[110%] tracking-[-2%]">
                {title}
            </h4>
            <p className="font-lato font-normal text-secondery text-sm lg:text-lg leading-[110%] tracking-[-2%]">
                {description}
            </p>
            {isComing && (
                <div className="absolute inset-0 bg-white opacity-85 flex justify-center items-center ">
                    <button className="opacity-100 z-10 rounded-[38px] bg-primery-btn text-white px-4.5 py-2.5 font-nunito font-extrabold text-xs lg:text-base">Coming Soon</button>
                </div>
            )}
        </div>
    );
};

export default WhatYouDecideCard;
