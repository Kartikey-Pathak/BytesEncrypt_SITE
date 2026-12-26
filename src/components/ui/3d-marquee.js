"use client";

import { motion } from "motion/react";
import { cn } from "@/utils/cn";

export function ThreeDMarquee({ images, className }) {
  const columns = 5;
  const chunkSize = Math.ceil(images.length / columns);
  const chunks = Array.from({ length: columns }, (_, colIndex) => {
    const start = colIndex * chunkSize;
    return images.slice(start, start + chunkSize);
  });

  return (
    <div
      className={cn(
        "mx-auto block h-[400px] sm:h-[500px] lg:h-[560px] overflow-hidden rounded-2xl",
        className
      )}
    >
      <div className="flex size-full items-center justify-center overflow-hidden">
        <div className="w-[2600px] h-[2600px] shrink-0 flex items-center justify-center scale-65 sm:scale-85 lg:scale-100">
          <div
            style={{
              transform: "rotateX(55deg) rotateY(0deg) rotateZ(-45deg)",
            }}
            className="grid w-full grid-cols-5 gap-8 origin-center transform-3d"
          >
            {chunks.map((subarray, colIndex) => (
              <motion.div
                animate={{ y: colIndex % 2 === 0 ? 100 : -100 }}
                transition={{
                  duration: colIndex % 2 === 0 ? 10 : 15,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                key={colIndex + "marquee"}
                className="flex flex-col items-start gap-8"
              >
                <GridLineVertical
                  className="-left-4 pointer-events-none"
                  offset="80px"
                />
                {subarray.map((image, imageIndex) => (
                  <div
                    className="group/marquee-card relative cursor-pointer"
                    key={imageIndex + image}
                  >
                    <GridLineHorizontal
                      className="-top-4 pointer-events-none"
                      offset="20px"
                    />
                    <img
                      src={image}
                      alt={`Bytes Encrypt security visual ${imageIndex + 1}`}
                      className="pointer-events-none aspect-[970/700] rounded-xl object-cover ring-1 ring-slate-950/10 transition-all duration-300 ease-out group-hover/marquee-card:-translate-y-3 group-hover/marquee-card:shadow-2xl group-hover/marquee-card:ring-indigo-500/35"
                      width={970}
                      height={700}
                    />
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GridLineHorizontal({ className, offset }) {
  return (
    <div
      style={{
        "--background": "#ffffff",
        "--color": "rgba(15, 23, 42, 0.14)",
        "--height": "1px",
        "--width": "5px",
        "--fade-stop": "90%",
        "--offset": offset || "200px",
        maskComposite: "exclude",
      }}
      className={cn(
        "absolute left-[calc(var(--offset)/2*-1)] h-[var(--height)] w-[calc(100%+var(--offset))]",
        "bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "[background-size:var(--width)_var(--height)]",
        "[mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]",
        "[mask-composite:exclude]",
        "z-30",
        className
      )}
    />
  );
}

export function GridLineVertical({ className, offset }) {
  return (
    <div
      style={{
        "--background": "#ffffff",
        "--color": "rgba(15, 23, 42, 0.14)",
        "--height": "5px",
        "--width": "1px",
        "--fade-stop": "90%",
        "--offset": offset || "150px",
        maskComposite: "exclude",
      }}
      className={cn(
        "absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)]",
        "bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "[background-size:var(--width)_var(--height)]",
        "[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]",
        "[mask-composite:exclude]",
        "z-30",
        className
      )}
    />
  );
}
