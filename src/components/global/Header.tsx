"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import logo from "@/assets/images/logo.png";
import Link from "next/link";
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
const Header: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);

    useEffect(() => {
        const hendleScroll = ()=> {
            if (window.scrollY > 20) {
                setIsScrolled(true)
            }
            else {
                setIsScrolled(false)
            }
        }
        window.addEventListener("scroll",hendleScroll)

        return ()=> {
            window.removeEventListener("scroll",hendleScroll)
        }

    }, [])
    
    return (
        <div className="w-full fixed top-4 z-50">
            <div className="max-w-[1600px] w-[95%] mx-auto py-3 lg:py-4 px-8 md:px-14 lg:px-20  bg-white  rounded-[20px]">
                <header className="flex max-w-7xl mx-auto justify-between items-center">
                    <Image src={logo} alt="logo image" role="navigation" />
                    <div className="hidden lg:block">
                        <nav className="flex gap-x-6 items-center">
                            <ul className="flex gap-x-5 font-inter font-semibold text-secondery opacity-50">
                                <li>
                                    <Link href="/about">About</Link>
                                </li>
                                <li>
                                    <Link href="/pricing">Pricing</Link>
                                </li>
                            </ul>
                            <button className="font-nunito font-extrabold text-xl py-4 px-6 bg-primery-btn rounded-xl text-white">
                                Contact us
                            </button>
                        </nav>
                    </div>
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="lg:hidden"
                    >
                        {menuOpen ? (
                            <IoMdClose
                                size={40}
                                className="text-secondery opacity-50"
                            />
                        ) : (
                            <IoMenu
                                size={40}
                                className="text-secondery opacity-50"
                            />
                        )}
                    </button>
                    {/* Dropdown */}

                    <div
                        className={`absolute top-full mt-4 right-[2.5%] p-10 bg-white rounded-2xl lg:hidden transition-all duration-500 origin-top-right
                        ${
                            menuOpen
                                ? " opacity-100 scale-100"
                                : "opacity-0 scale-95 pointer-events-none"
                        } `}
                    >
                        <nav className="space-y-6">
                            <ul className="space-y-5 font-inter font-semibold text-secondery opacity-50">
                                <li>
                                    <Link href="/about">About</Link>
                                </li>
                                <li>
                                    <Link href="/pricing">Pricing</Link>
                                </li>
                            </ul>
                            <button className="font-nunito font-extrabold text-xl py-4 px-6 bg-primery-btn rounded-xl text-white">
                                Contact us
                            </button>
                        </nav>
                    </div>
                </header>
            </div>
        </div>
    );
};

export default Header;
