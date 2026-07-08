'use client';

import { Card } from '@/components/ui/Card';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Code, Shield, Wrench, Heart } from 'lucide-react';
import { useEffect } from 'react';

const stats = [
  { label: 'Projects', value: 6, suffix: '+', icon: <Code className="w-5 h-5 text-primary" /> },
  { label: 'Skills', value: 24, suffix: '', icon: <Shield className="w-5 h-5 text-secondary" /> },
  { label: 'Tools', value: 30, suffix: '+', icon: <Wrench className="w-5 h-5 text-success" /> },
  { label: 'Passion', value: 100, suffix: '%', icon: <Heart className="w-5 h-5 text-accent" /> },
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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="h-full flex flex-col items-center justify-center group hover:border-primary/50 transition-colors py-4 px-2 bg-card/30">
            <div className="mb-2 flex items-center justify-center gap-3">
              <div className="p-2 bg-surface rounded-full group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-2xl font-heading font-bold text-text-main">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
            </div>
            <p className="text-xs text-muted font-terminal uppercase tracking-widest">{stat.label}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};
