"use client";

import type { ReactNode } from "react";
import { ModelLaptopScroll, parseModelTimeline } from "motion-mac/3d";
import "motion-mac/3d/styles.css";
import { publicPath } from "@/lib/public-path";
import styles from "./home.module.css";
import timeline from "./intro-timeline.json";

const introTimeline = parseModelTimeline(timeline);

export function IntroLaptop({ children }: { children: ReactNode }) {
  return (
    <div className={styles.introBand}>
      <div className={styles.introControls}>
        <a className={styles.introSkip} href="#comparison">Skip to performance <span aria-hidden="true">↘</span></a>
        <div className={styles.introLockup}>
          <p>MetalRender</p>
          <span>Scroll to open <span aria-hidden="true">↓</span></span>
        </div>
      </div>
      <ModelLaptopScroll
        modelSrc={publicPath("/models/MacbookProM5.glb")}
        timeline={introTimeline}
        className={styles.modelIntro}
        label="MetalRender MacBook intro"
      >
        {children}
      </ModelLaptopScroll>
    </div>
  );
}
