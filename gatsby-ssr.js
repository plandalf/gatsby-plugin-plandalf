const fs = require('fs')
const { wrapPageElement } = require('./index')
let files
exports.wrapPageElement = (args, options) => {
  const map = '.cache/plandalf-pages.json'
  if (!files && fs.existsSync(map))
    files = JSON.parse(fs.readFileSync(map, 'utf8'))
  return wrapPageElement(
    { ...args, file: files?.[args.props.location.pathname] },
    options,
  )
}
