"use client";

import { useEffect, useState, useRef } from 'react';

type AnimatedCounterProps = {
  target: number;
  duration?: number;
  className?: string;
  startOnVisible?: boolean;
};

export function AnimatedCounter({
  target,
  duration = 2000,
  className,
  startOnVisible = true,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(!startOnVisible);

  useEffect(() => {
    if (!startOnVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [startOnVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = target;
    const stepTime = Math.abs(Math.floor(duration / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return (
    <span ref={ref} className={className}>
      {Math.ceil(count).toLocaleString('id-ID')}
    </span>
  );
}
