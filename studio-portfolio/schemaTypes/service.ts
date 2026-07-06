export default {
  name: 'service',
  type: 'document',
  title: 'Service',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'iconName',
      type: 'string',
      title: 'Icon Name',
      description: 'One of: "code", "design", "ecommerce"',
      options: {
        list: [
          { title: 'Code / Web Development', value: 'code' },
          { title: 'Design / UI-UX', value: 'design' },
          { title: 'E-Commerce', value: 'ecommerce' },
        ],
      },
    },
    {
      name: 'order',
      type: 'number',
      title: 'Display Order',
      description: 'Lower numbers appear first.',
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
    select: { title: 'title', subtitle: 'iconName' },
  },
}
