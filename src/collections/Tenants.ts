import type { CollectionConfig } from 'payload'

export const Tenants: CollectionConfig = {
  slug: 'tenants',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      // A field with a custom `validate` that rejects certain values.
      // Enter something like "Invalid Slug!" to fail validation on submit.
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
