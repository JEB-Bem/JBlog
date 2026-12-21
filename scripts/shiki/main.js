const patchedRenderers = new WeakSet()

let shikiPluginFactory = null
let shikiInitError = null

hexo.extend.filter.register('before_generate', async function () {
  if (shikiPluginFactory || shikiInitError) return

  try {
    const { default: markdownItShiki } = require('@shikijs/markdown-it')
    // Omitting langs loads the full bundled language set at build time.
    shikiPluginFactory = await markdownItShiki({
      themes: {
        light: 'vitesse-light',
        dark: 'vitesse-dark',
      },
      defaultLanguage: 'text',
      fallbackLanguage: 'text',
    })
  } catch (error) {
    shikiInitError = error
    hexo.log.error('Failed to initialize Shiki for markdown-it rendering.')
    hexo.log.error(error)
  }
}, 0)

hexo.extend.filter.register('markdown-it:renderer', function (md) {
  if (!shikiPluginFactory) {
    if (shikiInitError) {
      hexo.log.warn('Shiki renderer skipped because initialization previously failed.')
    }
    return
  }

  if (patchedRenderers.has(md)) return

  shikiPluginFactory(md)
  patchedRenderers.add(md)
})
