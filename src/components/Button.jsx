import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-[#6C25FF] text-white",
  secondary: "bg-[#CEBAFB] text-[#1D2226]",
  disabled: "bg-[#CBCBCB] text-white cursor-not-allowed",
};

const Button = ({
  children,
  variant = "primary",
  to, 
  onClick,
  className = "",
  disabled = false,
}) => {
  const baseClasses = `
    w-full
    h-[46px]
    rounded-md
    opacity-100
    text-[16px]
    font-medium
    flex
    items-center
    justify-center
    transition
    duration-200
    ${VARIANTS[variant]}
    ${className}
  `;

 
  if (to) {
    return (
      <Link
        to={to}
        className={`${baseClasses} text-center`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

export default Button;
