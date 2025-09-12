import { useInView } from "framer-motion";
import { useEffect, useRef } from "react";

interface ScrollTriggerProps {
  index: number;
  setActiveIndex: (index: number) => void;
}

export function ScrollTrigger({ index, setActiveIndex }: ScrollTriggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const isInView = useInView(ref, {
    amount: 0.5,
  });

  useEffect(() => {
    if (isInView) {
      setActiveIndex(index);
    }
  }, [isInView, index, setActiveIndex]);

  return <div ref={ref} style={{ height: "100vh" }} />;
}