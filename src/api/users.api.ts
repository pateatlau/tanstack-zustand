import { z } from 'zod'
import { getValidated } from '@/lib/http'

export const UserDto = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.enum(['admin', 'user']),
})
const UsersDto = z.array(UserDto)
export type User = z.infer<typeof UserDto>

function mapUserDto(dto: z.infer<typeof UserDto>): User {
  return dto
}

export async function fetchUsers(
  filter?: string,
  signal?: AbortSignal
): Promise<User[]> {
  const raw = await getValidated('/users', UsersDto, {
    signal,
    params: filter ? { q: filter } : {},
  })
  return raw.map(mapUserDto)
}
