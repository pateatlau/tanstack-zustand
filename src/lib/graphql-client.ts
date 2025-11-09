import { GraphQLClient, RequestDocument } from 'graphql-request'
import type { AppError } from '@/types/error'

export const gqlClient = new GraphQLClient(
  import.meta.env.VITE_GRAPHQL_URL ?? '/api/graphql',
  {
    requestMiddleware: (req) => {
      const token = sessionStorage.getItem('token')
      if (token) req.headers.set('Authorization', `Bearer ${token}`)
      return req
    },
  }
)

export async function gqlQuery<T>(
  query: RequestDocument,
  variables?: Record<string, unknown>
): Promise<T> {
  try {
    return await gqlClient.request<T>(query, variables)
  } catch (e: unknown) {
    const appErr: AppError = {
      status: 0,
      message: e instanceof Error ? e.message : 'GraphQL request failed',
      details: e,
    }
    throw appErr
  }
}
