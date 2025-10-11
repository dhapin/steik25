import React from "react";

type TabsButtonProps = {
  id: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
};

const TabsButton = ({ id, label, isActive, onClick }: TabsButtonProps) => {
  return (
    <button
      id={id}
      className={`px-4 py-2 font-semibold ${
        isActive
          ? "border-b-2 border-purple-500 text-purple-500"
          : "text-gray-500 hover:text-purple-500"
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default TabsButton;
