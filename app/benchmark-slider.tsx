"use client";

import Image from "next/image";
import { useState } from "react";
import IconArrowsHorizontal from "@tabler/icons-react/icons/IconArrowsHorizontal";
import { publicPath } from "@/lib/public-path";
import styles from "./home.module.css";

const sizes = "(max-width: 560px) 92vw, (max-width: 800px) 560px, 520px";

export function BenchmarkSlider() {
  const [position, setPosition] = useState(50);

  return (
    <figure className={styles.benchmarkSlider}>
      <div className={styles.sliderFrame}>
        <Image
          src={publicPath("/metalrender-vanilla.webp")}
          alt="Minecraft forest with Vanilla and Fabric Rendering API"
          fill
          sizes={sizes}
        />
        <Image
          src={publicPath("/metalrender-benchmark.webp")}
          alt="The same Minecraft forest with MetalRender"
          fill
          sizes={sizes}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div className={styles.sliderDivider} style={{ left: `${position}%` }} aria-hidden="true">
          <span><IconArrowsHorizontal size={20} /></span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          aria-label="Compare MetalRender and Vanilla screenshots"
          aria-valuetext={`${position}% MetalRender, ${100 - position}% Vanilla`}
        />
      </div>
      <figcaption>
        <div><span>MetalRender</span><strong>294 FPS</strong></div>
        <div><span>Vanilla + FRAPI</span><strong>27 FPS</strong></div>
      </figcaption>
    </figure>
  );
}
