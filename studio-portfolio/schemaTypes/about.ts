export default {
  name: 'about',
  type: 'document',
  title: 'About',
  // Only one "about" document should exist — enforce with __experimental_actions
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'tagline',
      type: 'string',
      title: 'Tagline',
      description: 'Small label above the heading (e.g. "About Us")',
    },
    {
      name: 'heading',
      type: 'string',
      title: 'Heading',
      description: 'Main section heading',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'body',
      type: 'array',
      title: 'Body Text',
      of: [{ type: 'block' }],
    },
    {
      name: 'frontendSkills',
      type: 'array',
      title: 'Frontend Skills',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
    {
      name: 'backendSkills',
      type: 'array',
      title: 'Backend & Database Skills',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
    {
      name: 'toolSkills',
      type: 'array',
      title: 'Design & Tool Skills',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
  ],
  preview: {
    select: { title: 'heading' },
  },
}
