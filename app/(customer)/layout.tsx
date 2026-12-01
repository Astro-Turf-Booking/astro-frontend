import type { ReactNode } from "react";
import { BottomNav } from "../components/bottom-nav";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col [&>main]:flex-1 max-[760px]:pb-[calc(64px+env(safe-area-inset-bottom,0px)+12px)] [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:pb-[calc(52px+env(safe-area-inset-bottom,0px)+12px)]">
      {children}
      <BottomNav />
    </div>
  );
}
