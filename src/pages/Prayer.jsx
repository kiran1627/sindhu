import React, { useEffect, useRef, useState } from "react";
import NextButton from "../components/NextButton.jsx";

// Prayer text that will be typed out
const prayerText = `
“Dear Heavenly Father…
We thank You for Your precious daughter, Sindhu.
Today, on this blessed birthday,
we remember Your faithfulness…
Your goodness…
and Your unending love toward her.”
“Lord, You have carried her all these years by Your grace.
And we believe… that the coming years
will be greater… brighter… and filled with Your favor.
Let Your hand be upon her…
Let Your presence go before her…
And let Your peace surround her like a shield.”
“Father, guide her steps.
Where there is confusion — give clarity.
Where there is fear — bring courage.
Where there is weakness — strengthen her by Your Spirit.”
“Bless her family… bless her future… bless the work of her hands.
Let every dream You planted in her heart
begin to flourish in Jesus’ Name.”
“We speak joy… health… protection… and divine purpose over her life.
May she walk in Your light…
May she grow in Your Word…
And may she shine as a testimony of Your grace.”
“In Jesus’ mighty Name,
we pray…
Amen.”
kiran ❤️`;

const Prayer = () => {
    const [displayedText, setDisplayedText] = useState("");
    const audioRef = useRef(null);

    // --------------------------------------------
    // TYPEWRITER EFFECT
    // --------------------------------------------
    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            const char = prayerText[i];
            setDisplayedText((prev) => prev + char);
            i++;
            if (i >= prayerText.length) clearInterval(interval);
        }, 35);

        return () => clearInterval(interval);
    }, []);

    // --------------------------------------------
    // PRAYER VOICE AUTOPLAY
    // --------------------------------------------
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 1;     // Full volume for prayer voice
        audio.loop = false;   // Plays once

        // Attempt autoplay
        audio.play().catch(() => {
            // If autoplay blocked, wait for user touch/click
            const unlock = () => {
                audio.play().catch(() => { });
                document.removeEventListener("click", unlock);
                document.removeEventListener("touchstart", unlock);
            };
            document.addEventListener("click", unlock);
            document.addEventListener("touchstart", unlock);
        });

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    return (
        <section className="section prayer-section">

            {/* PRAYER VOICE FILE */}
            <div id="prayer-voice-container">
                <audio
                    ref={audioRef}
                    src="/prayer-voice.mp3"
                    preload="auto"
                    playsInline
                />
            </div>

            <h2 className="section-title">A Birthday Prayer for You 🙏</h2>
            <p className="section-subtitle">
                Listen to this prayer spoken over your life.
            </p>

            <div className="prayer-card typewriter">
                {displayedText.split("\n").map((line, idx) => (
                    <p key={idx} className="prayer-line">{line}</p>
                ))}
            </div>

            <NextButton to="/surprise" label="Final Surprise →" />
        </section>
    );
};

export default Prayer;
