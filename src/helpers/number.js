export function formatCompactNumber(value) {
    const number = Math.abs(value)
    const format = (n) => n.toFixed(1).replace(/\.0$/, '')
    if (number >= 1e15) return '>999трлн'
    if (number >= 1e12) return `${format(value / 1e12)}трлн`
    if (number >= 1e9) return `${format(value / 1e9)}млрд`
    if (number >= 1e6) return `${format(value / 1e6)}кк`
    if (number >= 1e3) return `${format(value / 1e3)}к`
    return value.toString()
}

export function formatPrice(value, maximumFractionDigits = 2) {
    return new Intl.NumberFormat('ru-RU', {
        maximumFractionDigits,
    }).format(Number(value) || 0)
}