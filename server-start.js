import { createServer } from 'http'
import { Readable } from 'stream'
import { stat, createReadStream } from 'fs'
import { join } from 'path'
import { promisify } from 'util'
import handler from './dist/server/server.js'

const statAsync = promisify(stat)
const HOST = process.env.HOST || '0.0.0.0'
const PORT = parseInt(process.env.PORT || '3000', 10)

// MIME types for common extensions
const MIME_TYPES = {
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.css': 'text/css',
    '.html': 'text/html',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
}

const server = createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`)
        const pathname = url.pathname

        // .txt/.xml/.webmanifest matter here: without them robots.txt and
        // sitemap.xml fall through to the SPA handler and 404 as HTML.
        if (pathname.startsWith('/assets/') || pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|pdf|txt|xml|webmanifest|json)$/)) {
            const decodedPathname = decodeURIComponent(pathname)
            const filePath = join(process.cwd(), 'dist/client', decodedPathname)

            try {
                const stats = await statAsync(filePath)
                if (stats.isFile()) {
                    const ext = pathname.substring(pathname.lastIndexOf('.'))
                    const contentType = MIME_TYPES[ext] || 'application/octet-stream'

                    // Content-hashed bundles under /assets/ are safe to cache
                    // forever. Root-level files (favicons, manifest, og images)
                    // keep stable names, so cache them briefly or a stale copy
                    // sticks at the edge after an update.
                    const cacheControl = pathname.startsWith('/assets/')
                        ? 'public, max-age=31536000, immutable'
                        : 'public, max-age=3600'

                    res.writeHead(200, {
                        'Content-Type': contentType,
                        'Content-Length': stats.size,
                        'Cache-Control': cacheControl,
                    })

                    createReadStream(filePath).pipe(res)
                    return
                }
            } catch (err) {
                // File not found, continue to TanStack Start handler
            }
        }

        // Collect request body if present
        let body = undefined
        if (req.method !== 'GET' && req.method !== 'HEAD') {
            const chunks = []
            for await (const chunk of req) {
                chunks.push(chunk)
            }
            body = Buffer.concat(chunks)
        }

        const request = new Request(url, {
            method: req.method,
            headers: req.headers,
            body: body,
        })

        const response = await handler.fetch(request)

        // Set status and headers
        res.statusCode = response.status
        res.statusMessage = response.statusText

        // Copy all headers
        response.headers.forEach((value, key) => {
            res.setHeader(key, value)
        })

        // Stream the response body
        if (response.body) {
            const nodeStream = Readable.fromWeb(response.body)
            nodeStream.pipe(res)
        } else {
            res.end()
        }
    } catch (error) {
        console.error('Server error:', error)
        if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'text/plain')
        }
        res.end('Internal Server Error')
    }
})

server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`)
})
