import { z } from 'zod'
import { gql } from 'graphql-request'
import { gqlQuery } from '@/lib/graphql-client'

const StatsDto = z.object({
  totalUsers: z.number().nonnegative(),
  revenue: z.number(),
})
export type Stats = z.infer<typeof StatsDto>

const GET_ANALYTICS = gql/* GraphQL */`
  query GetAnalytics {
    stats { totalUsers revenue }
  }
`

export async function fetchAnalytics(): Promise<Stats> {
  const result = await gqlQuery<{ stats: unknown }>(GET_ANALYTICS)
  return StatsDto.parse(result.stats)
}
