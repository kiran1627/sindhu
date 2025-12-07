import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Surprise = () => {
    const [revealed, setRevealed] = useState(false);
    const audioRef = useRef(null);
    const [burst, setBurst] = useState(false);
    const [burstParticles, setBurstParticles] = useState([]);
    const [showConfetti, setShowConfetti] = useState(false);


    const revealNow = () => {
        // create random burst directions
        const parts = Array.from({ length: 32 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 32;
            const distance = 140 + Math.random() * 80;
            return {
                id: i,
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance * 0.7, // little squashed vertically
            };
        });

        setBurstParticles(parts);
        setBurst(true);
        setShowConfetti(true);

        // reveal card slightly after burst
        setTimeout(() => setRevealed(true), 900);

        // remove burst after animation
        setTimeout(() => setBurst(false), 1100);

    };

    // Autoplay Music
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.6;
        audio.loop = true;

        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // If autoplay blocked, wait for interaction
                const unlock = () => {
                    audio.play().catch(() => { });
                    document.removeEventListener("click", unlock);
                };
                document.addEventListener("click", unlock);
            });
        }

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    return (
        <div className="surprise-root">
            {/* Music */}
            {/* Music */}
            <audio ref={audioRef} src="/surprise-music.mp3?v=force" preload="auto" />
            {/* Background */}
            <div className="surprise-bg" />
            <div className="surprise-overlay" />
            <div className="surprise-rays" />

            {/* Floating Roses & Hearts */}
            <div className="surprise-petals">
                {Array.from({ length: 25 }).map((_, i) => (
                    <span key={i} className="petal">
                        {["🌹", "❤️", "🌸", "💖", "🌷", "✨"][Math.floor(Math.random() * 6)]}
                    </span>
                ))}
            </div>

            {/* Confetti Celebration */}
            {showConfetti && (
                <div className="confetti-container">
                    {Array.from({ length: 50 }).map((_, i) => (
                        <span
                            key={i}
                            className="confetti-piece"
                            style={{
                                left: Math.random() * 100 + "%",
                                animationDelay: Math.random() * 2 + "s",
                                backgroundColor: ["#ff0", "#f00", "#0f0", "#00f", "#f0f"][Math.floor(Math.random() * 5)]
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Magic burst */}
            {burst && (
                <div className="burst-container">
                    {burstParticles.map((p) => (
                        <span
                            key={p.id}
                            className="burst-particle"
                            style={{ "--bx": `${p.x}px`, "--by": `${p.y}px` }}
                        >
                            ✨
                        </span>
                    ))}
                </div>
            )}

            {/* Main content */}
            <div className="surprise-content">
                <motion.div
                    className="magic-pot-box"
                    animate={revealed ? { y: 200, opacity: 0.5, scale: 0.8 } : { y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    onClick={!revealed ? revealNow : undefined}
                >
                    <img
                        src="/magic-pot.jpg"
                        alt="Magic Blessing Pot"
                        className="magic-pot"
                    />
                    <p className="magic-pot-text">✨ Tap the Blessing Pot ✨</p>
                    <p className="magic-pot-hint">
                        A special birthday blessing is waiting inside…
                    </p>
                </motion.div>

                <AnimatePresence>
                    {revealed && (
                        <motion.div
                            key="surprise-card"
                            initial={{ opacity: 0, y: 100, scale: 0 }}
                            animate={{ opacity: 1, y: -50, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: "spring", damping: 15 }}
                            className="surprise-message-card"
                            style={{ position: "absolute", zIndex: 10 }}
                        >
                            <img src="/sindhu-bg.jpg" className="surprise-photo" alt="Sindhu" />

                            <h2 className="surprise-title">
                                ✨ Sindhu, You Are God’s Beautiful Gift ✝
                            </h2>

                            <p className="surprise-message">
                                When this blessing pot opened, it carried a message written just
                                for you:
                                <br />
                                <br />
                                <strong>
                                    You are chosen, cherished, and deeply treasured by God.
                                </strong>
                                <br />
                                <br />
                                Your life is wrapped in His grace.
                                Your future is safe in His hands.
                                Your heart is held gently in His perfect love.
                            </p>

                            <p className="surprise-verse">
                                “The Lord your God is with you,
                                He will rejoice over you with singing.”
                                <br />
                                <span>— Zephaniah 3:17</span>
                            </p>

                            <h3 className="surprise-final-line">
                                💛 Happy Birthday, Sindhu 💛
                                May this year be full of miracles and answered prayers.
                            </h3>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Surprise;
