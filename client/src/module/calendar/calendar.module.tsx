"use client";

import * as m from "@/paraglide/messages";
import { ComingSoonComponent } from "@/shared/components/coming-soon";
import { useCalendarService } from "./calendar.service";

const CalendarModule = () => {
  useCalendarService();

  return (
    <div className="flex flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">{m.calendar_page_title()}</h1>

      <ComingSoonComponent />
    </div>
  );
};

export default CalendarModule;
