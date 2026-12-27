"use client";

import { APPLICATION_EVENT_CONFIG } from "@/shared/constant";
import { localizeHref } from "@/paraglide/runtime";
import { useGetCalendarEventsQuery } from "@/shared/rest-api/api/application-events";
import { EApplicationEventStatus } from "@/shared/rest-api/interface";
import { ERoutes } from "@/shared/routes";
import type { DatesSetInfo } from "@fullcalendar/react";
import deLocale from "@fullcalendar/react/locales/de";
import { useTheme } from "next-themes";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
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

  const calendarEvents = useMemo(() => {
    const events = calendarQuery.data?.data?.items ?? [];

    return events.flatMap((event) => {
      if (!event.eventDate) {
        return [];
      }

      const eventConfig = APPLICATION_EVENT_CONFIG[event.type];

      return [
        {
          id: event.id,
          title: event.title,
          start: event.eventDate,
          url: localizeHref(`${ERoutes.APPLICATIONS}/${event.applicationId}`),
          color: eventConfig.color,
          contrastColor: eventConfig.textColor,
          extendedProps: {
            applicationId: event.applicationId,
            company: event.company,
            type: event.type,
          },
        },
      ];
    });
  }, [calendarQuery.data]);

  return {
    calendarEvents,
    colorScheme: resolvedTheme === "light" ? "light" : "dark",
    handleDatesSet,
    isError: calendarQuery.isError || calendarQuery.data?.success === false,
    isPending: calendarQuery.isPending,
    locale: locale === "de" ? deLocale : "en",
    totalItems: calendarQuery.data?.data?.totalItems ?? 0,
  };
};
