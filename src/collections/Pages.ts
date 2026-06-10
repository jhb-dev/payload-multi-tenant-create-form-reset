import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      // Same validation as the Tenants `slug` field, so the contrasting
      // (correct) behavior can be observed on a normal tenant-scoped collection:
      // here a failed validation preserves the entered values.
      name: 'slug',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) => {
        if (typeof value === 'string' && /^[a-z0-9-]+$/.test(value)) {
          return true
        }
        return 'Slug must contain only lowercase letters, numbers and hyphens.'
      },
    },
  ],
}
