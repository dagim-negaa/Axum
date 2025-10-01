import React from "react";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ text, onClick, href, className }) => {
  if (href) {
    return (
      <a href={href} className={`btn-primary ${className ? className : ""}`}>
        {text}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`btn-primary ${className ? className : ""}`}>
      {text}
    </button>
  );
};

export default Button;
