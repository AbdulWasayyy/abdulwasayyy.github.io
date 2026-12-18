/**
 * Data format for architecture diagrams. Positions are grid cells
 * ([column, row]); the renderer turns them into an SVG.
 */

export type NodeTone = 'default' | 'muted' | 'store' | 'model' | 'output' | 'refuse'

export interface DiagramNode {
  id: string
  label: string
  sub?: string
  at: [col: number, row: number]
  tone?: NodeTone
}

export interface DiagramEdge {
  from: string
  to: string
  label?: string
  dashed?: boolean
  /** Arrowheads on both ends. */
  both?: boolean
  /**
   * How to route an edge between cells in different rows and columns:
   *  'h' — leave sideways, turn vertically halfway between the columns
   *  'v' — leave from top/bottom, run along the gap between rows
   * Edges in the same row or column are always straight.
   */
  route?: 'h' | 'v'
}

export interface DiagramGroup {
  label: string
  from: [number, number]
  to: [number, number]
}

export interface Diagram {
  title: string
  caption: string
  cols: number
  rows: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  groups?: DiagramGroup[]
  /** Reading order for the stacked mobile version. Inner arrays are branches. */
  sequence: (string | string[])[]
}
