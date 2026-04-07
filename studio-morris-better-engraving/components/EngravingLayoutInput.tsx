'use client'

import React from 'react'
import EngravedImage from '../../components/EngravedImage'
import {PatchEvent, set, useFormValue} from 'sanity'

export default function EngravingLayoutInput(props: any) {
  const {value = {}, onChange} = props
  const cloudinaryId = useFormValue(['cloudinaryId']) as string

  const overlay = {
    text: value?.text ?? 'Company Name',
    x: value?.x ?? 50,
    y: value?.y ?? 50,
    fontSize: value?.fontSize ?? 24,
    color: value?.color ?? '#000000',
    fontFamily: value?.fontFamily ?? 'Arial',
    fontWeight: value?.fontWeight ?? 'bold',
    rotation: value?.rotation ?? 0,
    alignment: value?.alignment ?? 'center',

    boxWidth: value?.boxWidth ?? 200,
    boxHeight: value?.boxHeight ?? 80,
  }

  const updateField = (field: string, val: any) => {
    onChange(PatchEvent.from(set({...value, [field]: val})))
  }

  return (
    <div style={{padding: 16}}>
      {cloudinaryId && (
        <div
          style={{
            width: 400,
            position: 'relative',
            marginBottom: 20,
          }}
        >
          {/* ✅ REAL RENDER */}
          <EngravedImage cloudinaryId={cloudinaryId} overlays={[overlay]} />

          {/* ✅ RED DASHED BOX (SANITY ONLY) */}
          <div
            style={{
              position: 'absolute',
              left: `${overlay.x}%`,
              top: `${100 - overlay.y}%`,
              transform: 'translate(-50%, -50%)',

              width: overlay.boxWidth,
              height: overlay.boxHeight,

              border: '2px dashed red',
              background: 'rgba(255,0,0,0.05)',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}

      {/* ===================== */}
      {/* CONTROLS */}
      {/* ===================== */}

      <div>
        <label>Text</label>
        <input
          type="text"
          value={overlay.text}
          onChange={(e) => updateField('text', e.target.value)}
        />
      </div>

      <div>
        <label>X: {overlay.x.toFixed(1)}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={overlay.x}
          onChange={(e) => updateField('x', Number(e.target.value))}
        />
      </div>

      <div>
        <label>Y: {overlay.y.toFixed(1)}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={overlay.y}
          onChange={(e) => updateField('y', Number(e.target.value))}
        />
      </div>

      <div>
        <label>Box Width: {overlay.boxWidth}px</label>
        <input
          type="range"
          min="50"
          max="400"
          value={overlay.boxWidth}
          onChange={(e) => updateField('boxWidth', Number(e.target.value))}
        />
      </div>

      <div>
        <label>Box Height: {overlay.boxHeight}px</label>
        <input
          type="range"
          min="20"
          max="300"
          value={overlay.boxHeight}
          onChange={(e) => updateField('boxHeight', Number(e.target.value))}
        />
      </div>

      <div>
        <label>Font Size: {overlay.fontSize}px</label>
        <input
          type="range"
          min="10"
          max="80"
          value={overlay.fontSize}
          onChange={(e) => updateField('fontSize', Number(e.target.value))}
        />
      </div>

      <div>
        <label>Rotation: {overlay.rotation}°</label>
        <input
          type="range"
          min="0"
          max="360"
          value={overlay.rotation}
          onChange={(e) => updateField('rotation', Number(e.target.value))}
        />
      </div>
    </div>
  )
}
