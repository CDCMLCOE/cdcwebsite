import { defineType, defineField } from 'sanity'

export const statType = defineType({
  name: 'stat',
  title: 'Stat',
  type: 'document',
  fields: [
    defineField({ name: 'value', title: 'Value (e.g. "500+")', type: 'string' }),
    defineField({ name: 'label', title: 'Label (e.g. "Placed Students")', type: 'string' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
})
