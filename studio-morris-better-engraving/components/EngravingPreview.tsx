import EngravedImage from '../../components/EngravedImage'

export default function EngravingPreview(props: any) {
  const {title, cloudinaryId, engravingLayout} = props

  console.log('Engraving Preview Props:', props)

  if (!cloudinaryId) {
    return <div>No image</div>
  }

  return (
    <div>
      <div style={{width: 300, height: 300, position: 'relative'}}>
        <EngravedImage
          cloudinaryId={cloudinaryId} // ← Fixed: changed from src
          alt={title}
          text="Preview Text"
          layout={engravingLayout}
        />
      </div>

      <div style={{marginTop: 8}}>
        <strong>{title}</strong>
      </div>
    </div>
  )
}
