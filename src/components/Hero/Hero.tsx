import { HeroImage } from './HeroImage';
import { HeroContent } from './HeroContent';

interface HeroProps {
  onEmailSubmit: () => void;
  isLogged: boolean;
}

export function Hero({onEmailSubmit, isLogged}: HeroProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-12 mt-6 transition-colors duration-500">
      <div className="flex-1">
        <HeroImage />
      </div>
      <div className="flex-1 lg:ml-8">
        <HeroContent onEmailSubmit={onEmailSubmit} isLogged={isLogged}/>
      </div>
    </div>
  );
}
