// Local preview server for dist/.
// Unknown paths return dist/404.html with a real 404 status.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(process.cwd(), 'dist')
const port = Number(process.env.PORT || 3000)
const host = process.env.HOST || '0.0.0.0'

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

const isFile = async (file) => {
  try {
    return (await stat(file)).isFile()
  } catch {
    return false
  }
}

const send = async (res, file, status = 200) => {
  const body = await readFile(file)
  res.writeHead(status, {
    'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': body.length,
  })
  res.end(body)
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  let pathname = decodeURIComponent(url.pathname)

  // Keep the path inside dist.
  if (pathname.includes('\0')) return send(res, path.join(root, '404.html'), 400)

  let file = path.join(root, pathname)
  if (!file.startsWith(root)) return send(res, path.join(root, '404.html'), 404)

  if (pathname.endsWith('/')) {
    if (await isFile(path.join(file, 'index.html'))) return send(res, path.join(file, 'index.html'))
  } else if (await isFile(file)) {
    return send(res, file)
  } else if (await isFile(path.join(file, 'index.html'))) {
    // Match the static deploy: /about serves /about/index.html.
    return send(res, path.join(root, pathname, 'index.html'))
  }

  return send(res, path.join(root, '404.html'), 404)
}).listen(port, host, () => {
  console.log(`Preview on http://${host}:${port}`)
})
