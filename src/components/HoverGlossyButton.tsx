import type React from "react";
import { HoverBorderGradient } from "./ui/hover-border-gradient";

interface HoverGlossyButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  icon: React.ComponentType<
    React.SVGProps<SVGSVGElement> & { className?: string }
  >;
  className?: string;
}

export const HoverGlossyButton: React.FC<HoverGlossyButtonProps> = ({
  text,
  icon: Icon,
  className,
  ...buttonProps
}) => {
  return (
    <HoverBorderGradient
      containerClassName="rounded-full"
      as="button"
      className={` bg-black text-white  flex items-center space-x-2.5 ${
        className || ""
      }`}
      {...buttonProps}
    >
      <Icon className="h-4 w-4" />
      <span>{text}</span>
    </HoverBorderGradient>
  );
};
