import { z } from 'zod'
import { issueSchema, type CreateIssueInput, type Issue } from './schemas'

const url = (path: string) => new URL(path, window.location.origin).toString()

export async function fetchIssues(): Promise<Issue[]> {
  const res = await fetch(url('/api/issues'))
  if (!res.ok) throw new Error('Не удалось загрузить задачи')
  return z.array(issueSchema).parse(await res.json())
}

export async function createIssue(input: CreateIssueInput): Promise<Issue> {
  const res = await fetch(url('/api/issues'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error('Не удалось создать задачу')
  return issueSchema.parse(await res.json())
}

export async function updateIssue(
  id: string,
  patch: Partial<Pick<Issue, 'status' | 'title' | 'assignee' | 'priority'>>,
): Promise<Issue> {
  const res = await fetch(url(`/api/issues/${id}`), {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  })
  if (!res.ok) throw new Error('Не удалось обновить задачу')
  return issueSchema.parse(await res.json())
}
