import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ApologyCard.module.css';

const ApologyCard = () => {
    const [accepted, setAccepted] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const noBtnRef = useRef(null);
    const yesBtnRef = useRef(null);

    // Background color state: 'default', 'green', 'red'
    const [bgState, setBgState] = useState('default');

    // Text for the NO button levels
    const noTexts = [
        "❌ No 😢",
        "Please no 🥺",
        "No 🐼",
        "No papa 👶",
        "No thangooo 💛"
    ];

    const getNoText = () => {
        if (noCount < noTexts.length) return noTexts[noCount];
        return "No 🐼";
    };

    // Background color logic
    const getBackgroundColor = () => {
        if (bgState === 'green') return '#dcfce7'; // Soft Green
        if (bgState === 'red') return '#fee2e2'; // Soft Red
        return 'transparent'; // Default body color
    };

    // Calculate proximity to BOTH buttons
    useEffect(() => {
        if (accepted) return;

        const handleMove = (e) => {
            // Get cursor/touch position
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;

            // --- YES BUTTON PROXIMITY ---
            let distYes = Infinity;
            if (yesBtnRef.current) {
                const rect = yesBtnRef.current.getBoundingClientRect();
                const btnX = rect.left + rect.width / 2;
                const btnY = rect.top + rect.height / 2;
                distYes = Math.sqrt(Math.pow(clientX - btnX, 2) + Math.pow(clientY - btnY, 2));
            }

            // --- NO BUTTON PROXIMITY ---
            let distNo = Infinity;
            if (noBtnRef.current) {
                let btnX, btnY;
                const btnWidth = 150; // Approx width
                const btnHeight = 50; // Approx height

                if (isHovered) {
                    // Fixed position state
                    btnX = noBtnPosition.x + btnWidth / 2;
                    btnY = noBtnPosition.y + btnHeight / 2;
                } else {
                    // Initial relative position state
                    const rect = noBtnRef.current.getBoundingClientRect();
                    btnX = rect.left + rect.width / 2;
                    btnY = rect.top + rect.height / 2;
                }
                distNo = Math.sqrt(Math.pow(clientX - btnX, 2) + Math.pow(clientY - btnY, 2));
            }

            // Thresholds
            const PROXIMITY_THRESHOLD = 300;

            // Logic: YES button takes priority for "feeling safe", or closest wins?
            // "YES button should feel like a safe zone" -> let's say if you are close to YES, it turns green.
            // If you are close to NO, it turns red.
            // If both are close (rare since they are apart), YES wins for positivity? Or closest.

            if (distYes < PROXIMITY_THRESHOLD && distYes < distNo) {
                setBgState('green');
            } else if (distNo < PROXIMITY_THRESHOLD) {
                setBgState('red');
            } else {
                setBgState('default');
            }
        };

        window.addEventListener('mousemove', handleMove);
        window.addEventListener('touchmove', handleMove);

        return () => {
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('touchmove', handleMove);
        };
    }, [isHovered, noBtnPosition, accepted]);


    const moveButton = () => {
        // Approximate button dimensions
        // "No thangooo 💛" is the longest text, approx 180px
        const btnWidth = 180;
        const btnHeight = 60;
        const safePadding = 20;

        // Viewport dimensions
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Interactive area boundaries
        const minX = safePadding;
        const maxX = vw - btnWidth - safePadding;
        const minY = safePadding;
        const maxY = vh - btnHeight - safePadding;

        // Center exclusions
        const centerX = vw / 2;
        const centerY = vh / 2;
        const avoidRadius = 160;

        const isSafe = (x, y) => {
            if (x < minX || x > maxX || y < minY || y > maxY) return false;
            const bx = x + btnWidth / 2;
            const by = y + btnHeight / 2;
            const dist = Math.sqrt(Math.pow(bx - centerX, 2) + Math.pow(by - centerY, 2));
            return dist > avoidRadius;
        };

        let newX, newY;
        let attempts = 0;
        const maxAttempts = 12;

        const randomPos = () => ({
            x: Math.random() * (maxX - minX) + minX,
            y: Math.random() * (maxY - minY) + minY
        });

        if (!isHovered) {
            // First jump
            do {
                const pos = randomPos();
                newX = pos.x;
                newY = pos.y;
                attempts++;
            } while (!isSafe(newX, newY) && attempts < maxAttempts);
        } else {
            // Playful subsequent jumps
            const isSmallScreen = vw < 600;
            const baseJump = isSmallScreen ? 50 : 100;
            const variance = isSmallScreen ? 30 : 60;

            attempts = 0;
            do {
                const angle = Math.random() * 2 * Math.PI;
                const distance = baseJump + Math.random() * variance;

                let tentativeX = noBtnPosition.x + Math.cos(angle) * distance;
                let tentativeY = noBtnPosition.y + Math.sin(angle) * distance;

                if (isSafe(tentativeX, tentativeY)) {
                    newX = tentativeX;
                    newY = tentativeY;
                    break;
                }
                attempts++;
            } while (attempts < maxAttempts);

            if (newX === undefined) {
                const pos = randomPos();
                newX = pos.x;
                newY = pos.y;
            }
        }

        // Clamp
        newX = Math.min(Math.max(newX, minX), maxX);
        newY = Math.min(Math.max(newY, minY), maxY);

        setNoBtnPosition({ x: newX, y: newY });
        setIsHovered(true);
        setNoCount(prev => prev + 1);
    };

    const handleYes = () => {
        setBgState('green');
        setAccepted(true);
    };

    const handleNoClick = () => {
        // Red flash just in case, though proximity usually handles it
        setBgState('red');
        moveButton();
    };

    return (
        <div
            className={styles.fullScreenWrapper}
            style={{ backgroundColor: getBackgroundColor() }}
        >
            <AnimatePresence mode="wait">
                {accepted ? (
                    <motion.div
                        key="success"
                        className={styles.card}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className={styles.pandaWrapper}>
                            <motion.span
                                role="img"
                                aria-label="panda-love"
                                className={styles.pandaEmoji}
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                🐼💛
                            </motion.span>
                        </div>
                        <h2 className={styles.successTitle}>Thank you alagi 🤍</h2>
                        <p className={styles.successMessage}>anna romba sandhosham</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="card"
                        className={styles.card}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.pandaWrapper}>
                            <span role="img" aria-label="panda" className={styles.pandaEmoji}>🐼</span>
                        </div>

                        <h1 className={styles.title}>Alagi 🤍</h1>

                        <div className={styles.message}>
                            <p>inga paru alagi na pannathu and pasunathu thappu 😔<br />
                                enna manuchuru 🙏</p>

                            <p>and ithu yalla na vanumnu panna la<br />
                                and mukkiya unna hurt panna nu na panna la</p>

                            <p>na yathooo oru kovathula sollita<br />
                                sorry 🥺</p>

                            <p>na intha sorry ahh na yathana time vena na kakka ready ahh irukka</p>

                            <p>athuvu illa ma unna vitaa ennaku yaru irukka sollu</p>

                            <p>nee ennaku<br />
                                amma 👩,<br />
                                thangachi👫 ,<br />
                                akka 👧,<br />
                                friend 🤍,<br />
                                yalla ma va irukka</p>

                            <p>athuvu illa ma
                                mukkiyama nee tha ennoda<br />
                                panda kutty 🐼<br />
                                thanga mailu 🦚<br />
                                pattu kutty 🤍<br />
                                panni kutty 🐷<br />
                                eruma kutty 🐃</p>

                            <p>yalla ma nee tha enna ku 💞</p>
                        </div>

                        <div className={styles.buttonGroup}>
                            <motion.button
                                ref={yesBtnRef}
                                className={`${styles.btn} ${styles.btnYes}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleYes}
                            >
                                Yes 🐼🤗
                            </motion.button>

                            <motion.button
                                ref={noBtnRef}
                                className={`${styles.btn} ${styles.btnNo}`}
                                style={
                                    isHovered ? {
                                        position: 'fixed',
                                        left: 0,
                                        top: 0,
                                        x: noBtnPosition.x,
                                        y: noBtnPosition.y,
                                        zIndex: 100,
                                        opacity: Math.max(0.5, 1 - noCount * 0.1)
                                    } : {
                                        position: 'relative'
                                    }
                                }
                                animate={isHovered ? { x: noBtnPosition.x, y: noBtnPosition.y } : {}}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                onMouseEnter={moveButton}
                                onTouchStart={moveButton}
                                onClick={handleNoClick}
                            >
                                {getNoText()}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ApologyCard;
