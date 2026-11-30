import * as React from "react";

export interface NavIconProps extends React.SVGAttributes<SVGSVGElement> {}

function svg(props: NavIconProps, children: React.ReactNode) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const ChevronLeftIcon = (p: NavIconProps) => svg(p, <path d="m15 18-6-6 6-6" />);
export const ChevronRightIcon = (p: NavIconProps) => svg(p, <path d="m9 18 6-6-6-6" />);
export const ChevronUpIcon = (p: NavIconProps) => svg(p, <path d="m18 15-6-6-6 6" />);
export const ChevronsLeftIcon = (p: NavIconProps) => svg(p, <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />);
export const ChevronsRightIcon = (p: NavIconProps) => svg(p, <path d="m6 17 5-5-5-5M13 17l5-5-5-5" />);
export const MenuIcon = (p: NavIconProps) => svg(p, <path d="M4 7h16M4 12h16M4 17h16" />);
export const PlusIcon = (p: NavIconProps) => svg(p, <path d="M12 5v14M5 12h14" />);
export const MoreIcon = (p: NavIconProps) => svg(p, <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth={3} />);
export const FolderIcon = (p: NavIconProps) => svg(p, <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />);
export const FileIcon = (p: NavIconProps) => svg(p, <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></>);
export const LoaderIcon = (p: NavIconProps) => svg(p, <path d="M12 3a9 9 0 1 0 9 9" />);
