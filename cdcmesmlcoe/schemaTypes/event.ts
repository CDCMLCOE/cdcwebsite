import { defineType, defineField } from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Event Title', type: 'string' }),
    defineField({ name: 'date', title: 'Event Date', type: 'datetime' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'image', title: 'Event Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'isPast', title: 'Past Event', type: 'boolean', initialValue: false }),
  ],
})
