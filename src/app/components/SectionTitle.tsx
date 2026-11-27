import type { ReactNode } from "react";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="st">
      <h2>{children}</h2>
    </div>
  );
}
