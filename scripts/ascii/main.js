const installed = new WeakSet()

hexo.extend.filter.register('markdown-it:renderer', function (md) {
  if (installed.has(md)) return
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = function (tokens, index, ...args) {
    const token = tokens[index]
    if (token.info.trim().split(/\s+/, 1)[0] !== 'ascii') {
      return fence.call(this, tokens, index, ...args)
    }
    return `<pre class="ascii-art" tabindex="0"><code>${md.utils.escapeHtml(token.content)}</code></pre>\n`
  }
  installed.add(md)
})
