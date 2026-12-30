"use client";

import * as m from "@/paraglide/messages";
import { Suspense } from "react";
import { CalendarGridComponent } from "./elements/calendar-grid";

const CalendarModule = () => {
  return (
    <div className="flex flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">{m.calendar_page_title()}</h1>

      <Suspense>
        <CalendarGridComponent />
      </Suspense>
    </div>
  );
};

export default CalendarModule;
