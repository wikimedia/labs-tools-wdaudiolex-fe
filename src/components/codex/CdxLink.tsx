import React from "react";

interface CdxLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export const CdxLink: React.FC<CdxLinkProps> = ({
  href,
  children,
  target,
  rel,
  ...props
}) => {
  const safeRel =
    target === "_blank"
      ? [rel, "noopener", "noreferrer"].filter(Boolean).join(" ")
      : rel;

  return (
    <a className="cdx-link" href={href} target={target} rel={safeRel} {...props}>
      {children}
    </a>
  );
};

export default CdxLink;
