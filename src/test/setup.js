// Runs before every test file.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Take each test's rendered page down again, so tests cannot affect each other.
afterEach(() => {
  cleanup()
})
