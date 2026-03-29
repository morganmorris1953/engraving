'use client'

import React from 'react'
import EngravedImage from '../../components/EngravedImage'
import {PatchEvent, set, useFormValue} from 'sanity'

export default function EngravingLayoutInput(props: any) {
  const {value = {}, onChange, document} = props
  //const cloudinaryId = props.document?.cloudinaryId
  //const cloudinaryId = document?.cloudinaryId
  const cloudinaryId = useFormValue(['cloudinaryId']) as string
  const title = useFormValue(['title']) as string

  const handleChange = (field: string, newValue: number | string) => {
    onChange(PatchEvent.from(set({...value, [field]: newValue})))
  }
  console.log('handleChange Example:', {handleChange})
  console.log('DOC:', document)
  console.log('Cloudinary ID:', cloudinaryId)
  console.log('Current Layout Value:', value)
  return (
    <div>
      {/* ✅ LIVE PREVIEW */}
      {cloudinaryId && (
        <div
          style={{
            width: 300,
            height: 300,
            position: 'relative',
            marginBottom: 16,
            border: '1px solid #ddd',
          }}
        >
          <EngravedImage cloudinaryId={cloudinaryId} layout={value} />
        </div>
      )}

      {!cloudinaryId && <div style={{marginBottom: 16}}>Enter a Cloudinary ID above</div>}

      {/* ✅ CONTROLS */}
      <div style={{display: 'grid', gap: 8}}>
        <label>
          X Position (%)
          <input
            type="number"
            value={value.x ?? 0}
            onChange={(e) => handleChange('x', Number(e.target.value))}
          />
        </label>

        <label>
          Y Position (%)
          <input
            type="number"
            value={value.y ?? 0}
            onChange={(e) => handleChange('y', Number(e.target.value))}
          />
        </label>

        <label>
          Font Size
          <input
            type="number"
            value={value.fontSize ?? 40}
            onChange={(e) => handleChange('fontSize', Number(e.target.value))}
          />
        </label>

        <label>
          Color
          <input
            type="text"
            value={value.color ?? 'black'}
            onChange={(e) => handleChange('color', e.target.value)}
          />
        </label>

        <label>
          Rotation
          <input
            type="number"
            value={value.rotation ?? 0}
            onChange={(e) => handleChange('rotation', Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  )
}
