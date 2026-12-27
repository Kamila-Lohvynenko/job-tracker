"use client";

import { useGetCalendarEventsQuery } from "@/shared/rest-api/api/application-events";
import { EApplicationEventStatus } from "@/shared/rest-api/interface";
import { useEffect } from "react";
import { getCurrentMonthRange } from "./util/calendar.util";

const CALENDAR_EVENT_STATUSES = [
  EApplicationEventStatus.SCHEDULED,
  EApplicationEventStatus.COMPLETED,
];

export const useCalendarService = () => {
  const range = getCurrentMonthRange();
  const calendarQuery = useGetCalendarEventsQuery({
    from: range.from,
    to: range.to,
    status: CALENDAR_EVENT_STATUSES,
  });

  useEffect(() => {
    if (!calendarQuery.data) {
      return;
    }

    console.log("calendar events", calendarQuery.data);
  }, [calendarQuery.data]);

  return {
    events: calendarQuery.data?.data?.items ?? [],
    isError: calendarQuery.isError || calendarQuery.data?.success === false,
    isPending: calendarQuery.isPending,
    totalItems: calendarQuery.data?.data?.totalItems ?? 0,
  };
};
