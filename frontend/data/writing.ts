// What I wrote for somebody else's readers, strongest first. My own notes are in lib/notes.ts.
export interface Piece { title: string, text: string, by: string, href: string, project?: string }

export const tutorial: Piece = {
  title: 'Building a concurrent mail server API',
  text: 'A tutorial on sending email with goroutines and channels. Earthly’s editors reviewed it.',
  by: 'Published by Earthly, August 2023',
  href: 'https://earthly.dev/blog/mail-server-API-goroutines-gmail/',
}

export const guides: Piece & { parts: string[] } = {
  title: 'The first guides to Rixl',
  text: 'I wrote most of the first version of its public documentation.',
  by: 'Rixl, 2025',
  href: 'https://developers.rixl.com',
  project: 'rixl',
  parts: ['API keys', 'Uploads', 'Video status', 'Teams', 'Billing'],
}
