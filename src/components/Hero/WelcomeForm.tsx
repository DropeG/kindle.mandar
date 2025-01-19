interface WelcomeFormProps {
  onEmailSubmit: () => void;
  isLogged: boolean;
  handleEmail: (email:string) => void;
}

export function WelcomeForm({onEmailSubmit, handleEmail}: WelcomeFormProps) {

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      onEmailSubmit()
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <div className="w-60 min-w-80 pl-4 py-4 rounded-xl bg-white/90 backdrop-blur-sm border-2 border-[#8B8378]/20 focus:outline-none transition-all">
        <input
          type="email"
          placeholder="asinon@kindle.com"
          onChange = {(e) => handleEmail(e.target.value)}
          required
          className="focus:outline-none bg-transparent w-64"
        />
        <button
          type="submit"
          className="absolute left-64 top-1/2 -translate-y-1/2 px-4 py-2 bg-[#8B8378] text-white rounded-lg hover:bg-[#6A5F56] transition-colors"
        >
          ✓
        </button>
      </div>
    </form>
  );
}