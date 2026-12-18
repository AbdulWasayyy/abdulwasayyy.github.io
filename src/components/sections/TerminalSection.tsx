import { Terminal } from '../terminal/Terminal'
import { Section } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function TerminalSection() {
  return (
    <Section id="terminal" labelledBy="terminal-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="terminal-title"
            index="08"
            trace="terminal.sh"
            title="Ask the terminal."
            intro="A small shell that answers from the same content as the rest of this site. Try help, projects or contact."
          />
        </div>
        <div className="min-w-0 lg:col-span-8" data-reveal>
          <Terminal />
        </div>
      </div>
    </Section>
  )
}
