import { eventTypeLabelMap } from "@/shared/constant";
import { EApplicationEventType } from "@/shared/rest-api/interface";

export const getApplicationEventDisplayTitle = (
  title: string | null | undefined,
  type: EApplicationEventType,
) => {
  const trimmedTitle = title?.trim();

  return trimmedTitle || eventTypeLabelMap[type]();
};
