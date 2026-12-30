"use client";

import { EApplicationEventStatus } from "@/shared/rest-api/interface";
import { cn } from "@/shared/utils";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import themePlugin from "@fullcalendar/react/themes/monarch";
import type { EventDisplayInfo } from "@fullcalendar/react";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import { useCalendarGridService } from "./calendar-grid.service";
import "./calendar-grid.css";

const renderEventContent = (eventInfo: EventDisplayInfo) => {
  const company = eventInfo.event.extendedProps.company as string | undefined;
  const isCancelled =
    eventInfo.event.extendedProps.status === EApplicationEventStatus.CANCELLED;

  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden px-1 leading-tight",
        isCancelled && "line-through opacity-70",
      )}
    >
      <div className="truncate text-xs font-medium">{eventInfo.event.title}</div>

      {company && <div className="truncate text-[10px] opacity-80">{company}</div>}
    </div>
  );
};

const CalendarGridComponent = () => {
  const thisService = useCalendarGridService();

  return (
    <FullCalendar
      plugins={[themePlugin, dayGridPlugin]}
      initialView="dayGridMonth"
      initialDate={thisService.initialDate}
      locale={thisService.locale}
      events={thisService.calendarEvents}
      displayEventTime={false}
      eventContent={renderEventContent}
      headerToolbar={{
        start: "prev,next today",
        center: "title",
        end: "",
      }}
      height="auto"
      datesSet={thisService.handleDatesSet}
    />
  );
};

export default CalendarGridComponent;
