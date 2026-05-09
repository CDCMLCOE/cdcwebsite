import { defineType, defineField } from 'sanity'

export const socialLinkType = defineType({
  name: 'socialLink',
  title: 'Social Link',
  type: 'document',
  fields: [
    defineField({ name: 'platform', title: 'Platform', type: 'string', options: { list: ['linkedin', 'instagram', 'twitter', 'facebook', 'youtube', 'website'] } }),
    defineField({ name: 'url', title: 'URL', type: 'url' }),
    defineField({ name: 'isFooter', title: 'Show in Footer', type: 'boolean', initialValue: true }),
  ],
})
