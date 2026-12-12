"use client";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Keyboard } from "./keyboard";
import styles from "./macbook-scroll.module.css";

export interface LaptopScrollProps {
  /** Custom content inside the display. Takes precedence over src. */
  screen?: ReactNode;
  src?: string;
  imageAlt?: string;
  /** Optional controls above the keyboard. */
  controlStrip?: ReactNode;
  title?: ReactNode;
  className?: string;
}

export function LaptopScroll({
  screen,
  src,
  imageAlt = "",
  controlStrip,
  title,
  className,
}: LaptopScrollProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lidAngle = useTransform(scrollYProgress, [0, 0.48, 0.86], [-113, 14, 0]);
  const deckAngle = useTransform(scrollYProgress, [0, 0.48], [64, 65]);
  const cameraAngle = useTransform(scrollYProgress, [0, 0.48, 0.86], [-22, -27, 0]);
  const zoom = useTransform(scrollYProgress, [0.52, 1], [1, 2.65]);
  const zoomOffset = useTransform(scrollYProgress, [0.52, 1], [0, 375]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.36], [1, 0]);
  const hardwareOpacity = useTransform(scrollYProgress, [0.8, 0.98], [1, 0]);
  const screenVisibility = useTransform(scrollYProgress, (progress) =>
    progress < 0.12 ? "hidden" : "visible",
  );
  const stripVisibility = useTransform(scrollYProgress, (progress) =>
    progress < 0.16 || progress >= 0.88 ? "hidden" : "visible",
  );

  return (
    <div ref={sectionRef} className={cn(styles.sequence, className)}>
      <div className={styles.stage}>
        <motion.h2
          className={styles.title}
          style={{ opacity: titleOpacity }}
        >
          {title ?? "Laptop Scroll"}
        </motion.h2>

        <div className={styles.devicePosition}>
          <motion.div
            className={styles.device}
            style={{ scale: zoom, y: zoomOffset, rotateY: cameraAngle }}
          >
            <motion.div
              className={styles.base}
              style={{ opacity: hardwareOpacity }}
            >
              <motion.div className={styles.chassis} style={{ rotateX: deckAngle }}>
                <div className={styles.deck}>
                  <div aria-hidden="true" className={styles.hinge} />
                  {controlStrip != null && (
                    <motion.div className={styles.controlStrip} style={{ visibility: stripVisibility }}>
                      {controlStrip}
                    </motion.div>
                  )}
                  <div aria-hidden="true" className={styles.controls}>
                    <div className={styles.speaker} />
                    <Keyboard />
                    <div className={styles.speaker} />
                  </div>
                  <div aria-hidden="true" className={styles.trackpad} />
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.lid}
              style={{ rotateX: lidAngle }}
            >
              <div aria-hidden="true" className={styles.lidBack} />
              <div className={styles.screen} data-macbook-screen>
                <motion.div className={styles.screenContent} style={{ visibility: screenVisibility }}>
                  {screen ?? (src && (
                    <Image
                      src={src}
                      alt={imageAlt}
                      fill
                      loading="eager"
                      sizes="(min-width: 900px) 1280px, 100vw"
                      className={styles.screenImage}
                    />
                  ))}
                </motion.div>
                <motion.div
                  aria-hidden="true"
                  className={styles.bezel}
                  style={{ opacity: hardwareOpacity }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
