import { useState, useRef, useEffect } from 'react'
import { cn } from '../utils'
import Icon from '../icons'

/** Área de arrastar arquivos com preview de imagens. Aceita Ctrl+V (print colado). onFiles(files[]) */
export default function FileDrop({ accept = 'image/*', multiple = true, onFiles }) {
  const [over, setOver] = useState(false)
  const [files, setFiles] = useState([])
  const input = useRef(null)
  const take = (list) => {
    const arr = [...list].map((f) => ({ f, url: f.type.startsWith('image/') ? URL.createObjectURL(f) : null }))
    if (!arr.length) return
    setFiles(arr); onFiles?.(arr.map((x) => x.f))
  }
  // Ctrl+V em qualquer lugar da página cola a imagem
  useEffect(() => {
    const onPaste = (e) => {
      const fs = [...(e.clipboardData?.files ?? [])]
      if (!fs.length) return
      e.preventDefault()
      take(fs.map((f, i) => f.name === 'image.png' ? new File([f], `colado-${Date.now()}-${i}.png`, { type: f.type }) : f))
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  })
  return (
    <div>
      <button type="button" onClick={() => input.current.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) }}
        className={cn('grid w-full cursor-pointer place-items-center rounded-2xl border-2 border-dashed p-8 text-center transition', over ? 'border-brand bg-brand-soft' : 'border-line hover:border-brand')}>
        <Icon name="upload" className="size-8 text-brand" />
        <p className="mt-2 font-semibold">Arraste aqui, clique ou cole com Ctrl+V</p>
        <p className="text-sm text-mute">{accept === 'image/*' ? 'Imagens' : accept}</p>
      </button>
      <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => take(e.target.files)} />
      {files.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {files.map(({ f, url }) => (
            <li key={f.name} className="flex items-center gap-2 rounded-xl border border-line bg-surface p-2 pr-3 text-sm">
              {url ? <img src={url} alt="" className="size-10 rounded-lg object-cover" /> : <Icon name="copy" />}{f.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
