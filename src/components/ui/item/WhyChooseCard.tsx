import Image, { StaticImageData } from "next/image";
import React from "react";

type WhyChooseCardProps = {
    icon: StaticImageData;
    title: string;
    description: string;
};

const WhyChooseCard: React.FC<WhyChooseCardProps> = ({
    icon,
    title,
    description,
}) => {
    return (
        <div className="bg-white flex flex-col items-center max-w-[364px] w-full pt-10 pb-20 rounded-[20px]">
            <div className=" p-4 lg:p-8 rounded-full bg-mustrad ">
                <Image src={icon} alt="" />
            </div>
            <h4 className="pt-8 pb-2.5 font-nunito font-extrabold text-2xl lg:text-[32px] text-secondery leading-[110%]">{title}</h4>
            <p className="font-lato text-sm lg:text-lg leading-[110%] font-normal text-secondery">{description}</p>
        </div>
    );
};

export default WhyChooseCard;
