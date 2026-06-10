import type { Payload } from 'payload'

/**
 * Seeds a single admin user with NO tenant assigned.
 *
 * The bug requires a user that does not have a single tenant auto-selected, so
 * that the selected-tenant cookie / `initialValue` is empty on the tenants
 * create view. A brand-new user with zero assigned tenants satisfies this.
 */
export const seed = async (payload: Payload): Promise<void> => {
  const existing = await payload.find({
    collection: 'users',
    limit: 1,
  })

  if (existing.totalDocs > 0) {
    return
  }

  await payload.create({
    collection: 'users',
    data: {
      email: 'demo@payloadcms.com',
      password: 'demo',
    },
  })

  payload.logger.info('Seeded admin user: demo@payloadcms.com / demo')
}
