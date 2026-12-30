import { EApplicationEventStatus } from "@/shared/rest-api/interface";

export const CALENDAR_SHOW_CANCELLED_PARAM = "cancelled";

export const getShowCancelledFromSearchParams = (value: string | null) =>
  value === "true";

export const getCalendarEventStatuses = (showCancelled: boolean) =>
  showCancelled
    ? [
        EApplicationEventStatus.SCHEDULED,
        EApplicationEventStatus.COMPLETED,
        EApplicationEventStatus.CANCELLED,
      ]
    : [EApplicationEventStatus.SCHEDULED, EApplicationEventStatus.COMPLETED];

export const getCurrentMonthRange = () => {
  const now = new Date();

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return {
    from: start.toISOString(),
    to: end.toISOString(),
  };
};

export const getInclusiveDateRange = (start: Date, end: Date) => {
  return {
    from: start.toISOString(),
    to: new Date(end.getTime() - 1).toISOString(),
  };
};

const isValidDate = (value: string) => !Number.isNaN(new Date(value).getTime());

export const getCalendarRangeFromSearchParams = (
  from: string | null,
  to: string | null,
) => {
  if (!from || !to || !isValidDate(from) || !isValidDate(to)) {
    return getCurrentMonthRange();
  }

  const fromDate = new Date(from);
  const toDate = new Date(to);

  if (fromDate > toDate) {
    return getCurrentMonthRange();
  }

  return {
    from: fromDate.toISOString(),
    to: toDate.toISOString(),
  };
};

export const getCalendarDateFromRange = (from: string, to: string) => {
  const fromMs = new Date(from).getTime();
  const toMs = new Date(to).getTime();

  return new Date((fromMs + toMs) / 2);
};
