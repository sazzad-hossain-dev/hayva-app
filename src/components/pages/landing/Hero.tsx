import HeroBtn from "@/components/ui/buttons/heroBtn";
import React from "react";
import apple from "@/assets/icons/appleLogo.png";
import playstore from "@/assets/icons/playstoreLogo.png";
import Image from "next/image";
import hero from "@/assets/images/hero.png";
const Hero: React.FC = () => {
    return (
        <div className="bg-primery lg:min-h-screen h-full w-full">
            <div className="container pt-30 lg:pt-0  flex flex-col lg:flex-row lg:items-end 2xl:items-center lg:min-h-screen">
                <div className="w-full flex flex-col items-center lg:w-1/2 pb-30 2xl:pb-0 2xl:pt-30 lg:items-start">
                 <div>
                       <h1 className="font-nunito font-extrabold text-5xl sm:text-6xl xl:text-[80px] text-white leading-[110%]">
                        Decisions <br /> made easy, <br /> together!
                    </h1>
                    <p className="font-lato text-sm lg:text-lg text-white font-normal opacity-70 mt-4 mb-12 ">
                        Turn endless group debates into fun,<br className=" hidden lg:inline xl:hidden" /> quick choices.
                    </p>
                    {/* Buttons */}
                    <div className="flex gap-x-3">
                        <HeroBtn
                            logo={apple}
                            subtitle="Download on the"
                            title="App Store"
                        />
                        <HeroBtn
                            logo={playstore}
                            subtitle="Get it on"
                            title="Google Play"
                        />
                    </div>
                 </div>
                </div>
                <div className="lg:absolute bottom-0 right-0 2xl:right-20">
                    <Image
                        className="max-w-full h-auto lg:max-w-[80%] xl:max-w-[90%] 2xl:max-w-[100%] ml-auto"
                        src={hero}
                        alt="hero image"
                        role="presentation"
                    />
                </div>
            </div>
        </div>
    );
};

export default Hero;
