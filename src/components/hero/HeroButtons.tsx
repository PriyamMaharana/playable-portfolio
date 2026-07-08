'use client';

import { Button } from '@/components/ui/Button';
import { Play, Download } from 'lucide-react';

export const HeroButtons = () => {
  return (
    <div className="flex flex-wrap items-center justify-start gap-4">
      <Button size="lg" className="gap-2 group">
        <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
        START MISSION
      </Button>
      
      <Button variant="outline" size="lg" className="gap-2">
        <Download className="w-4 h-4" />
        Download Resume
      </Button>
    </div>
  );
};
