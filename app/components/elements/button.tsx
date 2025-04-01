import { Poppins } from "next/font/google";

interface ButtonProps {
    children?: React.ReactNode;
    type?: "DARK" | "PURPLE" | "GREEN" | "WHITE";
    className?: string | '';
    disabled?: boolean;
    onClick?: () => void;

}

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["100", "300", "400", "500", "700", "900"],
})
export default function Button({ children, type, className, disabled, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} disabled={disabled}
            className={`${poppins.className}
pr-4 pl-4 ${type === "WHITE" ? 'hover:bg-grey' : 'hover:opacity-80 focus:opacity-75'} p-2 text-sm ${type === "GREEN" ? 'text-black' : 'text-white'}
${type === "GREEN" ? 'bg-smoothGreen' : type === "DARK" ? 'bg-black' : type === "WHITE" ? ('bg-white focus:bg-smoothGreen') : 'bg-purple'}
font-medium rounded-full select-none  ${className}`}>
            {children}
        </button>
    )
}


