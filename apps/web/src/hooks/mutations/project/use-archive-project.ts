import { useMutation, useQueryClient } from "@tanstack/react-query";
import archiveProject from "@/fetchers/project/archive-project";

function useArchiveProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; workspaceId: string }) =>
      archiveProject(id),
    onSettled: (_data, _error, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: ["projects", workspaceId],
      }),
  });
}

export default useArchiveProject;
