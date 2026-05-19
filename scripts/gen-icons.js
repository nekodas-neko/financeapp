const zlib = require("zlib")
const fs = require("fs")
const path = require("path")

function crc32(buf) {
  const table = []
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[i] = c
  }
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++)
    crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBytes = Buffer.from(type, "ascii")
  const crcVal = Buffer.alloc(4)
  crcVal.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])), 0)
  return Buffer.concat([len, typeBytes, data, crcVal])
}

function createPNG(size, r, g, b) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8; ihdr[9] = 2 // 8-bit RGB
  const row = Buffer.alloc(1 + size * 3)
  row[0] = 0
  for (let x = 0; x < size; x++) {
    row[1 + x * 3] = r
    row[2 + x * 3] = g
    row[3 + x * 3] = b
  }
  const rows = Buffer.concat(Array(size).fill(row))
  return Buffer.concat([
    sig,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", zlib.deflateSync(rows)),
    makeChunk("IEND", Buffer.alloc(0)),
  ])
}

const dir = path.join(__dirname, "..", "public", "icons")
fs.mkdirSync(dir, { recursive: true })
// Teal accent (#14b8a6)
fs.writeFileSync(path.join(dir, "icon-192x192.png"), createPNG(192, 20, 184, 166))
fs.writeFileSync(path.join(dir, "icon-512x512.png"), createPNG(512, 20, 184, 166))
fs.writeFileSync(path.join(dir, "apple-touch-icon.png"), createPNG(180, 20, 184, 166))
console.log("Icons created in public/icons/")
