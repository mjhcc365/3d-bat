class Utils {
  static mousePos = { x: 0, y: 0 }

  static numberToText(n: number): string | undefined {
    if (n === 0) {
      return ''
    }
    if (n <= 19) {
      const textNumbers = [
        'One',
        'Two',
        'Three',
        'Four',
        'Five',
        'Six',
        'Seven',
        'Eight',
        'Nine',
        'Ten',
        'Eleven',
        'Twelve',
        'Thirteen',
        'Fourteen',
        'Fifteen',
        'Sixteen',
        'Seventeen',
        'Eighteen',
        'Nineteen',
      ]
      return textNumbers[n - 1]
    }
    if (n <= 99) {
      const textNumbers = ['Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
      const firstPart = textNumbers[Math.floor(n / 10) - 2]
      const secondPart = Utils.numberToText(n % 10)
      if (secondPart === '') {
        return firstPart
      }
      return `${firstPart}_${secondPart}`
    }
    if (n === 100) {
      return 'Hundred'
    }
    return undefined
  }

  static pad(n: number, width: number, z?: string) {
    const padChar = z ?? '0'
    let s = `${n}`
    return s.length >= width ? s : new Array(width - s.length + 1).join(padChar) + s
  }

  static paddingRight(s: string, c: string, n: number) {
    if (!s || !c || s.length >= n) {
      return s
    }
    const max = (n - s.length) / c.length
    let out = s
    for (let i = 0; i < max; i++) {
      out += c
    }
    return out
  }

  static isWithinPolygon(
    numVertices: number,
    xPosArray: number[],
    yPosArray: number[],
    mouseXPos: number,
    mouseYPos: number,
  ) {
    let i: number
    let j: number
    let c = false
    for (i = 0, j = numVertices - 1; i < numVertices; j = i++) {
      if (
        yPosArray[i] > mouseYPos !== yPosArray[j] > mouseYPos &&
        mouseXPos <
          ((xPosArray[j] - xPosArray[i]) * (mouseYPos - yPosArray[i])) /
            (yPosArray[j] - yPosArray[i]) +
            xPosArray[i]
      ) {
        c = !c
      }
    }
    return c
  }

  static b64EncodeUnicode(str: string) {
    return btoa(
      encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_match, p1: string) =>
        String.fromCharCode(parseInt(`0x${p1}`, 16)),
      ),
    )
  }

  static increaseBrightness(hex: string, percent: number) {
    let h = hex.replace(/^\s*#|\s*$/g, '')

    if (h.length === 3) {
      h = h.replace(/(.)/g, '$1$1')
    }

    const r = parseInt(h.substring(0, 2), 16)
    const g = parseInt(h.substring(2, 4), 16)
    const b = parseInt(h.substring(4, 6), 16)

    return (
      '#' +
      ((0 | (1 << 8) + r + ((256 - r) * percent) / 100).toString(16)).substring(1) +
      ((0 | (1 << 8) + g + ((256 - g) * percent) / 100).toString(16)).substring(1) +
      ((0 | (1 << 8) + b + ((256 - b) * percent) / 100).toString(16)).substring(1)
    )
  }

  static startsWith(str: string, word: string) {
    return str.lastIndexOf(word, 0) === 0
  }

  static getSequenceByName(sequences: { name: string }[], sequence: string) {
    for (let i = 0; i < sequences.length; i++) {
      if (sequences[i].name === sequence) {
        return sequences[i]
      }
    }
    return undefined
  }

  static getChannelIndexByName(camChannels: { channel: string }[], camChannel: string) {
    for (let i = 0; i < camChannels.length; i++) {
      const channelObject = camChannels[i]
      if (camChannel === channelObject.channel) {
        return i
      }
    }
    return undefined
  }

  static getIndexByClass(classes: { name: string }[], className: string) {
    for (let i = 0; i < classes.length; i++) {
      if (classes[i].name === className) {
        return i
      }
    }
    return -1
  }
}

export { Utils }
