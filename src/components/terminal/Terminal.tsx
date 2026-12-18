import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { commandNames, commands } from './commands'

interface Entry {
  id: number
  input?: string
  output: ReactNode
}

const PROMPT = 'abdul@workspace:~$'

const welcome: ReactNode = (
  <p className="text-muted">
    Welcome to the workspace shell. Type <span className="text-accent">help</span> to see what it can do, or tap a command below.
  </p>
)

/**
 * A small, real terminal: typed commands, history (↑/↓), Tab completion and
 * clickable shortcuts for touch screens. New output is announced to screen
 * readers via an aria-live region.
 */
export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, output: welcome }])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const inputId = useId()

  // keep the newest output in view (inside the terminal only — never scroll the page)
  useEffect(() => {
    const el = screenRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries])

  function run(raw: string) {
    const input = raw.trim()
    setValue('')
    setCursor(null)
    if (!input) return
    setHistory((h) => [...h, input])
    const name = input.toLowerCase().split(/\s+/)[0]
    if (name === 'clear') {
      setEntries([])
      return
    }
    const cmd = commands.find((c) => c.name === name)
    const output = cmd ? (
      cmd.run()
    ) : (
      <p>
        <span className="text-warn">command not found:</span> {input}. Type <span className="text-accent">help</span> for the list.
      </p>
    )
    setEntries((e) => [...e, { id: nextId.current++, input, output }])
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    run(value)
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp') {
      if (!history.length) return
      e.preventDefault()
      const i = cursor === null ? history.length - 1 : Math.max(0, cursor - 1)
      setCursor(i)
      setValue(history[i])
    } else if (e.key === 'ArrowDown') {
      if (cursor === null) return
      e.preventDefault()
      const i = cursor + 1
      if (i >= history.length) {
        setCursor(null)
        setValue('')
      } else {
        setCursor(i)
        setValue(history[i])
      }
    } else if (e.key === 'Tab' && value.trim()) {
      const matches = commandNames.filter((n) => n.startsWith(value.trim().toLowerCase()))
      if (matches.length === 1) {
        e.preventDefault()
        setValue(matches[0])
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setEntries([])
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-[#0c0e12] text-[#d7dbe4] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] [--muted:#8b93a3] [--text:#f2f4f8] [--accent:#7aa2ff] [--signal:#45d6d0] [--warn:#e7a35c]">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-white/15" />
        <span aria-hidden="true" className="size-3 rounded-full bg-white/15" />
        <span aria-hidden="true" className="size-3 rounded-full bg-white/15" />
        <span className="ml-3 truncate font-mono text-xs text-[#8b93a3]">abdul@workspace — portfolio shell</span>
      </div>

      {/* screen — clicking anywhere focuses the prompt */}
      <div
        ref={screenRef}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true })
        }}
        className="h-[24rem] overflow-y-auto px-4 py-4 font-mono text-[0.8rem] leading-relaxed sm:h-[26rem] sm:px-6 sm:text-sm"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-4">
          {entries.map((e) => (
            <div key={e.id}>
              {e.input !== undefined && (
                <p>
                  <span className="text-[#45d6d0]">{PROMPT}</span> <span className="text-[#f2f4f8]">{e.input}</span>
                </p>
              )}
              <div className="mt-1 whitespace-pre-wrap break-words">{e.output}</div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="mt-4 flex items-center gap-2">
          <label htmlFor={inputId} className="shrink-0 text-[#45d6d0]">
            {PROMPT}
            <span className="sr-only"> Type a terminal command</span>
          </label>
          <input
            ref={inputRef}
            id={inputId}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent text-[#f2f4f8] caret-[#45d6d0] outline-none"
          />
        </form>
      </div>

      {/* shortcuts for touch screens (and anyone who prefers clicking) */}
      <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3 sm:px-6" aria-label="Command shortcuts" role="group">
        {commandNames.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              run(n)
              inputRef.current?.focus({ preventScroll: true })
            }}
            className="rounded border border-white/10 px-2.5 py-1 font-mono text-xs text-[#8b93a3] transition-colors hover:border-[#7aa2ff] hover:text-[#f2f4f8]"
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
