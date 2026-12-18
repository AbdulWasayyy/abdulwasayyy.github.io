import { UserRound } from 'lucide-react'
import { profile } from '../../content/profile'

/**
 * Portrait in a "figure" frame with technical corner marks.
 * Shows a labelled placeholder until profile.photo.src is set.
 */
export function Portrait() {
  const { src, alt } = profile.photo

  return (
    <figure className="relative mx-auto w-full max-w-[240px] sm:max-w-[300px] md:max-w-none">
      {/* corner registration marks */}
      {['-left-2 -top-2 border-l border-t', '-right-2 -top-2 border-r border-t', '-left-2 -bottom-2 border-l border-b', '-right-2 -bottom-2 border-r border-b'].map(
        (pos) => (
          <span key={pos} aria-hidden="true" className={`absolute size-4 border-accent ${pos}`} />
        ),
      )}

      <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line-strong bg-surface">
        {src ? (
          <>
            {/* background-free cutout over the workspace grid, with a soft glow so dark clothing stays readable */}
            <div aria-hidden="true" className="bg-grid absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_42%,color-mix(in_srgb,var(--accent)_24%,transparent),transparent_70%)]"
            />
            <img
              src={src}
              alt={alt}
              className="relative h-full w-full object-cover object-bottom"
              width={640}
              height={800}
              fetchPriority="high"
              decoding="async"
            />
          </>
        ) : (
          <div className="bg-grid flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
            <div className="grid size-20 place-items-center rounded-full border border-dashed border-line-strong">
              <UserRound aria-hidden="true" className="size-9 text-muted" strokeWidth={1.25} />
            </div>
            {/* To replace: add a portrait to /public and set profile.photo.src in src/content/profile.ts */}
            <p className="font-mono text-xs text-warn">photo placeholder</p>
            <p className="max-w-[22ch] text-xs text-muted">Portrait coming soon</p>
          </div>
        )}
      </div>

      <figcaption className="mt-3 flex justify-between font-mono text-[0.7rem] text-muted">
        <span>fig. 01 — {profile.name.toLowerCase()}</span>
        <span>{profile.location.split(',')[0].toLowerCase()}, pk</span>
      </figcaption>
    </figure>
  )
}
