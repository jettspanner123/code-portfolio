"use client";
import React from "react";
import {motion} from "framer-motion";
import {Navbar, NavbarMenu} from "@/app/components/SharedComponents/Navbar";
import {PRIMARY_BACKGROUND, SECONDARY_BACKGROUND} from "@/app/constants/Colors";
import Loader from "@/app/components/HomePageComponents/Loader";

interface MousePosition {
    x: number;
    y: number
}

export default function Home(): React.JSX.Element {

    React.useEffect((): void => {
        (
            async (): Promise<void> => {
                const locomotiveScroll = (await import("locomotive-scroll")).default;
                new locomotiveScroll();
            }
        )()
    }, []);

    // MARK: States / REf
    const videoRef: React.RefObject<HTMLVideoElement | null> = React.useRef(null);
    const [mousePosition, setMousePosition] = React.useState<MousePosition>({x: 0, y: 0});
    const [videoPosition, setVideoPosition] = React.useState<{ x: number; y: number }>({x: 0, y: 0});
    const [showLoader, setShowLoader] = React.useState(true);

    setTimeout(() => setShowLoader(false), 5000);


    // MARK: Global states


    React.useEffect(() => {
        window.addEventListener("mousemove", (e: MouseEvent): void => {
            setMousePosition({x: e.clientX, y: e.clientY});
        })

        return () => window.removeEventListener("mousemove", (e: MouseEvent): void => {
            setMousePosition({x: e.clientX, y: e.clientY});
        })
    }, []);


    return (
        <motion.main
            className={"w-screen min-h-[300vh] bg-white"}>
            {showLoader && <Loader/>}
            <Navbar/>
            <NavbarMenu/>


            {/*This is the first section / landing section*/}
            <section
                onMouseMove={(): void => {
                    const rect: DOMRect | undefined = videoRef.current?.getBoundingClientRect();
                    if (!rect) return;
                    const left: number = rect.left + rect.width / 2
                    const top: number = rect.top + rect.height / 2

                    setVideoPosition({x: mousePosition.x - left, y: mousePosition.y - top});
                }}
                style={{backgroundColor: "black"}}
                className={"w-screen h-screen text-white relative overflow-hidden !p-[10rem] "}>


                {/*MARK: This is the content area*/}
                <section className={"absolute w-screen h-screen z-[9] text-white"}>
                    <h1>Hello world!</h1>
                </section>


                {/*MARK: This is the shader video*/}
                <motion.video
                    ref={videoRef}
                    animate={{
                        opacity: 1,
                        left: `calc(15rem + ${videoPosition.x / 20}px)`,
                    }}
                    initial={{
                        opacity: 0,
                    }}
                    transition={{
                        opacity: {
                            duration: 1,
                            delay: 0.1
                        },
                        left: {
                            duration: 1,
                            type: "tween"
                        }
                    }}
                    loop
                    autoPlay
                    muted
                    preload="auto"
                    playsInline
                    style={{
                        cursor: "auto",
                        width: "100%",
                        height: "100%",
                        objectFit: "fill",
                        backgroundColor: PRIMARY_BACKGROUND,
                        objectPosition: "50% 50%",
                        rotate: "27deg",
                        scale: 1.25
                    }}
                    className="absolute top-[-10rem] pointer-events-none"
                    src="/HeroSectionShader.mp4"
                />
            </section>

            <SecondSection/>

            <section
                style={{backgroundColor: "green"}} className={"w-screen h-screen text-white"}>
            </section>
        </motion.main>
    );
}

function SecondSection(): React.JSX.Element {

    return (
        <motion.section
            style={{backgroundColor: SECONDARY_BACKGROUND}}
            className={"w-screen h-screen text-black relative"}>

            <div className={"h-[100vh] w-screen fixed top-0 z-[10] -translate-y-[100vh] flex"}>
                {
                    [1, 2, 3, 4].map((item: number, index: number): React.JSX.Element => {
                        return (
                            <div
                                style={{backgroundColor: SECONDARY_BACKGROUND}}
                                className={"flex-1 h-full"}
                                key={index}>

                            </div>
                        )
                    })
                }
            </div>

        </motion.section>
    )
}







