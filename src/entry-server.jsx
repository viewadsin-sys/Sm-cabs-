import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import App from './App.jsx'
import { preloadRoutes } from './routes.js'

// Load every page module once. Each render then resolves at once.
export function preload() {
  return preloadRoutes()
}

// The page is loaded on demand, so render as a stream and wait for every part.
export function render(path = '/') {
  return new Promise((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString()
        done()
      },
    })
    const stream = renderToPipeableStream(<App path={path} />, {
      onAllReady() {
        sink.on('finish', () => resolve(html))
        stream.pipe(sink)
      },
      onError(error) {
        reject(error)
      },
    })
  })
}
