"use client";

import * as m from "@/paraglide/messages";
import { Suspense } from "react";
import { CalendarGridComponent } from "./elements/calendar-grid";
import { CalendarFilterComponent } from "./elements/filter";

const CalendarModule = () => {
  return (
    <div className="flex flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">{m.calendar_page_title()}</h1>

      <Suspense>
        <CalendarFilterComponent />

        <CalendarGridComponent />
      </Suspense>
    </div>
  );
};

export default CalendarModule;
