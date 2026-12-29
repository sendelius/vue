export const formatDateTime = (value) => {
    if (!value) return ''
    const date = new Date(value)
    const datePart = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    const timePart = date.toLocaleTimeString('ru-RU', { hour: 'numeric', minute: '2-digit' })
    return `${datePart} в ${timePart}`
}

export const formatDate = (value) => {
    if (!value) return ''
    const date = new Date(value)
    const datePart = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    return `${datePart}`
}

export const formatDateToApi = (value) => {
    if (!value) return null
    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime())) return null
    return date.toISOString().replace('.000Z', '+00:00')
}