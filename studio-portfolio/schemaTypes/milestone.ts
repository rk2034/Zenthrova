export default {
  name: 'milestone',
  type: 'document',
  title: 'Milestone',
  fields: [
    {
      name: 'role',
      type: 'string',
      title: 'Role / Event Title',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'company',
      type: 'string',
      title: 'Company / Organisation',
    },
    {
      name: 'period',
      type: 'string',
      title: 'Period',
      description: 'e.g. "2024 - Present" or "2023"',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
    },
    {
      name: 'order',
      type: 'number',
      title: 'Display Order',
      description: 'Lower numbers appear first (top of timeline).',
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'role', subtitle: 'period' },
  },
}
