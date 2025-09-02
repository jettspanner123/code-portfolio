import React from "react";
import {motion} from "framer-motion";

export default function Loader(): React.JSX.Element {
    return (
        <motion.section
            className={"h-screen w-screen z-[20] fixed top-0 flex justify-center items-center pointer-events-none"}>

            <div className={"absolute h-screen w-screen flex"}>
                {
                    [1, 2, 3, 4].map((item: number, index: number): React.JSX.Element => {
                        return (
                            <motion.div
                                animate={{
                                    scaleY: 0
                                }}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.85, 0, 0.15, 1],
                                    delay: 3.25 + (index * 0.05)
                                }}
                                className={"flex-1 h-full bg-white origin-top"}
                                key={index}
                            >

                            </motion.div>
                        )
                    })
                }
            </div>
            <motion.h1
                animate={{
                    scaleY: 0
                }}
                transition={{
                    duration: 0.8,
                    delay: 3,
                    ease: [0.83, 0, 0.17, 1],
                }}
                className={"anton-font relative text-black text-[4rem] font-extrabold overflow-hidden flex origin-center"}>

                <motion.div
                    animate={{
                        scaleY: 1,
                        y: -100
                    }}
                    initial={{scaleY: 0}}
                    transition={{
                        duration: 0.8,
                        ease: [0.83, 0, 0.17, 1],
                        y: {
                            delay: 0.5,
                            duration: 0.8,
                            ease: [0.83, 0, 0.17, 1]
                        }
                    }}
                    className={"absolute top-0 left-0 bg-black h-full w-full origin-bottom"}/>

                {
                    "UDB.IO".split("").map((item: string, index: number): React.JSX.Element => {
                        return (
                            <motion.span
                                key={index}
                                animate={{
                                    y: 0
                                }}
                                initial={{
                                    y: 100
                                }}
                                transition={{
                                    y: {
                                        duration: 0.75,
                                        delay: (0.025 * index) + 0.5,
                                        ease: [0.65, 0.01, 0.23, 0.99]
                                    }
                                }}
                                style={{
                                    letterSpacing: -3
                                }}
                                className={"block"}>
                                {item}
                            </motion.span>
                        )
                    })
                }
            </motion.h1>
        </motion.section>
    )
}