"use client";

// Aceternity UI — Container Scroll Animation (licence MIT)
// https://ui.aceternity.com/components/container-scroll-animation
// L'écran est incliné en 3D puis se redresse au scroll.
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // L'animation suit la position de la tablette : elle démarre quand son haut entre
  // en bas de l'écran et se termine quand son centre atteint le milieu de la zone
  // visible sous la navbar (~54 % de la hauteur de l'écran).
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center 0.54"],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Zoom pendant que la tablette se redresse : elle finit en grand, comme une appli plein écran.
  const scaleDimensions = () => (isMobile ? [0.7, 1] : [0.85, 1.22]);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  // Le zoom ne démarre qu'une fois la rotation à 75 % de son chemin, puis finit avec elle.
  const ZOOM_START = 0.75;
  const [scaleFrom, scaleTo] = scaleDimensions();
  const scale = useTransform(scrollYProgress, [0, ZOOM_START, 1], [scaleFrom, scaleFrom, scaleTo]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Titre : il remonte (translate) et disparaît en fondu pour laisser la place à l'application.
  const titleOpacity = useTransform(scrollYProgress, [0.6, 1], [1, 0]);


  return (
    <div
      className="relative flex items-start justify-center p-2 md:px-20 md:pt-20 md:pb-20"
      ref={containerRef}
    >
      <div className="relative w-full pt-10 pb-10 md:pt-24 md:pb-40" style={{ perspective: "1000px" }}>
        <Header translate={translate} opacity={titleOpacity} titleComponent={titleComponent} />
        <Card ref={cardRef} rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  opacity,
  titleComponent,
}: {
  translate: MotionValue<number>;
  opacity?: MotionValue<number>;
  titleComponent: string | React.ReactNode;
}) => {
  return (
    <motion.div style={{ translateY: translate, opacity }} className="relative z-10 mx-auto max-w-5xl text-center">
      {titleComponent}
    </motion.div>
  );
};

export const Card = React.forwardRef<
  HTMLDivElement,
  {
    rotate: MotionValue<number>;
    scale: MotionValue<number>;
    translate?: MotionValue<number>;
    children: React.ReactNode;
  }
>(function Card({ rotate, scale, translate, children }, ref) {
  return (
    <motion.div
      ref={ref}
      style={{
        rotateX: rotate,
        scale,
        translateY: translate,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="mx-auto -mt-8 h-[30rem] md:-mt-20 w-full max-w-5xl rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-2xl md:h-[40rem] md:p-6"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-ink-900 md:rounded-2xl">
        {children}
      </div>
    </motion.div>
  );
});
