interface Env {
  GUESTBOOK: KVNamespace
}

interface Message {
  id: string
  name: string
  message: string
  createdAt: string
}

const MAX_MESSAGES = 100
const MAX_NAME = 40
const MAX_MESSAGE = 500

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

function sanitize(input: string, max: number) {
  return input.replace(/[<>]/g, '').trim().slice(0, max)
}

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    if (!context.env.GUESTBOOK) {
      return json({ error: 'KV not bound. Please bind GUESTBOOK KV namespace.' }, 500)
    }
    const list = ((await context.env.GUESTBOOK.get('messages', 'json')) as Message[] | null) || []
    return json(list)
  } catch (e) {
    return json({ error: 'Failed to load messages' }, 500)
  }
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    if (!context.env.GUESTBOOK) {
      return json({ error: 'KV not bound. Please bind GUESTBOOK KV namespace.' }, 500)
    }

    const body = (await context.request.json()) as {
      name?: string
      message?: string
      website?: string // honeypot
    }

    // honeypot: bots often fill hidden fields
    if (body.website) {
      return json({ ok: true })
    }

    const name = sanitize(String(body.name || ''), MAX_NAME)
    const message = sanitize(String(body.message || ''), MAX_MESSAGE)

    if (!name || !message) {
      return json({ error: 'Name and message are required' }, 400)
    }

    if (name.length < 1 || message.length < 2) {
      return json({ error: 'Message too short' }, 400)
    }

    const list = ((await context.env.GUESTBOOK.get('messages', 'json')) as Message[] | null) || []

    const entry: Message = {
      id: crypto.randomUUID(),
      name,
      message,
      createdAt: new Date().toISOString(),
    }

    list.unshift(entry)
    if (list.length > MAX_MESSAGES) {
      list.length = MAX_MESSAGES
    }

    await context.env.GUESTBOOK.put('messages', JSON.stringify(list))
    return json(entry, 201)
  } catch (e) {
    return json({ error: 'Failed to save message' }, 500)
  }
}
