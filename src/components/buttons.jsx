import { cn } from "./../lib/utils";
import { cva } from "class-variance-authority";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-blue-600 text-white hover:bg-blue-500 cursor-pointer",
                destructive: "bg-red-600 text-white hover:bg-red-700 cursor-pointer",
                outline:
                    "border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 cursor-pointer",
                subtle: "bg-slate-100 text-slate-900 hover:bg-slate-200 cursor-pointer",
                ghost: "bg-transparent hover:bg-slate-100 cursor-pointer",
                link: "bg-transparent underline-offset-4 hover:underline text-slate-900",
            },
            size: {
                sm: "h-8 px-3 text-sm",
                md: "h-10 px-4",
                lg: "h-12 px-6 text-lg",
            },
            full: {
                true: "w-full",
                false: "",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "md",
            full: false,
        },
    }
);

export default function Button({
    className,
    variant,
    size,
    full,
    children,
    ...props
}) {
    return (
        <>
            <button
                className={cn(buttonVariants({ variant, size, full }), className)}
                {...props}
            >
                {children}
            </button>   
        </>
    );
}
