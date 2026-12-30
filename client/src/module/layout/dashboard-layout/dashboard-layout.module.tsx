import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { FC, ReactNode } from "react";
import { DashboardLayoutService } from "./dashboard-layout.service";
import { HeaderComponent } from "./elements/header";
import { SidebarComponent } from "./elements/sidebar";

// interface
interface IDashboardLayoutModuleProps {
  children: ReactNode;
}

const DashboardLayoutModule: FC<Readonly<IDashboardLayoutModuleProps>> = async (
  props,
) => {
  const { children } = props;
  const thisService = await DashboardLayoutService();

  // return
  return (
    <HydrationBoundary state={dehydrate(thisService.queryClient)}>
      <div className="relative h-dvh w-full overflow-hidden bg-surface">
        <div className="grid h-full min-h-0 w-full grid-cols-1 gap-4 md:grid-cols-[auto_1fr]">
          <SidebarComponent
            variant="static"
            className="hidden md:flex gap-0!"
          />

          <div className="flex min-h-0 flex-col overflow-hidden">
            <HeaderComponent />

            <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          </div>
        </div>

        <SidebarComponent variant="drawer" className="md:hidden" />
      </div>
    </HydrationBoundary>
  );
};

export default DashboardLayoutModule;
