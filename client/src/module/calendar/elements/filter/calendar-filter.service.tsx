import { useQuerySearchParams } from "@/pkg/hook/query-search-params.hook";
import { EApplicationEventType } from "@/shared/rest-api/interface";
import { useMemo } from "react";

function parseTypeFilter(searchParams: URLSearchParams): EApplicationEventType[] {
  const type = searchParams.get("type");

  return type ? (type.split(",") as EApplicationEventType[]) : [];
}

export function useCalendarFilterService() {
  const { searchParams, changeQuery } = useQuerySearchParams();

  const selectedTypes = useMemo(
    () => parseTypeFilter(searchParams),
    [searchParams],
  );

  const handleTypeChangeImmediate = (type: EApplicationEventType) => {
    const updated = selectedTypes.includes(type)
      ? selectedTypes.filter((item) => item !== type)
      : [...selectedTypes, type];

    changeQuery([
      {
        name: "type",
        value: updated.length > 0 ? updated.join(",") : undefined,
      },
    ]);
  };

  return {
    selectedTypes,
    handleTypeChangeImmediate,
  };
}
