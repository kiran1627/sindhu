import React, { useEffect, useState } from "react";
import NextButton from "../components/NextButton.jsx";
import { motion, AnimatePresence } from "framer-motion";

const verses = [
    {
        text: "“The LORD bless you and keep you; the LORD make His face shine on you and be gracious to you.”",
        ref: "Numbers 6:24–25",
    },
    {
        text: "“For I know the plans I have for you… plans to prosper you and not to harm you, plans to give you hope and a future.”",
        ref: "Jeremiah 29:11",
    },
    {
        text: "“She is clothed with strength and dignity; she can laugh at the days to come.”",
        ref: "Proverbs 31:25",
    },
];

const confettiColors = ["#ffd166", "#f4978e", "#cdb4ff", "#9bf6ff", "#ffadad"];

const Home = () => {
    const [currentVerse, setCurrentVerse] = useState(0);

    useEffect(() => {
        const id = setInterval(
            () => setCurrentVerse((i) => (i + 1) % verses.length),
            7000
        );
        return () => clearInterval(id);
    }, []);

    return (
        <section className="home-bg">
            {/* dark overlay */}
            <div className="home-overlay" />

            {/* confetti */}
            <div className="home-confetti">
                {Array.from({ length: 12 }).map((_, i) => (
                    <span
                        key={i}
                        className="confetti"
                        style={{
                            left: `${(i * 100) / 12}%`,
                            animationDelay: `${i * 0.4}s`,
                            backgroundColor: confettiColors[i % confettiColors.length],
                        }}
                    />
                ))}
            </div>

            {/* sparkles */}
            <div className="home-sparkles">
                {Array.from({ length: 9 }).map((_, i) => (
                    <span
                        key={i}
                        className="sparkle"
                        style={{
                            left: `${10 + i * 9}%`,
                            top: `${15 + (i % 4) * 18}%`,
                            animationDelay: `${i * 0.6}s`,
                        }}
                    >
                        ✨
                    </span>
                ))}
            </div>

            {/* CONTENT BLOCKS */}
            <div className="home-content">
                {/* TOP: crown, cross, title, dedication */}
                <div className="home-top">
                    <motion.div
                        className="home-crown"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        👑
                    </motion.div>

                    <motion.div
                        className="home-cross"
                        animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.08, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        ✝
                    </motion.div>

                    <h1 className="home-title">
                        Blessed Birthday,
                        <br />
                        <span className="home-title-highlight">Sindhu</span>
                    </h1>

                    <p className="home-tagline">
                        A day wrapped in the love of Jesus, written just for you.
                    </p>

                    <p className="home-dedication">
                        With love, <span>Kiran</span> — thanking God for the gift of you. 💛
                    </p>
                </div>

                {/* MIDDLE: photo */}
                <div className="home-middle">
                    <div className="home-photo-frame">
                        <img
                            src="/sindhu-bg.jpg"
                            alt="Sindhu"
                            className="home-photo"
                        />
                    </div>
                </div>

                {/* BOTTOM: verse + text + button */}
                <div className="home-bottom">
                    <div className="home-verse-wrapper">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentVerse}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                            >
                                <p className="home-verse-text">
                                    {verses[currentVerse].text}
                                </p>
                                <p className="home-verse-ref">
                                    – {verses[currentVerse].ref}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="home-verse-dots">
                            {verses.map((_, idx) => (
                                <span
                                    key={idx}
                                    className={
                                        "home-verse-dot" +
                                        (idx === currentVerse ? " active" : "")
                                    }
                                />
                            ))}
                        </div>
                    </div>

                    <p className="home-subtext">
                        Today we celebrate your smile, your heart, and every chapter God has
                        already written – and every beautiful one still to come.
                    </p>

                    <NextButton to="/blessings" label="Start Your Birthday Journey →" />
                </div>
            </div>
        </section>
    );
};

export default Home;
