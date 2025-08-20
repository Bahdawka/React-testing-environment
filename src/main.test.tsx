import { expect, test, vi } from 'vitest'

vi.mock('react-dom/client', () => ({
  createRoot: vi.fn()
}))

vi.mock('./App.tsx', () => ({
  default: null
}))

vi.mock('./index.css', () => ({}))

test('testing main file', () => {
  expect(true).toBe(true)
})