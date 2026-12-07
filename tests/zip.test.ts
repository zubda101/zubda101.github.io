import { crc32 as nodeCrc32 } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { crc32, zip } from '../src/domain/zip'

/** Read a stored ZIP back through its central directory, as an unzip tool would. */
function unzip(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const end = bytes.length - 22
  expect(view.getUint32(end, true)).toBe(0x06054b50)
  const count = view.getUint16(end + 10, true)
  let at = view.getUint32(end + 16, true)
  const files: { name: string; data: Uint8Array; crc: number }[] = []
  for (let i = 0; i < count; i++) {
    expect(view.getUint32(at, true)).toBe(0x02014b50)
    const crc = view.getUint32(at + 16, true)
    const size = view.getUint32(at + 20, true)
    const nameLength = view.getUint16(at + 28, true)
    const local = view.getUint32(at + 42, true)
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength))
    expect(view.getUint32(local, true)).toBe(0x04034b50)
    const start = local + 30 + view.getUint16(local + 26, true)
    files.push({ name, crc, data: bytes.subarray(start, start + size) })
    at += 46 + nameLength
  }
  return files
}

describe('zip', () => {
  it('computes the standard CRC-32', () => {
    const data = new TextEncoder().encode('The quick brown fox jumps over the lazy dog')
    expect(crc32(data)).toBe(0x414fa339)
    expect(crc32(data)).toBe(nodeCrc32(data))
    expect(crc32(new Uint8Array())).toBe(0)
  })

  it('stores files that read back byte for byte, with UTF-8 names and folders', () => {
    const png = Uint8Array.from({ length: 5000 }, (_, i) => (i * 7) % 256)
    const entries = [
      { name: 'investing/01-basics/why/slide-01.png', data: png },
      { name: 'investing/01-basics/why/caption.txt', data: new TextEncoder().encode('Hello\n') },
      { name: 'اقتصاد/التعليق.txt', data: new TextEncoder().encode('مرحبا') },
    ]
    const files = unzip(zip(entries, new Date(2026, 11, 7, 10, 30)))
    expect(files.map((f) => f.name)).toEqual(entries.map((e) => e.name))
    files.forEach((f, i) => {
      expect([...f.data]).toEqual([...entries[i].data])
      expect(f.crc).toBe(nodeCrc32(entries[i].data))
    })
  })

  it('an empty archive is just the end record', () => {
    expect(zip([]).length).toBe(22)
  })
})
