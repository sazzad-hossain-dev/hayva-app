import React from "react";

type StepInfoProps = {
    number: string;
    title: string;
    description: string;
};

const StepInfo: React.FC<StepInfoProps> = ({ number, title, description }) => {
    return (
        <div className="max-w-[232px]">
            <span className="text-[80px] lg:text-[138px] leading-[110%] text-white font-nunito font-extrabold text-outline-primery tracking-[-2%]">
                {number}
            </span>
            <h4 className="text-primery font-nunito text-2xl lg:text-[32px] font-extrabold leading-[110%] tracking-[-2%] ">{title}</h4>
            <p className="font-lato font-normal text-sm lg:text-lg text-secondery leading-[110%] mt-2.5">{description}</p>
        </div>
    );
};

export default StepInfo;
