// The line under a clip saying what is happening. Real text rather than part of
// the video, so it stays readable on a phone and never covers the screen.
//   captions: [[start in seconds, tag, text], ...]
export default function ClipCaption({ captions, time }) {
  const [, tag, text] = captions.findLast(c => time >= c[0]) ?? captions[0]

  // Phones show the app small, so offer it full screen
  const fullScreen = e => {
    const video = e.currentTarget.closest('[data-clip]').querySelector('video')
    if (video.requestFullscreen) video.requestFullscreen()
    else video.webkitEnterFullscreen?.() // iPhone
  }

  return (
    <div className="flex items-center gap-3 min-h-[4.25rem] sm:min-h-[3.25rem] border-t border-line bg-panel px-3 sm:px-4 py-2">
      <p className="flex flex-1 flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <span className="self-start sm:self-auto shrink-0 rounded bg-flame px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-canvas">{tag}</span>
        <span className="text-[13px] sm:text-sm leading-snug text-ink">{text}</span>
      </p>
      <button onClick={fullScreen} className="sm:hidden shrink-0 rounded-md border border-line px-2.5 py-2 text-[12px] text-ink">
        Full screen
      </button>
    </div>
  )
}
