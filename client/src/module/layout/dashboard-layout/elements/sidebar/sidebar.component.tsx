"use client";

import { LogoComponent } from "@/shared/components/logo";
import { cn } from "@/shared/utils/cn";
import { Button, Card, Drawer } from "@heroui/react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ArrowLeftFromLine, ArrowRightFromLine } from "lucide-react";
import { FC } from "react";
import { DASHBOARD_SIDEBAR_ITEMS } from "../../constants/dashboard-layout.constant";
import { SidebarItemComponent } from "./element/sidebar-item";
import { UserButtonComponent } from "./element/user-button";
import { useSidebarService } from "./sidebar.service";

// interfaces
interface ISidebarComponentProps {
  variant: "static" | "drawer";
  className?: string;
}

// component
export const SidebarComponent: FC<ISidebarComponentProps> = (props) => {
  const { variant, className } = props;

  const thisService = useSidebarService();
  const { config } = thisService;

  const sideBarContent = (onNavigate?: () => void) => {
    const isCollapsed = !config?.isSidebarOpen && variant === "static";

    return (
      <>
        <Card
          className={cn(
            "h-full rounded-none bg-background-soft flex flex-col justify-between",
            isCollapsed ? "w-18" : "w-64",
          )}
        >
          <div>
            <div className="flex gap-2 justify-between">
              <LogoComponent isCollapsed={isCollapsed} className="mb-4" />

              <Button
                onClick={thisService.toggleSidebar}
                isIconOnly
                aria-label="Toggle Sidebar"
                className={cn(
                  "rounded-none bg-transparent text-foreground-subtle hover:text-foreground ",
                  isCollapsed ? "cursor-e-resize" : "cursor-w-resize",
                )}
              >
                {isCollapsed ? (
                  <ArrowRightFromLine className="w-4 h-4" />
                ) : (
                  <ArrowLeftFromLine className="w-4 h-4" />
                )}
              </Button>
            </div>

            {DASHBOARD_SIDEBAR_ITEMS.map((item) => (
              <SidebarItemComponent
                key={item.href}
                item={item}
                isCollapsed={isCollapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <UserButtonComponent />
        </Card>
      </>
    );
  };

  return (
    <div className={cn("flex h-full gap-4", className)}>
      <LazyMotion features={domAnimation}>
        {variant === "static" ? (
          <>{sideBarContent()}</>
        ) : (
          <Drawer.Backdrop
            isOpen={thisService.menu}
            onOpenChange={thisService.setMenu}
          >
            <Drawer.Content placement="left">
              <Drawer.Dialog
                aria-label="Navigation"
                className="h-full w-auto rounded-none p-0"
              >
                {sideBarContent(() => thisService.setMenu(false))}
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        )}
      </LazyMotion>
    </div>
  );
};
