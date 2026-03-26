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
    <form  className="flex flex-col justify-center h-full space-y-4 w-full max-w-[450px]" onSubmit={handleSubmit}>
      <div >
          <h3 className="text-5xl font-bold text-primary">Tu Mail para mandar los libros...</h3>
      </div>
      <div className="relative w-60 min-w-80 pl-4 pr-20 py-4 rounded-xl input-shell input-placeholder">
        <input
          type="email"
          placeholder="asinon@kindle.com"
          onChange = {(e) => handleEmail(e.target.value)}
          required
          className="focus:outline-none bg-transparent w-64 text-primary"
        />
        <button
          type="submit"
          className="absolute right-4 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg accent-button text-sm font-medium"
        >
          ✓
        </button>
      </div>
    </form>
  );
}
