"use client"

import { useCallback } from 'react'
import * as htmlToImage from 'html-to-image'

export default function DownloadButtons() {
  const downloadSvg = useCallback(() => {
    const node = document.getElementById('landzone-logo')
    if (!node) return
    const svgData = new XMLSerializer().serializeToString(node as Node)
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'landzone-logo.svg'
    link.click()
    URL.revokeObjectURL(url)
  }, [])

  const downloadPng = useCallback(async () => {
    const node = document.getElementById('landzone-logo')
    if (!node) return
    const dataUrl = await htmlToImage.toPng(node, { pixelRatio: 2 })
    const link = document.createElement('a')
    link.download = 'landzone-logo.png'
    link.href = dataUrl
    link.click()
  }, [])

  return (
    <div className="flex gap-4">
      <button
        onClick={downloadSvg}
        className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 transition shadow-lg"
      >
        Let?lt?s SVG
      </button>
      <button
        onClick={downloadPng}
        className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-lg"
      >
        Let?lt?s PNG
      </button>
    </div>
  )
}
