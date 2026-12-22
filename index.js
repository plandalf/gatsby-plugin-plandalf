const React = require('react')
const { element, settings } = require('./markup')
const { load } = require('./client')
const Context = React.createContext(null)
function Provider({ children, config, file, path }) {
  React.useEffect(() => {
    if (config.loadOnEveryPage) load(config.src)
  }, [config.src, config.loadOnEveryPage])
  return React.createElement(
    Context.Provider,
    { value: { config, file, path } },
    children,
  )
}
exports.wrapPageElement = ({ element, props, file }, options) => {
  options = { ...options }
  delete options.plugins
  const config = settings(options, 'gatsby-config.js')
  const path = props.location.pathname
  return React.createElement(
    Provider,
    { config, path, file: props.pageContext.plandalfFile || file || path },
    element,
  )
}
function component(kind) {
  return function Plandalf({ plandalfFile, ...props }) {
    const context = React.useContext(Context)
    if (!context)
      throw Error('gatsby-config.js add gatsby-plugin-plandalf to plugins')
    const { config, file, path } = context
    const [tag, attrs, label, align] = element(
      kind,
      props,
      config,
      plandalfFile || file,
    )
    React.useEffect(() => load(config.src), [config.src])
    const node = React.createElement(
      tag,
      { ...attrs, key: path + props.slug },
      label,
    )
    return align
      ? React.createElement(
          'div',
          { style: { textAlign: align, marginBottom: '1.25rem' } },
          node,
        )
      : node
  }
}
for (const kind of ['BuyButton', 'Checkout', 'DeadlineTimer'])
  exports[kind] = component(kind)
