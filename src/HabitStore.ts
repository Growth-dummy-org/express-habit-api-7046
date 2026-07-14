// Node/Express + TypeScript habit API (build variant 1)

export interface Habit {
  id: number
  name: string
  status?: string
}

const items: Habit[] = []
let seq = 0

export function all(): Habit[] {
  return items
}

export function add(name: string): Habit {
  const item: Habit = { id: ++seq, name }
  items.push(item)
  return item
}
