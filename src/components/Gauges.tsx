import { motion } from "motion/react";

interface YieldGaugeProps {
  value: number;
  label: string;
  subLabel: string;
  suffix?: string;
}

export const YieldGauge = ({ value, label, subLabel, suffix = "" }: YieldGaugeProps) => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-32 h-16 overflow-hidden mb-4">
        {/* Background Arc */}
        <div className="absolute inset-0 border-[12px] border-outline-variant/20 rounded-t-full" />
        {/* Progress Arc */}
        <motion.div
          initial={{ rotate: -180 }}
          whileInView={{ rotate: -180 + (value * 1.8) }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 border-[12px] border-primary rounded-t-full origin-bottom"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        />
      </div>
      <span className="text-2xl font-black text-primary font-headline">
        {value}{suffix}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
        {label}
      </span>
      <span className="text-[10px] font-medium text-on-surface-variant/40 mt-1">
        {subLabel}
      </span>
    </div>
  );
};

interface CircularGaugeProps {
  percentage: number;
  label: string;
  subLabel: string;
}

export const CircularGauge = ({ percentage, label, subLabel }: CircularGaugeProps) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle
          className="text-outline-variant/20"
          cx="50"
          cy="50"
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeWidth="10"
        />
        <motion.circle
          className="text-primary"
          cx="50"
          cy="50"
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeWidth="10"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-black font-headline">{percentage}%</span>
        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
          {label}
        </span>
        <span className="text-[10px] font-medium text-on-surface-variant/40 mt-1">
          {subLabel}
        </span>
      </div>
    </div>
  );
};
