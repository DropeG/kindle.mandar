interface WelcomeFormProps {
    onEmailSubmit: () => void;
    isLogged: boolean;
    handleEmail: (email: string) => void;
}
export declare function WelcomeForm({ onEmailSubmit, handleEmail }: WelcomeFormProps): import("react/jsx-runtime").JSX.Element;
export {};
