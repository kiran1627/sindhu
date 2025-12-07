import React, { useEffect, useRef } from "react";
import NextButton from "../components/NextButton.jsx";
import { motion } from "framer-motion";

const blessings = [
    {
        title: "Fearfully & Wonderfully Made",
        verse:
            "“I praise You because I am fearfully and wonderfully made.” – Psalm 139:14",
        note: "Sindhu, God crafted every detail of you with intention, beauty, and purpose.",
        icon: "✨",
    },
    {
        title: "Plans to Prosper You",
        verse:
            "“For I know the plans I have for you… plans to prosper you and not to harm you.” – Jeremiah 29:11",
        note: "Your future is secure in the loving hands of your Heavenly Father.",
        icon: "🌿",
    },
    {
        title: "Strength & Dignity",
        verse:
            "“She is clothed with strength and dignity; she can laugh at the days to come.” – Proverbs 31:25",
        note: "The grace in your life reflects Christ and shines brighter every day.",
        icon: "💛",
    },
    {
        title: "His Purpose Over Your Life",
        verse:
            "“The LORD will fulfill His purpose for me.” – Psalm 138:8",
        note: "He sees your prayers, your tears, your dreams — and He will fulfill every promise.",
        icon: "🕊️",
    },
];

const Blessings = () => {
    const audioRef = useRef(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.5;
        audio.loop = true;

        // Try autoplay with a small delay to prevent overlap with Home music
        const timer = setTimeout(() => {
            audio.play().catch(() => {
                // If browser blocks autoplay, start after first tap
                const unlock = () => {
                    audio.play().catch(() => { });
                    document.removeEventListener("click", unlock);
                    document.removeEventListener("touchstart", unlock);
                };
                document.addEventListener("click", unlock);
                document.addEventListener("touchstart", unlock);
            });
        }, 500);

        // Stop when leaving Blessings page
        return () => {
            clearTimeout(timer);
            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    return (
        <section className="section blessings-section">
            {/* Blessings background music (this page only) */}
            <audio
                ref={audioRef}
                src="/blessings-music.mp3"
                preload="auto"
                playsInline
            />

            {/* Heaven-like background: doves + petals */}
            <div className="blessings-heaven">
                {Array.from({ length: 4 }).map((_, i) => (
                    <span
                        key={`dove-${i}`}
                        className={`blessings-dove blessings-dove-${i + 1}`}
                    >
                        🕊️
                    </span>
                ))}

                {Array.from({ length: 10 }).map((_, i) => (
                    <span
                        key={`petal-${i}`}
                        className={`blessings-petal blessings-petal-${i + 1}`}
                    >
                        ❀
                    </span>
                ))}
            </div>

            <h2 className="section-title">Blessings Spoken Over You ✝</h2>
            <p className="section-subtitle blessings-subtitle">
                These promises are God’s birthday gifts for you, Sindhu.
                Let every word sink deep into your heart and remind you how precious you are to Him.
            </p>

            <div className="blessings-grid beautiful-grid">
                {blessings.map((b, idx) => (
                    <motion.article
                        className="blessing-card beautiful-card"
                        key={idx}
                        initial={{ opacity: 0, y: 22, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="blessing-icon">{b.icon}</div>
                        <div className="blessing-tag">Promise #{idx + 1}</div>
                        <h3 className="blessing-title">{b.title}</h3>
                        <p className="blessing-verse">{b.verse}</p>
                        <p className="blessing-note">{b.note}</p>
                    </motion.article>
                ))}
            </div>

            <NextButton to="/gallery" label="Next: Memories Gallery →" />
        </section>
    );
};

export default Blessings;
