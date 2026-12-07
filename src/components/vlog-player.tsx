export function VlogPlayer({ url, title }: { url: string; title: string }) {
  let embedUrl: string | null = null
  try {
    const parsed = new URL(url)
    if (["www.youtube.com", "youtube.com", "m.youtube.com"].includes(parsed.hostname)) {
      const id = parsed.searchParams.get("v") || parsed.pathname.match(/\/embed\/([^/]+)/)?.[1]
      if (id) embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`
    } else if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1)
      if (id) embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`
    } else if (["vimeo.com", "www.vimeo.com"].includes(parsed.hostname)) {
      const id = parsed.pathname.split("/").filter(Boolean).pop()
      if (id && /^\d+$/.test(id)) embedUrl = `https://player.vimeo.com/video/${id}`
    }
  } catch {}

  if (!embedUrl) return <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline">Watch {title}</a>
  return <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black"><iframe src={embedUrl} title={title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" /></div>
}
