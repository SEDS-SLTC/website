import type { ReactNode } from "react";
import { RedesignShell } from "@/features/redesign";

export default function RedesignLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RedesignShell>{children}</RedesignShell>;
}

