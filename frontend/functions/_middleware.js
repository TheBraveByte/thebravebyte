// Cloudflare Pages runs this before it serves a page. The site has one address, so its other two forward to it.
const HOME = 'akinleye.dev'
const OTHERS = ['www.akinleye.dev', 'thebravebyte.pages.dev']

export function onRequest({ request, next }) {
  const url = new URL(request.url)
  if (!OTHERS.includes(url.hostname)) return next()
  return Response.redirect(`https://${HOME}${url.pathname}${url.search}`, 301)
}
