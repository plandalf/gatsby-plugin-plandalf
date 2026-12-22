const { settings } = require('./markup')
exports.onPreInit = (_, options) => {
  const input = { ...options }
  delete input.plugins
  settings(input, 'gatsby-config.js')
}

// Keep source paths out of the browser bundle.
exports.onPreBuild = ({ store }) => {
  const files = {}
  for (const page of store.getState().pages.values()) {
    const source = page.context?.__contentFilePath || page.component
    files[page.path] = require('node:path').relative(
      process.cwd(),
      source.split('?')[0],
    )
  }
  require('node:fs').writeFileSync(
    '.cache/plandalf-pages.json',
    JSON.stringify(files),
  )
}
