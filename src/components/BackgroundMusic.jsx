import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const BackgroundMusic = () => {
    const audioRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (pathname === "/") {
            // Set volume before play
            audio.volume = 0.45;
            audio.loop = true;

            // Try autoplay
            audio.play().catch(() => {
                // If autoplay blocked → play when user interacts anywhere
                const unlock = () => {
                    audio.play().catch(() => { });
                    document.removeEventListener("click", unlock);
                    document.removeEventListener("touchstart", unlock);
                };

                document.addEventListener("click", unlock);
                document.addEventListener("touchstart", unlock);
            });
        } else {
            // Stop music on other pages
            audio.pause();
            audio.currentTime = 0;
        }
    }, [pathname]);

    return (
        <audio
            ref={audioRef}
            src="/worship.mp3"
            preload="auto"
            playsInline
        />
    );
};

export default BackgroundMusic;
