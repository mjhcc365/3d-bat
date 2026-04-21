import path from 'node:path'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import Fastify from 'fastify'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
/** 仓库根目录（假定从 `apps/mock-server` 运行） */
const repoRoot = path.resolve(__dirname, '..', '..', '..')

type SaveBody = {
  annotationFiles: string[]
  dataset: string
  sequence: string
  lidarChannel: { channel: string }
  fileNames: string[]
}

function annotationDir(body: SaveBody) {
  return path.join(
    repoRoot,
    'input',
    body.dataset,
    body.sequence,
    'annotations',
    body.lidarChannel.channel,
  )
}

async function writeAnnotationFiles(body: SaveBody) {
  const base = annotationDir(body)
  for (let i = 0; i < body.annotationFiles.length; i++) {
    const filePath = path.join(base, body.fileNames[i])
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, body.annotationFiles[i], 'utf8')
  }
}

const app = Fastify({ logger: true })

app.get('/health', async () => ({ ok: true, service: '3d-bat-mock-server' }))

app.post<{ Body: SaveBody }>('/save_annotations', async (request, reply) => {
  const body = request.body
  if (
    !body?.annotationFiles ||
    !body.dataset ||
    !body.sequence ||
    !body.lidarChannel?.channel ||
    !body.fileNames
  ) {
    return reply.code(400).send({ error: 'missing fields on body' })
  }
  await writeAnnotationFiles(body)
  return { status: 'success' }
})

app.post<{ Body: SaveBody }>('/save_detections', async (request, reply) => {
  const body = request.body
  if (
    !body?.annotationFiles ||
    !body.dataset ||
    !body.sequence ||
    !body.lidarChannel?.channel ||
    !body.fileNames
  ) {
    return reply.code(400).send({ error: 'missing fields on body' })
  }
  await writeAnnotationFiles(body)
  return { status: 'success' }
})

/** 对齐 Flask：转发到工作站；此处返回 mock，推理路径需 `preds` 数组（可为空） */
app.post('/connect-to-workstation', async (request) => {
  const body = request.body as Record<string, unknown> | undefined
  const mode = body?.mode as string | undefined

  if (mode === 'inference') {
    return {
      preds: [] as unknown[],
      mock: true,
      message: 'mock-server: no model attached',
    }
  }

  return {
    status: 'success',
    mock: true,
    message: 'mock-server: workstation not configured',
    received: body ?? null,
  }
})

/** 原 Webpack 代理有此路径；前端调用已注释，保留占位 */
app.post('/predict_rotation', async () => ({
  x: 0,
  y: 0,
  z: 0,
  mock: true,
}))

const port = Number(process.env.PORT ?? 5050)
const host = process.env.HOST ?? '127.0.0.1'

try {
  await app.listen({ port, host })
  app.log.info(`repoRoot=${repoRoot}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
