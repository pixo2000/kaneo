import { useMutation, useQueryClient } from "@tanstack/react-query";
import unarchiveProject from "@/fetchers/project/unarchive-project";

function useUnarchiveProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; workspaceId: string }) =>
      unarchiveProject(id),
    onSettled: (_data, _error, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: ["projects", workspaceId],
      }),
  });
}

export default useUnarchiveProject;
