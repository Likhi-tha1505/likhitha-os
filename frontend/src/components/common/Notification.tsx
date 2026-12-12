import type { ReactNode } from "react";

export function Notification({
  children,
  role = "status",
}: {
  children: ReactNode;
  role?: "status" | "alert";
}) {
  return (
    <div className="ui-notification" role={role}>
      {children}
    </div>
  );
}
