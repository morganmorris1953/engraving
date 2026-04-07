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
          initialValue: 50,
          validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
          name: 'y',
          title: 'Y Position (%)',
          type: 'number',
          initialValue: 50,
          validation: (Rule: any) => Rule.min(0).max(100),
        },
        {
          name: 'fontSize',
          title: 'Font Size',
          type: 'number',
          initialValue: 40,
        },
        {
          name: 'text',
          title: 'Preview Company Text',
          type: 'string',
          initialValue: 'product.ts - Company Name',
        },
        {
          name: 'fontFamily',
          title: 'Font Family',
          type: 'string',
          initialValue: 'Arial',
        },
        {
          name: 'color',
          title: 'Text Color',
          type: 'string',
          initialValue: '#000000',
        },
        {
          name: 'rotation',
          title: 'Rotation (degrees)',
          type: 'number',
          initialValue: 0,
        },
        {
          name: 'alignment',
          title: 'Text Alignment',
          type: 'string',
          initialValue: 'center',
          options: {
            list: [
              {title: 'Left', value: 'left'},
              {title: 'Center', value: 'center'},
              {title: 'Right', value: 'right'},
            ],
          },
        },
        {
          name: 'overlays',
          title: 'Engraving Overlays',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {name: 'text', title: 'Text', type: 'string'},
                {name: 'x', title: 'X Position (%)', type: 'number'},
                {name: 'y', title: 'Y Position (%)', type: 'number'},
                {name: 'fontSize', title: 'Font Size (px)', type: 'number'},
                {name: 'fontFamily', title: 'Font Family', type: 'string', initialValue: 'Arial'},
                {name: 'color', title: 'Color', type: 'string', initialValue: '#000000'},
                {name: 'rotation', title: 'Rotation (degrees)', type: 'number', initialValue: 0},
                {
                  name: 'alignment',
                  title: 'Text Alignment',
                  type: 'string',
                  initialValue: 'center',
                  options: {
                    list: [
                      {title: 'Left', value: 'left'},
                      {title: 'Center', value: 'center'},
                      {title: 'Right', value: 'right'},
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'overlays',
      title: 'Product.ts -Text Overlays',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              type: 'string',
              title: 'Text',
            },
            {
              name: 'x',
              type: 'number',
              title: 'X Position (%)',
            },
            {
              name: 'y',
              type: 'number',
              title: 'Y Position (%)',
            },
            {
              name: 'fontSize',
              type: 'number',
              title: 'Font Size (px)',
            },
            {
              name: 'fontFamily',
              type: 'string',
              title: 'Font Family',
              initialValue: 'Arial',
            },
            {
              name: 'color',
              type: 'string',
              title: 'Color',
              initialValue: '#000000',
            },
            {
              name: 'rotation',
              type: 'number',
              title: 'Rotation (degrees)',
            },
            {
              name: 'alignment',
              type: 'string',
              title: 'Text Alignment',
              initialValue: 'center',
              options: {
                list: [
                  {title: 'Left', value: 'left'},
                  {title: 'Center', value: 'center'},
                  {title: 'Right', value: 'right'},
                ],
              },
            },
          ],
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
