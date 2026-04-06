import {defineField, defineType} from 'sanity'

export const postType = defineType({
    name: 'post',
    title: 'Post',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (Rule) => Rule.required().min(5).max(100),
        }),

        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'publishedAt',
            title: 'Published At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3,
            description: 'Short summary used for cards, previews, and SEO.',
            validation: (Rule) => Rule.max(200),
        }),

        defineField({
            name: 'featuredImage',
            title: 'Featured Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                defineField({
                    name: 'alt',
                    title: 'Alt Text',
                    type: 'string',
                    validation: (Rule) => Rule.max(150),
                }),
            ],
        }),

        defineField({
            name: 'category',
            title: 'Category',
            type: 'reference',
            to: [{type: 'category'}],
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'body',
            title: 'Body',
            type: 'array',
            of: [
                {type: 'block'},
                {
                    type: 'object',
                    name: 'blockquoteWithCite',
                    title: 'Blockquote with Citation',
                    fields: [
                        defineField({
                            name: 'text',
                            title: 'Quote',
                            type: 'text',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'cite',
                            title: 'Source URL',
                            type: 'url',
                        }),
                        defineField({
                            name: 'citeLabel',
                            title: 'Source Label',
                            type: 'string',
                            description: 'e.g. "Billboard", "Rolling Stone"',
                        }),
                    ],
                    preview: {
                        select: {title: 'text'},
                        prepare: ({title}: {title: string}) => ({title: `❝ ${title}`}),
                    },
                },
                {
                    type: 'image',
                    options: {hotspot: true},
                    fields: [
                        defineField({
                            name: 'alt',
                            title: 'Alt Text',
                            type: 'string',
                            validation: (Rule) => Rule.max(150),
                        }),
                        defineField({
                            name: 'caption',
                            title: 'Caption',
                            type: 'string',
                            validation: (Rule) => Rule.max(200),
                        }),
                    ],
                },
            ],
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'seoTitle',
            title: 'SEO Title',
            type: 'string',
            description: 'Recommended: 50–60 characters.',
            validation: (Rule) => Rule.max(60),
        }),

        defineField({
            name: 'metaDescription',
            title: 'Meta Description',
            type: 'text',
            rows: 3,
            description: 'Recommended: 140–160 characters.',
            validation: (Rule) => Rule.max(160),
        }),

        defineField({
            name: 'canonicalUrl',
            title: 'Canonical URL',
            type: 'url',
        }),

        defineField({
            name: 'ogImage',
            title: 'Open Graph Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                defineField({
                    name: 'alt',
                    title: 'Alt Text',
                    type: 'string',
                    validation: (Rule) => Rule.max(150),
                }),
            ],
        }),

        defineField({
            name: 'noindex',
            title: 'No Index',
            type: 'boolean',
            initialValue: false,
            description: 'Prevent search engines from indexing this post.',
        }),
    ],

    preview: {
        select: {
            title: 'title',
            subtitle: 'publishedAt',
            media: 'featuredImage',
        },
        prepare(selection) {
            const {title, subtitle, media} = selection
            return {
                title,
                subtitle: subtitle
                    ? new Date(subtitle).toLocaleDateString()
                    : 'Unpublished',
                media,
            }
        },
    },

    orderings: [
        {
            title: 'Published Date, New',
            name: 'publishedAtDesc',
            by: [{field: 'publishedAt', direction: 'desc'}],
        },
        {
            title: 'Published Date, Old',
            name: 'publishedAtAsc',
            by: [{field: 'publishedAt', direction: 'asc'}],
        },
        {
            title: 'Title',
            name: 'titleAsc',
            by: [{field: 'title', direction: 'asc'}],
        },
    ],
})