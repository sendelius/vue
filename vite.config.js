import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import {libInjectCss} from 'vite-plugin-lib-inject-css'
import {resolve, relative, extname, sep} from 'node:path'
import {readdirSync, existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
const src = resolve(root, 'src')
const ui = resolve(src, 'ui')

const modules = [
    'api',
    'auth',
    'captcha',
    'config',
    'database',
    'helpers',
    'ui',
    'vite'
]

function getComponents(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(item => {
        const path = resolve(dir, item.name)
        if (item.isDirectory()) {
            return getComponents(path)
        }
        if (extname(item.name) !== '.vue') {
            return []
        }
        const name = relative(ui, path).replace(/\.vue$/, '').split(sep).join('/')
        return [[`ui/${name}`, path]]
    })
}

function getModuleEntry(name) {
    const dir = resolve(src, name)
    for (const ext of ['.js', '.ts']) {
        const path = resolve(dir, `index${ext}`)
        if (existsSync(path)) {
            return path
        }
    }
    throw new Error(`Module entry not found: src/${name}/index.js`)
}

const entries = Object.fromEntries([
    ...modules.map(name => [`${name}/index`, getModuleEntry(name)]),
    ['style', resolve(src, 'style/index.scss')],
    ...getComponents(ui)
])

export default defineConfig({
    base: './',

    plugins: [
        vue(),
        libInjectCss(),
        dts({
            tsconfigPath: './tsconfig.json',
            vueComponentType: true,
            copyDtsFiles: true
        })
    ],
    build: {
        emptyOutDir: true,
        cssCodeSplit: true,
        lib: {
            entry: entries,
            formats: ['es'],
            fileName: (format, name) => `${name}.js`
        },
        rollupOptions: {
            external: [
                'vue',
                'pinia',
                'axios',
                'maska',
                'vue-router',
                'node:fs',
                'node:path',
            ],
            output: {
                assetFileNames: assetInfo => {
                    const name = assetInfo.names?.[0] || assetInfo.name || ''
                    if (/\.(woff2?|ttf|otf)$/i.test(name)) {
                        return 'fonts/[name]-[hash][extname]'
                    }
                    return '[name][extname]'
                }
            }
        }
    },
    resolve: {
        alias: {
            vuedraggable: fileURLToPath(
                import.meta.resolve('vuedraggable/src/vuedraggable.js')
            ),
        },
    },
})