import EngravingLayoutInput from '../components/EngravingLayoutInput'

export const productType = {
  name: 'product',
  title: 'Product',
  type: 'document',

  fields: [
    {
      name: 'title',
      title: 'Product Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'School', value: 'school'},
          {title: 'Entertainment', value: 'entertainment'},
          {title: 'Military', value: 'military'},
          {title: 'Commercial', value: 'commercial'},
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'cloudinaryId',
      title: 'Cloudinary Public ID',
      type: 'string',
      description: 'The public ID from Cloudinary (e.g., tumbler_sea_green_cbgzyj)',
      initialValue: 'tumbler_sea_green_cbgzyj',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'basePrice',
      title: 'Base Price',
      type: 'number',
    },
    {
      name: 'engravingLayout',
      title: 'Engraving Layout',
      type: 'object',

      // Custom input UI (your live preview component)
      components: {
        input: EngravingLayoutInput,
      },

      fields: [
        {
          name: 'x',
          title: 'X Position (%)',
          type: 'number',
          initialValue: 0,
          validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
          name: 'y',
          title: 'Y Position (%)',
          type: 'number',
          initialValue: 0,
          validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
          name: 'fontSize',
          title: 'Font Size',
          type: 'number',
          initialValue: 40,
        },
        {
          name: 'color',
          title: 'Text Color',
          type: 'string',
          initialValue: 'black',
        },
        {
          name: 'rotation',
          title: 'Rotation (degrees)',
          type: 'number',
          initialValue: 0,
        },
      ],
    },
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'cloudinaryId',
    },
    prepare(selection: any) {
      return {
        title: selection.title,
        subtitle: selection.subtitle,
      }
    },
  },
}
