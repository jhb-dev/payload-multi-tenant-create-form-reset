import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Tenants } from './collections/Tenants'
import { Pages } from './collections/Pages'
import { seed } from './seed'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Tenants, Pages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  onInit: async (payload) => {
    await seed(payload)
  },
  plugins: [
    multiTenantPlugin({
      // `tenants` is the default tenants collection slug. This collection is the
      // only one where the plugin mounts `WatchTenantCollection`, which is the
      // component responsible for the bug.
      collections: {
        pages: {},
      },
      // Give every user access to all tenants so there is no single tenant
      // auto-selected. This keeps the selected-tenant cookie / `initialValue`
      // empty, which is one of the conditions for the bug.
      userHasAccessToAllTenants: () => true,
    }),
  ],
})
