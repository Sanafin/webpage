"use client"

import { useState } from "react"

// Accepts a file and shows its name. Nothing is uploaded: only the name travels on,
// so the before / after strip can mention it.
export function FileDrop({ label, hint, chosenLabel, initial }: { label: string; hint: string; chosenLabel: string; initial?: string }) {
  const [name, setName] = useState(initial ?? "")
  const [over, setOver] = useState(false)
  return (
    <div>
      <input type="hidden" name="b_file" value={name} />
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          const f = e.dataTransfer.files?.[0]
          if (f) setName(f.name)
        }}
        className={`flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-[18px] border border-dashed px-4 py-5 text-center transition-colors ${
          over ? "border-[#1f1a17] bg-white" : "border-[#d9d1ca] bg-[#fbfaf8] hover:border-[#1f1a17]"
        }`}
      >
        <input type="file" className="sr-only" accept=".pdf,.doc,.docx" onChange={(e) => setName(e.target.files?.[0]?.name ?? "")} />
        {name ? (
          <>
            <span className="text-[13px] text-[#766d67]">{chosenLabel}</span>
            <span className="max-w-full font-mono text-[12.5px] break-all text-[#1f1a17]">{name}</span>
          </>
        ) : (
          <>
            <span className="text-[14px] text-[#1f1a17]">{label}</span>
            <span className="text-[12.5px] text-[#766d67]">{hint}</span>
          </>
        )}
      </label>
    </div>
  )
}
