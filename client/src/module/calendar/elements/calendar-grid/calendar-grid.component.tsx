"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import themePlugin from "@fullcalendar/react/themes/monarch";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import { useCalendarGridService } from "./calendar-grid.service";

const CalendarGridComponent = () => {
  const thisService = useCalendarGridService();

  return (
    <FullCalendar
      plugins={[themePlugin, dayGridPlugin]}
      initialView="dayGridMonth"
      locale={thisService.locale}
      colorScheme={thisService.colorScheme}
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
