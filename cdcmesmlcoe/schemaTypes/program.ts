import { defineType, defineField } from 'sanity'

export const programType = defineType({
  name: 'program',
  title: 'Program',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Program Name', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'icon', title: 'Icon (emoji or name)', type: 'string' }),
    defineField({ name: 'link', title: 'Learn More Link', type: 'url' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
})
