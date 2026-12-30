"use client";

import { APPLICATION_EVENT_CONFIG } from "@/shared/constant";
import { localizeHref } from "@/paraglide/runtime";
import { useGetCalendarEventsQuery } from "@/shared/rest-api/api/application-events";
import { EApplicationEventType } from "@/shared/rest-api/interface";
import { ERoutes } from "@/shared/routes";
import { getApplicationEventDisplayTitle } from "@/shared/utils";
import type { DatesSetInfo } from "@fullcalendar/react";
import deLocale from "@fullcalendar/react/locales/de";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useMemo } from "react";
import {
  CALENDAR_SHOW_CANCELLED_PARAM,
  getCalendarDateFromRange,
  getCalendarEventStatuses,
  getCalendarRangeFromSearchParams,
  getInclusiveDateRange,
  getShowCancelledFromSearchParams,
} from "../../util/calendar.util";

export const useCalendarGridService = () => {
  const { locale = "en" } = useParams<{ locale: string }>();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const range = getCalendarRangeFromSearchParams(
    searchParams.get("from"),
    searchParams.get("to"),
  );
  const typeParam = searchParams.get("type");
  const type = typeParam
    ? (typeParam.split(",") as EApplicationEventType[])
    : undefined;
  const showCancelled = getShowCancelledFromSearchParams(
    searchParams.get(CALENDAR_SHOW_CANCELLED_PARAM),
  );
  const initialDate = useMemo(
    () => getCalendarDateFromRange(range.from, range.to),
    [],
  );
  const calendarQuery = useGetCalendarEventsQuery({
    from: range.from,
    to: range.to,
    status: getCalendarEventStatuses(showCancelled),
    type,
  });

  const handleDatesSet = (info: DatesSetInfo) => {
    const nextRange = getInclusiveDateRange(info.start, info.end);
    const params = new URLSearchParams(window.location.search);

    if (
      params.get("from") === nextRange.from &&
      params.get("to") === nextRange.to
    ) {
      return;
    }

    params.set("from", nextRange.from);
    params.set("to", nextRange.to);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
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
          title: getApplicationEventDisplayTitle(event.title, event.type),
          start: event.eventDate,
          url: localizeHref(`${ERoutes.APPLICATIONS}/${event.applicationId}`),
          color: eventConfig.color,
          contrastColor: eventConfig.textColor,
          extendedProps: {
            applicationId: event.applicationId,
            company: event.company,
            type: event.type,
            status: event.status,
          },
        },
      ];
    });
  }, [calendarQuery.data]);

  return {
    calendarEvents,
    handleDatesSet,
    initialDate,
    isError: calendarQuery.isError || calendarQuery.data?.success === false,
    isPending: calendarQuery.isPending,
    locale: locale === "de" ? deLocale : "en",
    totalItems: calendarQuery.data?.data?.totalItems ?? 0,
  };
};
