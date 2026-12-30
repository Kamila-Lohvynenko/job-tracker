import { useApplicationStore } from "@/module/application/application.store";
import { IApplicationEventDto } from "@/shared/rest-api/interface";
import { getApplicationEventDisplayTitle } from "@/shared/utils";

export const ApplicationEventsListCardService = (
  applicationEvent: IApplicationEventDto,
) => {
  const handleApplicationStore = useApplicationStore(
    (state) => state.handleApplicationStore,
  );

  const openEditModal = () => {
    handleApplicationStore({
      isEventModalOpen: true,
      eventToEdit: applicationEvent,
    });
  };

  const openDeleteModal = () => {
    handleApplicationStore({
      eventToDelete: applicationEvent,
    });
  };

  return {
    openEditModal,
    openDeleteModal,
    typeLabel: getApplicationEventDisplayTitle(
      applicationEvent.title,
      applicationEvent.type,
    ),
  };
};
