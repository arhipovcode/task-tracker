import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createIssue, fetchIssues } from '@/shared/api/issues'

export const issuesKey = ['issues'] as const

export const issuesQuery = queryOptions({ queryKey: issuesKey, queryFn: fetchIssues })

export const useIssues = () => useQuery(issuesQuery)

export function useCreateIssue() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createIssue,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: issuesKey }),
  })
}
