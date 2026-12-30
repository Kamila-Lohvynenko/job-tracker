"use client";

import * as m from "@/paraglide/messages";
import { EventTypeChipComponent } from "@/shared/components/chip/event-type-chip";
import { EApplicationEventType } from "@/shared/rest-api/interface";
import { Switch } from "@heroui/react";
import { useCalendarFilterService } from "./calendar-filter.service";

const CalendarFilterComponent = () => {
  const thisService = useCalendarFilterService();

  return (
    <div className="mb-4 flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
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

      <Switch
        isSelected={thisService.showCancelled}
        onChange={thisService.handleShowCancelledChange}
      >
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>

        <Switch.Content className="text-sm font-medium">
          {m.calendar_show_cancelled()}
        </Switch.Content>
      </Switch>
    </div>
  );
};

export default CalendarFilterComponent;
