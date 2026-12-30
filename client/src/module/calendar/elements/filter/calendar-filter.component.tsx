"use client";

import { EventTypeChipComponent } from "@/shared/components/chip/event-type-chip";
import { EApplicationEventType } from "@/shared/rest-api/interface";
import { useCalendarFilterService } from "./calendar-filter.service";

const CalendarFilterComponent = () => {
  const thisService = useCalendarFilterService();

  return (
    <div>
      <div className={"flex flex-wrap gap-2 mb-4"}>
        {Object.values(EApplicationEventType).map((type) => {
          const isActive = thisService.selectedTypes.includes(type);

          return (
            <EventTypeChipComponent
              key={type}
              type={type}
              isClickable
              isBg={isActive}
              variant="bordered"
              onClick={() => thisService.handleTypeChangeImmediate(type)}
              onClose={() => thisService.handleTypeChangeImmediate(type)}
              isCloseable={isActive}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CalendarFilterComponent;
