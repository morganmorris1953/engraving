export const companyType = {
  name: 'company',
  title: 'Company',
  type: 'document',
  fields: [
    {
      name: 'name', // Must be exactly 'name'
      title: 'company.ts - Company Name',
      type: 'string',
    },
    {
      name: 'slug', // Must be exactly 'slug'
      title: 'URL Slug',
      type: 'slug',
      options: {source: 'name'},
    },
    {
      name: 'targetCategories', // This matches your new array field
      title: 'Target Categories',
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
    },
  ],
}
