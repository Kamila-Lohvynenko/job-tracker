"use client";

import { useGetCalendarEventsQuery } from "@/shared/rest-api/api/application-events";
import { EApplicationEventStatus } from "@/shared/rest-api/interface";
import type { DatesSetInfo } from "@fullcalendar/react";
import deLocale from "@fullcalendar/react/locales/de";
import { useTheme } from "next-themes";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getCurrentMonthRange,
  getInclusiveDateRange,
} from "../../util/calendar.util";

const CALENDAR_EVENT_STATUSES = [
  EApplicationEventStatus.SCHEDULED,
  EApplicationEventStatus.COMPLETED,
];

export const useCalendarGridService = () => {
  const { locale = "en" } = useParams<{ locale: string }>();
  const { resolvedTheme } = useTheme();
  const [range, setRange] = useState(getCurrentMonthRange);
  const calendarQuery = useGetCalendarEventsQuery({
    from: range.from,
    to: range.to,
    status: CALENDAR_EVENT_STATUSES,
  });

  const handleDatesSet = (info: DatesSetInfo) => {
    const nextRange = getInclusiveDateRange(info.start, info.end);

    setRange((currentRange) => {
      if (
        currentRange.from === nextRange.from &&
        currentRange.to === nextRange.to
      ) {
        return currentRange;
      }

      return nextRange;
    });
  };

  useEffect(() => {
    if (!calendarQuery.data) {
      return;
    }

    console.log("calendar events", calendarQuery.data);
  }, [calendarQuery.data]);

  return {
    colorScheme: resolvedTheme === "light" ? "light" : "dark",
    events: calendarQuery.data?.data?.items ?? [],
    handleDatesSet,
    isError: calendarQuery.isError || calendarQuery.data?.success === false,
    isPending: calendarQuery.isPending,
    locale: locale === "de" ? deLocale : "en",
    totalItems: calendarQuery.data?.data?.totalItems ?? 0,
  };
};
