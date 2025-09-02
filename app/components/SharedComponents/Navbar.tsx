import React from "react";
import useNavbarStore from "@/app/store/NavbarStore";
import {motion} from "framer-motion";
import {PRIMARY_BACKGROUND} from "@/app/constants/Colors";

export function Navbar(): React.JSX.Element {
    const {isNavbarOpen} = useNavbarStore();


    return (
        <React.Fragment>
            <motion.h1
                aria-label={"UDB.IO"}
                className={`font-extrabold text-white flex absolute  top-0 left-[7rem] !pt-[1.5rem] text-[2.25rem] z-[11] overflow-hidden`}>
                {
                    "UDB.IO".split("").map((item: string, index: number): React.JSX.Element => {
                        return (
                            <motion.span
                                animate={{
                                    y: 0
                                }}
                                initial={{
                                    y: -100
                                }}
                                transition={{
                                    duration: 0.7,
                                    delay: 0.02 * index,
                                    ease: [0.65, 0, 0.35, 1]
                                }}
                                className={"block"}
                                key={index}>
                                {item}
                            </motion.span>
                        )
                    })
                }
            </motion.h1>
            <HamburgerIcon styles={`absolute ${isNavbarOpen ? "top-[2.5rem]" : "top-[2.25rem]"} right-[7rem] z-[11]`}/>
        </React.Fragment>
    )
}

export function HamburgerIcon({styles}: { styles: string }): React.JSX.Element {

    const {isNavbarOpen, toggleNavbarOpen} = useNavbarStore();
    return (
        <motion.div
            animate={{
                y: 0,
                scale: isNavbarOpen ? 0.75 : 1
            }}
            initial={{
                y: -200
            }}

            transition={{
                y: {
                    duration: 0.7,
                    delay: 0.5,
                    ease: [0.85, 0, 0.15, 1]
                },
                scale: {
                    duration: 1,
                    delay: 0.6,
                    ease: [0.85, 0, 0.15, 1]
                }
            }}
            onClick={toggleNavbarOpen}
            className={`w-[45px] h-[20px] cursor-pointer flex flex-col justify-between items-center ${styles}`}>
            <motion.div animate={{scaleX: isNavbarOpen ? 0 : 1}} className={"w-full h-[1.5px] bg-white"}/>
            <motion.div
                animate={{
                    rotate: isNavbarOpen ? 45 : 0,
                    width: isNavbarOpen ? "75%" : "100%"
                }}
                transition={{
                    delay: 0.15,
                    duration: 0.75,
                    ease: [0.85, 0, 0.15, 1]
                }}
                className={"h-[1.5px] bg-white origin-center"}/>
            <motion.div
                animate={{
                    rotate: isNavbarOpen ? -45 : 0,
                    y: isNavbarOpen ? -6 : 0,
                    width: isNavbarOpen ? "75%" : "100%"
                }}
                transition={{
                    delay: 0.15,
                    duration: 0.75,
                    ease: [0.85, 0, 0.15, 1]
                }}
                className={"w-full h-[1.5px] bg-white origin-center"}/>
            <motion.div animate={{scaleX: isNavbarOpen ? 0 : 1}} className={"w-full h-[1.5px] bg-white"}/>
        </motion.div>
    )
}

export function NavbarMenu(): React.JSX.Element {
    const {isNavbarOpen} = useNavbarStore();
    return (
        <React.Fragment>
            <motion.section
                animate={{
                    opacity: 1
                }}
                initial={{
                    opacity: 0
                }}
                transition={{
                    duration: 1,
                    delay: 1.2
                }}
                className={"w-screen fixed z-[10] h-screen flex items-center justify-center pointer-events-none"}>
                {
                    Array.from({length: 4}, (_: unknown, index: number): number => index + 1)
                        .map((item: number, index: number): React.JSX.Element => {
                            return (
                                <motion.div
                                    animate={{
                                        y: isNavbarOpen ? "0" : "-110vh",
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        delay: 0.05 * (index + 1) + 0.1,
                                        ease: [0.83, 0, 0.17, 1],
                                        type: "tween"
                                    }}
                                    style={{
                                        backgroundColor: PRIMARY_BACKGROUND
                                    }}
                                    key={index}
                                    className={"w-[33vw]  h-full"}>

                                </motion.div>
                            )
                        })
                }
            </motion.section>
        </React.Fragment>
    )
}