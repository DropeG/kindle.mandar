import {useState} from 'react'

import {WelcomeForm} from "./WelcomeForm"
import { Mail } from 'lucide-react';

interface HeroContentProps {
  onEmailSubmit: () => void;
  isLogged: boolean;
}



export function HeroContent({onEmailSubmit, isLogged}: HeroContentProps) {
  const [email, setEmail] = useState("");

  const handleEmail = (email: string) => {
    setEmail(email)
  }
  
  if (!isLogged) {
    return (
      <div className="flex flex-col justify-center h-full space-y-4 w-full max-w-[450px]">
        <div>
          <WelcomeForm onEmailSubmit={onEmailSubmit} isLogged={isLogged} handleEmail= {handleEmail}/>
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col justify-center h-full space-y-4'>
      <div className="glass-panel rounded-2xl p-8 w-96">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="icon-chip p-3 rounded-full">
            <Mail size={32} className="icon-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-primary">
              Bienvenido!
            </h2>
            <p className="text-muted font-medium">
              {email}
            </p>
          </div>
          <div >
            <div className="flex items-center gap-2 text-muted">
              <span className="text-base">Desliza hacia abajo para buscar libros.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
