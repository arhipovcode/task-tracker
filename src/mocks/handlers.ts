import { delay, http, HttpResponse } from 'msw'
import { createIssueSchema, type Issue } from '@/shared/api/schemas'

export const mockConfig = { latency: 300, failureRate: 0 }

function seed(): Issue[] {
  const now = new Date().toISOString()
  return [
    {
      id: '1',
      key: 'WEB-141',
      title: 'Экспорт доски в CSV',
      status: 'backlog',
      priority: 'medium',
      label: 'feature',
      assignee: 'АК',
      updatedAt: now,
    },
    {
      id: '2',
      key: 'WEB-128',
      title: 'Перетаскивание карточек между колонками',
      status: 'in_progress',
      priority: 'high',
      label: 'feature',
      assignee: 'АК',
      updatedAt: now,
    },
    {
      id: '3',
      key: 'WEB-131',
      title: 'Карточка пропадает после обновления страницы',
      status: 'in_progress',
      priority: 'urgent',
      label: 'bug',
      assignee: 'ИП',
      updatedAt: now,
    },
    {
      id: '4',
      key: 'WEB-124',
      title: 'Оптимистичное создание задачи',
      status: 'review',
      priority: 'high',
      label: 'feature',
      assignee: 'АК',
      updatedAt: now,
    },
    {
      id: '5',
      key: 'WEB-115',
      title: 'Страница входа и сессии',
      status: 'done',
      priority: 'medium',
      label: 'feature',
      assignee: 'МС',
      updatedAt: now,
    },
  ]
}

let issues: Issue[] = seed()
export const resetDb = () => {
  issues = seed()
}

const maybeFail = () =>
  Math.random() < mockConfig.failureRate
    ? HttpResponse.json({ message: 'Случайная ошибка' }, { status: 500 })
    : null

export const handlers = [
  http.get('*/api/issues', async () => {
    await delay(mockConfig.latency)
    return HttpResponse.json(issues)
  }),
  http.post('*/api/issues', async ({ request }) => {
    await delay(mockConfig.latency)
    const body = createIssueSchema.parse(await request.json())
    const issue: Issue = {
      id: crypto.randomUUID(),
      key: `WEB-${200 + issues.length}`,
      ...body,
      status: 'backlog',
      assignee: null,
      updatedAt: new Date().toISOString(),
    }
    issues = [issue, ...issues]
    return HttpResponse.json(issue, { status: 201 })
  }),
  http.patch('*/api/issues/:id', async ({ params, request }) => {
    await delay(mockConfig.latency)
    const failure = maybeFail()
    if (failure) return failure
    const patch = (await request.json()) as Partial<Issue>
    const current = issues.find((i) => i.id === params.id)
    if (!current) return HttpResponse.json({ message: 'Не найдено' }, { status: 404 })
    const updated = { ...current, ...patch, updatedAt: new Date().toISOString() }
    issues = issues.map((i) => (i.id === updated.id ? updated : i))
    return HttpResponse.json(updated)
  }),
]
