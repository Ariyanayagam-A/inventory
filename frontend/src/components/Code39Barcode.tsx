const CODE39_PATTERNS: Record<string, string> = {
  '0': 'nnnwwnwnn',
  '1': 'wnnwnnnnw',
  '2': 'nnwwnnnnw',
  '3': 'wnwwnnnnn',
  '4': 'nnnwwnnnw',
  '5': 'wnnwwnnnn',
  '6': 'nnwwwnnnn',
  '7': 'nnnwnnwnw',
  '8': 'wnnwnnwnn',
  '9': 'nnwwnnwnn',
  A: 'wnnnnwnnw',
  B: 'nnwnnwnnw',
  C: 'wnwnnwnnn',
  D: 'nnnnwwnnw',
  E: 'wnnnwwnnn',
  F: 'nnwnwwnnn',
  G: 'nnnnnwwnw',
  H: 'wnnnnwwnn',
  I: 'nnwnnwwnn',
  J: 'nnnnwwwnn',
  K: 'wnnnnnnww',
  L: 'nnwnnnnww',
  M: 'wnwnnnnwn',
  N: 'nnnnwnnww',
  O: 'wnnnwnnwn',
  P: 'nnwnwnnwn',
  Q: 'nnnnnnwwn',
  R: 'wnnnnnwnw',
  S: 'nnwnnnwnw',
  T: 'nnnnwnwnw',
  U: 'wwnnnnnnw',
  V: 'nwwnnnnnw',
  W: 'wwwnnnnnn',
  X: 'nwnnwnnnw',
  Y: 'wwnnwnnnn',
  Z: 'nwwnwnnnn',
  '-': 'nwnnnnwnw',
  '.': 'wwnnnnwnn',
  ' ': 'nwwnnnwnn',
  '$': 'nwnwnwnnn',
  '/': 'nwnwnnnwn',
  '+': 'nwnnnwnwn',
  '%': 'nnnwnwnwn',
  '*': 'nwnnwnwnn',
}

interface Code39BarcodeProps {
  value: string
}

export default function Code39Barcode({ value }: Code39BarcodeProps) {
  const characters = `*${value}*`
  const bars: Array<{ x: number; width: number }> = []
  let x = 10

  for (let characterIndex = 0; characterIndex < characters.length; characterIndex += 1) {
    const pattern = CODE39_PATTERNS[characters[characterIndex]]
    if (!pattern || (characterIndex !== 0 && characterIndex !== characters.length - 1 && characters[characterIndex] === '*')) {
      return <div className="barcode-unavailable">Barcode image unavailable for this value.</div>
    }

    for (let index = 0; index < pattern.length; index += 1) {
      const width = pattern[index] === 'w' ? 3 : 1
      if (index % 2 === 0) bars.push({ x, width })
      x += width
    }

    if (characterIndex < characters.length - 1) x += 1
  }

  const width = x + 10

  return (
    <svg
      className="barcode-image"
      viewBox={`0 0 ${width} 50`}
      role="img"
      aria-label={`Code 39 barcode ${value}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {bars.map((bar, index) => <rect key={index} x={bar.x} y="0" width={bar.width} height="50" />)}
    </svg>
  )
}
