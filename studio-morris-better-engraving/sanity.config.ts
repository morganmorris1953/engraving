import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {cloudinaryAssetSourcePlugin} from 'sanity-plugin-cloudinary'

import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'morris-better-engraving',

  projectId: '3uxcgt5w',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    cloudinaryAssetSourcePlugin(), // ← No options here!
  ],

  schema: {
    types: schemaTypes,
  },

  env: {
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: 'morris-better-engraving',
  },
})
