import { useIssues } from '@/features/issues/queries'

export function BoardPage() {
  const { data, isPending, isError } = useIssues()

  if (isPending) return <p>Загрузка…</p>
  if (isError) return <p>Не удалось загрузить задачи</p>

  return (
    <ul>
      {data.map((issue) => (
        <li key={issue.id}>
          {issue.key}: {issue.title}
        </li>
      ))}
    </ul>
  )
}
