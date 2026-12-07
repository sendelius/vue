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

export function sendelius(options = {}) {
    const selected = options.components || ['theme', 'critical']
    return {
        name: 'sendelius',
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
                    if (component.body) {
                        body.push(component.body)
                    }
                }
                if (head.length) {
                    html = html.replace(/<head\b[^>]*>/i, match => `${match}\n${head.join('\n')}`)
                }
                if (body.length) {
                    html = html.replace(/<body\b[^>]*>/i, match => `${match}\n${body.join('\n')}`)
                }
                return html
            }
        }
    }
}