import './App.css'
import { useEffect, useState } from 'react'
import { Title } from "./components/Title/Title"
import { Hero } from "./components/Hero/Hero"
import { ScrollArrow } from './components/ScrollArrow/ScrollArrow';
import { SearchSection } from "./components/SearchSection/SearchSection"
import { Header } from "./components/Header/Header"

interface AppProps {
  initialTheme: 'light' | 'dark'
}

function App({ initialTheme }: AppProps) {
  const [isLogged, setIsLogged] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleEmailSubmit = () => {
    setIsLogged(true);
  };

  const handleLogout = () => {
    setIsLogged(false);
  }
 
  return (
    <div className="min-h-screen bg-app transition-colors duration-500">
      <main className="container mx-auto px-4 pt-24 pb-12">
        <section>
          <Header
            isLogged={isLogged}
            onLogout={handleLogout}
            theme={theme}
            onToggleTheme={toggleTheme}
          /> 
        </section>
        <section className="max-w-4xl mx-auto">
          <Title />
        
          <Hero onEmailSubmit={handleEmailSubmit} isLogged = {isLogged} />
          <ScrollArrow />
          
        </section>

        <section className='min-h-screen w-full'>
          <SearchSection />
        </section>
      </main>
    </div>
      
    
  )
}
export default App
