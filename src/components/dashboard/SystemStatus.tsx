'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { motion } from 'framer-motion';

const statuses = [
  { name: 'Backend', status: 'ONLINE', type: 'success' },
  { name: 'ETL', status: 'ONLINE', type: 'success' },
  { name: 'Automation', status: 'ONLINE', type: 'success' },
  { name: 'OCR', status: 'BUILDING', type: 'warning' },
  { name: 'AI', status: 'LEARNING', type: 'primary' },
];

export const SystemStatus = () => {
  return (
    <Card glow className="h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-6 border-b border-border-main pb-4">
        <h3 className="font-heading font-bold text-lg text-text-main flex items-center gap-2">
          SYSTEM STATUS
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
          </span>
        </h3>
        <span className="text-xs font-terminal text-muted">v2.0.4</span>
      </div>

      <div className="space-y-4">
        {statuses.map((item, index) => (
          <motion.div 
            key={item.name}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between"
          >
            <span className="text-sm text-muted font-medium">{item.name}</span>
            <Badge variant={item.type as 'success' | 'warning' | 'primary'}>
              {item.status}
            </Badge>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};
