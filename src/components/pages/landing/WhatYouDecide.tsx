import React from "react";
import youtube from "@/assets/icons/youtube.png";
import movie from "@/assets/icons/movie.png";
import pancake from "@/assets/icons/pancake.png";
import pizza from "@/assets/icons/pizza.png";
import plane from "@/assets/icons/plane.png";
import WhatYouDecideCard from "@/components/ui/item/WhatYouDecideCard";

const whatYouDecideCardData = [
    {
        icon: pizza,
        title: "Restaurants & Cafés",
        description: "Find the perfect spot for dinner with friends.",
        isComing: false,
    },
    {
        icon:plane,
        title: "Places",
        description: "Decide where to hang out or explore next.",
        isComing: false,
    },
    {
        icon:movie,
        title: "Movies",
        description: "Agree on what to watch—without the endless scrolling.",
        isComing: false,
    },
    {
        icon:pizza,
        title: "Recipes",
        description: "Pick tonight’s meal together.",
        isComing: true,
    },
    {
        icon:youtube,
        title: "Yotube",
        description: "Quickly choose a video to watch as a group.",
        isComing: true,
    },
   
];

const WhatYouDecide: React.FC = () => {
    return (
        <div className="container pt-120 h-full">
            <div className="max-w-[708px] mx-auto">
                <h2 className="font-nunito text-center text-4xl lg:text-6xl text-secondery font-extrabold leading-[110%]">
                    What Can You Decide With Hayya?
                </h2>
                <p className="leading-[110%] font-lato font-normal text-sm lg:text-lg text-secondery pt-3">
                    Hayya works wherever groups need quick decisions—more use
                    cases are on the way!
                </p>
            </div>
            <div className="w-full h-full flex flex-wrap pt-15 justify-center items-center gap-6">
                {whatYouDecideCardData.map(
                    ({ description, icon, isComing, title }, idx) => (
                        <WhatYouDecideCard
                            key={idx}
                            description={description}
                            icon={icon}
                            isComing={isComing}
                            title={title}
                        />
                    )
                )}
            </div>
        </div>
    );
};

export default WhatYouDecide;
