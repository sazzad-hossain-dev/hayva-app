import StepInfo from "@/components/ui/item/StepInfo";
import Image from "next/image";
import React from "react";
import step1 from "@/assets/images/steps/step1.png";
import step2 from "@/assets/images/steps/step2.png";
import step3 from "@/assets/images/steps/step3.png";
import step4 from "@/assets/images/steps/step4.png";

const stepData = [
    {
        number: "01",
        title: "Create a room",
        description: "Create a room and prompt the IA",
        image: step1,
    },
    {
        number: "02",
        title: "Invite Friends",
        description: "Share your room ID or share the link to your group.",
        image: step2,
    },
    {
        number: "03",
        title: "Swipe suggestions",
        description: "Movies, food, and activities.",
        image: step3,
    },
    {
        number: "04",
        title: "It’s a Match",
        description: "Agree fast. Do more.",
        image: step4,
    },
];

const HowItWorks: React.FC = () => {
    return (
        <div className="bg-white w-full">
            <div className="container">
                <h2 className="font-nunito font-extrabold text-4xl lg:text-6xl text-secondery text-center py-17.5">
                    How it works
                </h2>
                {stepData.map(({ description, image, number, title }, idx) => (
                    <div
                        key={idx}
                        className={`flex gap-y-5 mb-5 lg:mb-0 lg:gap-x-37.5 flex-col lg:gap-y-30 w-fit mx-auto justify-center items-center ${
                            idx % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                        }`}
                    >
                        <StepInfo
                            number={number}
                            title={title}
                            description={description}
                        />
                        <Image
                            src={image}
                            alt={`step image`}
                            role="presentation"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HowItWorks;
