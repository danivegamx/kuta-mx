import "./styles.sass";

interface ButtonProps {
  title: string;
  variant?: "outlined" | "filled" | "blueOutline" | "blueLink";
  link?: string;
  onClick?: () => void;
  fullWidth?: boolean;
}

const buttonStyles = {
  outlined:
    "w-full bg-white text-purple border border-purple py-2 px-5 hover:bg-purple hover:text-white justify-center",
  filled: "bg-purple text-white py-2 px-5 hover:bg-violet-950",
  blueOutline:
    "text-blue border border-blue py-2 px-5 hover:bg-blue hover:text-white",
  blueLink: "text-blue font-medium",
};

export default function Button({
  title,
  variant = "filled",
  link,
  fullWidth = false,
  onClick,
}: ButtonProps) {
  return (
    <>
      {link ? (
        <a
          className={` text-base font-medium flex items-center align-middle rounded-lg ${buttonStyles[variant]} ${fullWidth ? "w-full justify-center" : "w-fit"}`}
          href={link}
        >
          {title}
        </a>
      ) : (
        <button onClick={onClick} className="w-full">
          {title}
        </button>
      )}
    </>
  );
}
