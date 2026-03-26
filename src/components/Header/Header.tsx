import { LogOut, Moon, Sun } from 'lucide-react'

interface HeaderProps { 
    isLogged: boolean;
    onLogout: () => void
    theme: 'light' | 'dark'
    onToggleTheme: () => void
}

export function Header({isLogged, onLogout, theme, onToggleTheme }: HeaderProps) {
    
    return (
        <header className="p-6 absolute top-0 right-0 flex items-center gap-4">
            <button
                aria-label="Toggle theme"
                onClick={onToggleTheme}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-muted text-primary shadow-sm border border-soft transition-all hover:shadow-md"
            >
                {theme === 'light' ? <Moon size={18} className="icon-primary" /> : <Sun size={18} className="icon-primary" />}
                <span className="text-sm font-medium">{theme === 'light' ? 'Modo Oscuro' : 'Modo Claro'}</span>
            </button>
            <div className={`transform transition-all duration-500 ease-in-out ${isLogged ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
                <button
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-muted hover:bg-surface transition-colors shadow-sm border border-soft"
                    onClick={onLogout}
                >
                <LogOut size={20} className="icon-primary" />
                <span className="text-primary text-sm font-medium">
                    Logout
                </span>
                </button>
            </div>
        </header>

    )

}
