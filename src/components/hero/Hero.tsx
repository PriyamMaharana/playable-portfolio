import { HeroContent } from './HeroContent';
import { HeroCharacter } from './HeroCharacter';
import { Stats } from '../dashboard/Stats';

export const Hero = () => {
  return (
    <section className="relative min-h-screen lg:ml-72 flex flex-col justify-center overflow-hidden pt-24 pb-32">
      {/* Center-left aligned hero content */}
      <div className="absolute inset-0 flex items-center justify-start z-10 pointer-events-none px-8 md:px-16 lg:px-24 pb-24">
        <div className="pointer-events-auto w-full max-w-2xl flex flex-col items-start text-left">
          <HeroContent />
        </div>
      </div>
      
      {/* Bottom Center Content (Stats & Character) */}
      <div className="absolute bottom-24 left-0 right-0 z-30 flex justify-center pointer-events-none px-4">
        <div className="w-full max-w-3xl relative">
          
          {/* Character positioned above the rightmost card (Passion) */}
          <div className="absolute bottom-[100%] mb-4 right-[-2rem] md:right-[-3.5rem] lg:right-[-4rem] z-20 pointer-events-auto flex justify-center">
            <HeroCharacter />
          </div>

          {/* Stats Panel */}
          <div className="pointer-events-auto w-full relative z-30">
            <Stats />
          </div>
          
        </div>
      </div>
    </section>
  );
};
