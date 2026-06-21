export function parseAdditionalInfo(text) {
  if (!text) return []

  return text
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => {
      const separatorIndex = line.indexOf(':')
      if (separatorIndex === -1) {
        return { label: line.trim(), value: '' }
      }
      return {
        label: line.slice(0, separatorIndex).trim(),
        value: line.slice(separatorIndex + 1).trim(),
      }
    })
}

export function serializeAdditionalInfo(rows) {
  const lines = rows
    .filter((row) => row.label.trim() !== '' || row.value.trim() !== '')
    .map((row) => `${row.label.trim()}: ${row.value.trim()}`)

  return lines.length > 0 ? lines.join('\n') : null
}
