import {readdirSync, existsSync} from 'node:fs'
import path from 'node:path'
import themeInit from '../inline/theme.js?raw'
import criticalStyles from '../inline/critical.css?raw'
import preloaderHtml from '../inline/preloader.html?raw'
import preloaderStyles from '../inline/preloader.css?raw'

const components = {
    theme: {
        head: [
            { type: 'script', content: themeInit }
        ]
    },
    critical: {
        head: [
            { type: 'style', content: criticalStyles }
        ]
    },
    preloader: {
        head: [
            { type: 'style', content: preloaderStyles }
        ],
        body: preloaderHtml
    }
}

function localLibraries(root) {
    const vendor = path.resolve(root, 'vendor')
    if (!existsSync(vendor)) return {}
    const libraries = {}

    function scan(dir, namespace = []) {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
            if (!entry.isDirectory()) continue
            const libraryPath = path.resolve(dir, entry.name)
            const src = path.resolve(libraryPath, 'src')
            if (existsSync(src)) {
                const name = `@${[...namespace, entry.name].join('/')}`
                const style = path.resolve(src, 'style/index.scss')
                if (existsSync(style)) {
                    libraries[`${name}/style`] = style
                }
                libraries[name] = src
                continue
            }
            scan(libraryPath, [...namespace, entry.name])
        }
    }

    scan(vendor)
    return libraries
}

export function sendelius(options = {}) {
    const selected = options.components || ['theme', 'critical']
    return {
        name: 'sendelius',
        config(config) {
            const libraries = localLibraries(config.root || '.')
            return {
                resolve: {
                    alias: {
                        ...libraries,
                    },
                },
            }
        },
        transformIndexHtml: {
            order: 'pre',
            handler(html) {
                const head = []
                const body = []
                for (const name of selected) {
                    const component = components[name]
                    if (!component) {
                        throw new Error(`Unknown Sendelius component: ${name}`)
                    }
                    if (component.head) {
                        for (const item of component.head) {
                            head.push(`<${item.type}>${item.content}</${item.type}>`)
                        }
                    }
                    if (component.body) body.push(component.body)
                }
                if (head.length) {
                    html = html.replace(/<head\b[^>]*>/i, match => `${match}\n${head.join('\n')}`)
                }
                if (body.length || selected.includes('preloader')) {
                    html = html.replace(/<body\b([^>]*)>/i, (match, attrs) => {
                        if (selected.includes('preloader')) {
                            if (/\bclass\s*=/.test(attrs)) {
                                attrs = attrs.replace(/\bclass\s*=\s*(["'])(.*?)\1/i, (match, quote, value) =>
                                    `class=${quote}${value.includes('isLoading') ? value : `${value} isLoading`}${quote}`
                                )
                            } else {
                                attrs += ' class="isLoading"'
                            }
                        }
                        return `<body${attrs}>${body.length ? `\n${body.join('\n')}` : ''}`
                    })
                }
                return html
            }
        }
    }
}