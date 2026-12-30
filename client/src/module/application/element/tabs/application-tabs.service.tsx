"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { APPLICATION_TABS } from "../../constant";

const DEFAULT_TAB = APPLICATION_TABS[0].id;

const isApplicationTab = (value: string | null): value is string => {
  return APPLICATION_TABS.some((tab) => tab.id === value);
};

export const useApplicationTabsService = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const activeTab = isApplicationTab(tabParam) ? tabParam : DEFAULT_TAB;

  const handleTabChange = (key: string | number) => {
    const nextTab = String(key);

    if (!isApplicationTab(nextTab) || nextTab === activeTab) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", nextTab);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return {
    activeTab,
    handleTabChange,
  };
};
