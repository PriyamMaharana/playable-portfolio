'use client';

import { Card } from '@/components/ui/Card';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Code, Shield, Wrench, Heart } from 'lucide-react';
import { useEffect } from 'react';

const stats = [
  { label: 'Projects', value: 7, suffix: '+', icon: <Code className="w-5 h-5 text-primary" /> },
  { label: 'Skills', value: 12, suffix: '', icon: <Shield className="w-5 h-5 text-secondary" /> },
  { label: 'Tools', value: 10, suffix: '+', icon: <Wrench className="w-5 h-5 text-success" /> },
  { label: 'Passion', value: 100, suffix: '%', icon: <Heart className="w-5 h-5 text-red-500 " /> },
];

const Counter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const spring = useSpring(0, { bounce: 0, duration: 2500 });
  const display = useTransform(spring, (current) => Math.floor(current) + suffix);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

export const Stats = () => {
  return (
    <div className="w-full bg-surface/20 backdrop-blur-md border border-border-main/30 rounded-xl p-4 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
          >
            <Card className="h-full flex flex-col items-center justify-center group hover:border-primary/40 transition-colors py-5 px-2 bg-card/40 border-border-main/40 backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-center gap-3">
                <div className="p-2.5 bg-surface/80 rounded-full group-hover:scale-110 transition-transform shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] border border-primary/10">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-heading font-bold text-text-main tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
              </div>
              <p className="text-[11px] md:text-xs text-muted font-terminal uppercase tracking-[0.2em]">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
