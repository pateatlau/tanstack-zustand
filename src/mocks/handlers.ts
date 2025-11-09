import { http, HttpResponse, graphql } from 'msw'

export const handlers = [
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url)
    const q = url.searchParams.get('q')?.toLowerCase() ?? ''
    const users = [
      { id: '1', name: 'Ada Lovelace', email: 'ada@example.com', role: 'admin' },
      { id: '2', name: 'Linus Torvalds', email: 'linus@example.com', role: 'user' },
      { id: '3', name: 'Grace Hopper', email: 'grace@example.com', role: 'user' },
    ].filter(u => u.name.toLowerCase().includes(q))
    return HttpResponse.json(users)
  }),

  http.patch('/api/users/:id', async ({ params, request }) => {
    const body = await request.json()
    return HttpResponse.json({
      id: params.id as string,
      name: body.name ?? 'User',
      email: 'mock@example.com',
      role: 'user',
    })
  }),

  graphql.query('GetAnalytics', () => {
    return HttpResponse.json({
      data: { stats: { totalUsers: 1234, revenue: 98765 } }
    })
  }),
]
