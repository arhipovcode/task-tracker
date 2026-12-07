import { z } from 'zod'

export const statusSchema = z.enum(['backlog', 'in_progress', 'review', 'done'])
export const prioritySchema = z.enum(['low', 'medium', 'high', 'urgent'])
export const labelSchema = z.enum(['bug', 'feature', 'debt', 'design'])

export const issueSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string().min(1),
  status: statusSchema,
  priority: prioritySchema,
  label: labelSchema,
  assignee: z.string().nullable(),
  updatedAt: z.string(),
})

export const createIssueSchema = z.object({
  title: z.string().trim().min(3, 'Минимум 3 символа').max(120, 'Максимум 120 символов'),
  priority: prioritySchema,
  label: labelSchema,
})

export type Status = z.infer<typeof statusSchema>
export type Issue = z.infer<typeof issueSchema>
export type CreateIssueInput = z.infer<typeof createIssueSchema>
