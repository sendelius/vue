function includesText(value, search) {
    return String(value ?? '').toLocaleLowerCase().includes(String(search).toLocaleLowerCase())
}

function matchesDateRange(value, range) {
    if (!value || !range) return false
    const date = String(value).slice(0, 10)
    const [from, to] = typeof range === 'string' ? range.split(' - ').map(item => item.slice(0, 10)) : [range.from, range.to]
    if (from && date < from) return false
    if (to && date > to) return false
    return true
}

export function applyFilters(items, filters, config) {
    return items.filter(item => {
        for (const [key, value] of Object.entries(filters)) {
            if (value === '' || value === null || value === undefined || (Array.isArray(value) && value.length === 0)) {
                continue
            }

            const definition = config[key]
            if (!definition) {
                continue
            }

            const field = definition.field || key
            const itemValue = item[field]
            switch (definition.type) {
                case 'text':
                    if (!includesText(itemValue, value)) {
                        return false
                    }
                    break
                case 'select':
                    const selected = Array.isArray(value) ? value : [value]
                    if (definition.matchField) {
                        const matchValues = selected.flatMap(selectedValue => {
                            const option = definition.options?.find(
                                option => String(option.value) === String(selectedValue)
                            )
                            const match = option?.[definition.matchField]
                            return Array.isArray(match) ? match : match != null ? [match] : []
                        })
                        if (!matchValues.some(match => String(itemValue ?? '') === String(match))) {
                            return false
                        }
                    } else if (!selected.some(selected => String(itemValue ?? '') === String(selected))) {
                        return false
                    }
                    break
                case 'date':
                    if (!matchesDateRange(itemValue, value)) {
                        return false
                    }
                    break
                case 'number':
                case 'range': {
                    const number = Number(itemValue)
                    const from = value.from !== '' && value.from != null ? Number(value.from) : null
                    const to = value.to !== '' && value.to != null ? Number(value.to) : null
                    if (from !== null || to !== null) {
                        if (!Number.isFinite(number)) return false
                        if (from !== null && Number.isFinite(from) && number < from) return false
                        if (to !== null && Number.isFinite(to) && number > to) return false
                    }
                    break
                }
                case 'boolean':
                    if (Boolean(itemValue) !== Boolean(value)) {
                        return false
                    }
                    break
            }
        }
        return true
    })
}

export function applySort(items, config) {
    const key = config.sort.key || config.defaultSort.key || ''
    const type = config.sort.type || config.defaultSort.type || 'asc'

    if (!config.allowed.includes(key)) {
        throw new Error('Недопустимое поле сортировки')
    }

    return items.sort((a, b) => {
        const first = a[key]
        const second = b[key]
        if (first == null) return 1
        if (second == null) return -1
        const result = String(first).localeCompare(String(second), undefined, { numeric: true })
        return type === 'desc' ? -result : result
    })
}

export function pagination(items, page, perPage, allCount) {
    const total = items.length
    const last = Math.ceil(total / perPage)
    const current = Math.min(Math.max(1, page), Math.max(1, last))
    const offset = (current - 1) * perPage

    return {
        items: items.slice(offset, offset + perPage),
        allCount: allCount,
        pagination: {
            total,
            per_page: perPage,
            page: current,
            last,
            prev: current > 1 ? current - 1 : null,
            next: current < last ? current + 1 : null,
        },
    }
}
