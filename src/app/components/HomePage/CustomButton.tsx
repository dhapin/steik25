import React from "react";
import { useRouter } from "next/navigation";

{
  /* initialize the button props */
}
interface CustomButtonProps {
  label: string;
  className?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  className = "",
}) => {
  const router = useRouter();

  {
    /* function to generate href as same as label, but the spacing in label will be changed to "-" */
  }
  const generateHref = (labelText: string): string => {
    return `/${labelText.replace(/\s+/g, "-")}`;
  };

  {
    /* when button clicked, it will route client to the destined page */
  }
  const handleClick = () => {
    const href = generateHref(label);
    router.push(href);
  };

  return (
    <button
      onClick={handleClick}
      className={`rounded-3xl bg-white hover:bg-gray-100 hover:cursor-pointer transition-colors ${className}`}
    >
      {label}
    </button>
  );
};

export default CustomButton;
