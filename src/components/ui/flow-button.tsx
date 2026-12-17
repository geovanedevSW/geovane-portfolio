import type { AnchorHTMLAttributes } from "react";
import { ArrowRightIcon } from "@/components/icons/arrow-right";

type FlowButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  text?: string;
};

export function FlowButton({ text = "Meu CV", className = "", ...props }: FlowButtonProps) {
  return (
    <a className={`flow-button ${className}`} {...props}>
      <ArrowRightIcon className="flow-button-icon flow-button-icon-start" size={16} />
      <span className="flow-button-label">{text}</span>
      <span className="flow-button-fill" aria-hidden="true" />
      <ArrowRightIcon className="flow-button-icon flow-button-icon-end" size={16} />
    </a>
  );
}
