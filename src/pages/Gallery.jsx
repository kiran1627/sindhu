import React, { useEffect, useRef, useState } from "react";
import NextButton from "../components/NextButton.jsx";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
    {
        img: "/gallery-1.jpg",
        verse: "“The Lord is my light and my salvation.” – Psalm 27:1",
        note: "In every smile, His light shines through you, Sindhu.",
    },
    {
        img: "/gallery-2.jpg",
        verse: "“You are altogether beautiful, my darling.” – Song of Solomon 4:7",
        note: "His beauty flows through the grace in your heart.",
    },
    {
        img: "/gallery-3.jpg",
        verse: "“The joy of the Lord is your strength.” – Nehemiah 8:10",
        note: "Your joy lights up every room like sunshine.",
    },
    {
        img: "/gallery-4.jpg",
        verse: "“God is within her, she will not fall.” – Psalm 46:5",
        note: "His presence surrounds you in every season.",
    },
    {
        img: "/gallery-5.jpg",
        verse: "“You are precious and honored in my sight.” – Isaiah 43:4",
        note: "He has chosen you, treasured you, and loves you deeply.",
    },
];

const Gallery = () => {
    const [index, setIndex] = useState(0);
    const audioRef = useRef(null);

    // autoplay slideshow
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((i) => (i + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    // gallery-only music
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.55;
        audio.loop = true;

        audio.play().catch(() => {
            const unlock = () => {
                audio.play().catch(() => { });
                document.removeEventListener("click", unlock);
            };
            document.addEventListener("click", unlock);
        });

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    const slide = slides[index];

    return (
        <>
            {/* MUSIC (must be outside fullscreen to avoid blur issues) */}
            <div id="gallery-audio-container">
                <audio ref={audioRef} src="/gallery-music.mp3" preload="auto" playsInline />
            </div>

            <div className="gallery-root">
                <section className="gallery-fullscreen">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            className="gallery-photo-wrapper"
                            initial={{ opacity: 0, scale: 1.08 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.08 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                        >
                            {/* Floating Hearts & Flowers Background */}
                            <div className="gallery-floating-bg">
                                {Array.from({ length: 15 }).map((_, i) => (
                                    <span
                                        key={i}
                                        className="gallery-floater"
                                        style={{
                                            left: `${Math.random() * 100}%`,
                                            animationDelay: `${Math.random() * 10}s`,
                                            animationDuration: `${12 + Math.random() * 10}s`,
                                            fontSize: `${1.2 + Math.random()}rem`,
                                        }}
                                    >
                                        {["🌸", "❤️", "✨", "🌺", "💖", "🌷"][Math.floor(Math.random() * 6)]}
                                    </span>
                                ))}
                            </div>
                            {/* Main Photo */}
                            <img src={slide.img} className="gallery-photo" style={{ position: "relative", zIndex: 1 }} />
                        </motion.div>
                    </AnimatePresence>

                    {/* Verse Overlay */}
                    <motion.div
                        className="gallery-overlay"
                        key={"verse-" + index}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -25 }}
                        transition={{ duration: 0.9 }}
                    >
                        <p className="gallery-verse">{slide.verse}</p>
                        <p className="gallery-note">{slide.note}</p>
                    </motion.div>



                    {/* Next Button */}
                    {index === slides.length - 1 && (
                        <div className="gallery-next">
                            <NextButton to="/prayer" label="Next: A Special Prayer →" />
                        </div>
                    )}
                </section>
            </div>
        </>
    );
};

export default Gallery;
