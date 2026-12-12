/**
 * Pure-JS ISO/IEC 18004 QR Code fallback encoder (Versions 1-6, Byte Mode, L/M/Q/H).
 * Used automatically if the external CDN library is unavailable (e.g., offline use).
 */
(function (global) {
  'use strict';

  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);

  (function initGaloisField() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      EXP[i + 255] = x;
      LOG[x] = i;
      x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
    }
    EXP[510] = EXP[0];
    EXP[511] = EXP[1];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function buildGeneratorPoly(ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function computeEC(data, ecCount) {
    const gen = buildGeneratorPoly(ecCount);
    const work = new Uint8Array(data.length + ecCount);
    work.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const factor = work[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j++) {
          work[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return work.slice(data.length);
  }

  // Table entries: [totalDataBytes, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  const EC_TABLE = {
    1: {
      L: [19, 7, 1, 19, 0, 0],
      M: [16, 10, 1, 16, 0, 0],
      Q: [13, 13, 1, 13, 0, 0],
      H: [9, 17, 1, 9, 0, 0],
    },
    2: {
      L: [34, 10, 1, 34, 0, 0],
      M: [28, 16, 1, 28, 0, 0],
      Q: [22, 22, 1, 22, 0, 0],
      H: [16, 28, 1, 16, 0, 0],
    },
    3: {
      L: [55, 15, 1, 55, 0, 0],
      M: [44, 26, 1, 44, 0, 0],
      Q: [34, 18, 2, 17, 0, 0],
      H: [26, 22, 2, 13, 0, 0],
    },
    4: {
      L: [80, 20, 1, 80, 0, 0],
      M: [64, 18, 2, 32, 0, 0],
      Q: [48, 26, 2, 24, 0, 0],
      H: [36, 16, 4, 9, 0, 0],
    },
    5: {
      L: [108, 26, 1, 108, 0, 0],
      M: [86, 24, 2, 43, 0, 0],
      Q: [62, 18, 2, 15, 2, 16],
      H: [46, 22, 2, 11, 2, 12],
    },
    6: {
      L: [136, 18, 2, 68, 0, 0],
      M: [108, 16, 4, 27, 0, 0],
      Q: [76, 24, 4, 19, 0, 0],
      H: [60, 28, 4, 15, 0, 0],
    },
  };

  const ALIGN_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
  };

  const EC_FORMAT_BITS = { L: 1, M: 0, Q: 3, H: 2 };

  function encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function pushBits(bits, value, length) {
    for (let i = length - 1; i >= 0; i--) {
      bits.push((value >>> i) & 1);
    }
  }

  function buildCodewords(utf8Bytes, version, ecLevel) {
    const [totalData, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] = EC_TABLE[version][ecLevel];
    const bits = [];
    // Byte mode indicator (0100) + 8-bit char count (versions 1-9)
    pushBits(bits, 0b0100, 4);
    pushBits(bits, utf8Bytes.length, 8);
    for (const b of utf8Bytes) pushBits(bits, b, 8);

    const maxBits = totalData * 8;
    const terminator = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < terminator; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
      dataBytes.push(byte);
    }

    let padIdx = 0;
    while (dataBytes.length < totalData) {
      dataBytes.push(padIdx % 2 === 0 ? 0xec : 0x11);
      padIdx++;
    }

    const blocks = [];
    let offset = 0;
    for (let i = 0; i < g1Blocks; i++) {
      const slice = dataBytes.slice(offset, offset + g1Data);
      offset += g1Data;
      blocks.push({ data: slice, ec: computeEC(slice, ecPerBlock) });
    }
    for (let i = 0; i < g2Blocks; i++) {
      const slice = dataBytes.slice(offset, offset + g2Data);
      offset += g2Data;
      blocks.push({ data: slice, ec: computeEC(slice, ecPerBlock) });
    }

    const finalBytes = [];
    const maxBlockData = Math.max(g1Data, g2Data);
    for (let col = 0; col < maxBlockData; col++) {
      for (const blk of blocks) {
        if (col < blk.data.length) finalBytes.push(blk.data[col]);
      }
    }
    for (let col = 0; col < ecPerBlock; col++) {
      for (const blk of blocks) {
        finalBytes.push(blk.ec[col]);
      }
    }

    const outBits = [];
    for (const b of finalBytes) pushBits(outBits, b, 8);
    return outBits;
  }

  function createEmptyGrid(size) {
    return Array.from({ length: size }, () => new Uint8Array(size));
  }

  function placeFinder(grid, reserved, row, col) {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = row + r;
        const cc = col + c;
        if (rr < 0 || rr >= grid.length || cc < 0 || cc >= grid.length) continue;
        reserved[rr][cc] = 1;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          grid[rr][cc] = 0;
        } else if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
          grid[rr][cc] = 1;
        } else {
          grid[rr][cc] = 0;
        }
      }
    }
  }

  function placeAlignment(grid, reserved, centerR, centerC) {
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const rr = centerR + r;
        const cc = centerC + c;
        reserved[rr][cc] = 1;
        const dist = Math.max(Math.abs(r), Math.abs(c));
        grid[rr][cc] = dist === 2 || dist === 0 ? 1 : 0;
      }
    }
  }

  function reserveFormatAndDark(grid, reserved) {
    const size = grid.length;
    for (let i = 0; i <= 8; i++) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }
    for (let i = size - 8; i < size; i++) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }
    grid[size - 8][8] = 1;
    reserved[size - 8][8] = 1;
  }

  function computeFormatBits(ecLevel, maskId) {
    const data = (EC_FORMAT_BITS[ecLevel] << 3) | maskId;
    let rem = data << 10;
    const gen = 0x537;
    for (let bit = 14; bit >= 10; bit--) {
      if ((rem >>> bit) & 1) {
        rem ^= gen << (bit - 10);
      }
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function writeFormatBits(grid, ecLevel, maskId) {
    const size = grid.length;
    const fmt = computeFormatBits(ecLevel, maskId);
    const getBit = (idx) => (fmt >>> idx) & 1;

    // Copy 1 around top-left finder
    const coords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    for (let i = 0; i < 15; i++) {
      const [r, c] = coords1[i];
      grid[r][c] = getBit(14 - i);
    }

    // Copy 2 bottom-left & top-right
    for (let i = 0; i < 7; i++) {
      grid[size - 1 - i][8] = getBit(14 - i);
    }
    for (let i = 0; i < 8; i++) {
      grid[8][size - 8 + i] = getBit(7 - i);
    }
  }

  function maskFn(maskId, r, c) {
    switch (maskId) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function scorePenalty(grid) {
    const size = grid.length;
    let penalty = 0;

    // Rule 1: 5+ consecutive same-color modules in row or col
    for (let r = 0; r < size; r++) {
      let runRow = 1;
      let runCol = 1;
      for (let c = 1; c < size; c++) {
        if (grid[r][c] === grid[r][c - 1]) runRow++;
        else {
          if (runRow >= 5) penalty += 3 + (runRow - 5);
          runRow = 1;
        }
        if (grid[c][r] === grid[c - 1][r]) runCol++;
        else {
          if (runCol >= 5) penalty += 3 + (runCol - 5);
          runCol = 1;
        }
      }
      if (runRow >= 5) penalty += 3 + (runRow - 5);
      if (runCol >= 5) penalty += 3 + (runCol - 5);
    }

    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 3: Finder-like pattern in rows/cols
    const checkSeq = (arr) => {
      let count = 0;
      for (let i = 0; i <= arr.length - 11; i++) {
        const a =
          arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 && arr[i + 3] === 1 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 &&
          arr[i + 7] === 0 && arr[i + 8] === 0 && arr[i + 9] === 0 && arr[i + 10] === 0;
        const b =
          arr[i] === 0 && arr[i + 1] === 0 && arr[i + 2] === 0 && arr[i + 3] === 0 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 && arr[i + 7] === 1 &&
          arr[i + 8] === 1 && arr[i + 9] === 0 && arr[i + 10] === 1;
        if (a || b) count++;
      }
      return count * 40;
    };

    for (let i = 0; i < size; i++) {
      penalty += checkSeq(grid[i]);
      const colArr = new Uint8Array(size);
      for (let r = 0; r < size; r++) colArr[r] = grid[r][i];
      penalty += checkSeq(colArr);
    }

    // Rule 4: Dark ratio
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) dark++;
      }
    }
    const pct = (dark * 100) / (size * size);
    const prev5 = Math.floor(pct / 5) * 5;
    const next5 = prev5 + 5;
    penalty += Math.min(Math.abs(prev5 - 50) / 5, Math.abs(next5 - 50) / 5) * 10;

    return penalty;
  }

  function generateFallbackMatrix(text, ecLevel) {
    const level = EC_TABLE[1][ecLevel] ? ecLevel : 'M';
    const utf8 = encodeUtf8(text || ' ');
    let version = 0;
    for (let v = 1; v <= 6; v++) {
      const cap = EC_TABLE[v][level][0];
      // 4 mode bits + 8 count bits + 4 terminator bits = 16 bits overhead max, 2 bytes
      if (utf8.length <= cap - 2) {
        version = v;
        break;
      }
    }
    if (!version) {
      throw new Error('Offline fallback supports up to ~134 bytes. Connect online or shorten content.');
    }

    const size = 17 + version * 4;
    const baseGrid = createEmptyGrid(size);
    const reserved = createEmptyGrid(size);

    placeFinder(baseGrid, reserved, 0, 0);
    placeFinder(baseGrid, reserved, 0, size - 7);
    placeFinder(baseGrid, reserved, size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const bit = i % 2 === 0 ? 1 : 0;
      baseGrid[6][i] = bit;
      baseGrid[i][6] = bit;
      reserved[6][i] = 1;
      reserved[i][6] = 1;
    }

    // Alignment patterns
    const pos = ALIGN_POS[version];
    for (const r of pos) {
      for (const c of pos) {
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        placeAlignment(baseGrid, reserved, r, c);
      }
    }

    reserveFormatAndDark(baseGrid, reserved);

    // Place data bits in zigzag
    const bits = buildCodewords(utf8, version, level);
    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = dir === -1 ? size - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!reserved[r][c]) {
            baseGrid[r][c] = bitIdx < bits.length ? bits[bitIdx++] : 0;
          }
        }
      }
      dir = -dir;
    }

    let bestGrid = null;
    let bestScore = Infinity;

    for (let maskId = 0; maskId < 8; maskId++) {
      const candidate = baseGrid.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!reserved[r][c] && maskFn(maskId, r, c)) {
            candidate[r][c] ^= 1;
          }
        }
      }
      writeFormatBits(candidate, level, maskId);
      const score = scorePenalty(candidate);
      if (score < bestScore) {
        bestScore = score;
        bestGrid = candidate;
      }
    }

    return {
      version,
      size,
      isDark: (r, c) => bestGrid[r][c] === 1,
    };
  }

  global.QRFallback = {
    generate: generateFallbackMatrix,
  };
})(window);
