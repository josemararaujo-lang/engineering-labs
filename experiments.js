// Standalone teaching models. No network, storage, dependencies or model calls.
export function route(task, strong, override) {
  if (!['chat', 'technical', 'practice'].includes(task)) throw RangeError('Unknown task')
  return override || (task === 'practice' || !strong ? 'A' : 'B')
}

// Each coordinate represents a concept. This tiny bilingual vocabulary
// makes the vector hand inspectable. It does not infer unknown synonyms.
const concepts = [
  'prova exame teste avaliacao exam test quiz assessment',
  'prazo dias dia vencimento deadline days day due',
  'voz ouvir escutar audio narracao play hear listen voice narration',
  'aula aulas licao lesson lessons class',
  'certificado certificados diploma certificate certificates diploma',
  'baixar obter download get'
].map(words => new Set(words.split(' ')))
const corpus = [[1,1,0,0,0,0], [0,0,1,1,0,0], [0,0,0,0,1,1]]
export function retrieve(query) {
  const words = query.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^a-z]+/)
  const vector = concepts.map(set => Number(words.some(word => set.has(word))))
  const norm = Math.hypot(...vector)
  return corpus.map((doc, id) => ({
    id, score: norm ? doc.reduce((sum, x, i) => sum + x * vector[i], 0) / (norm * Math.hypot(...doc)) : 0
  })).sort((a, b) => b.score - a.score)
}

export function voice(limit, reserve, lessons, replies, cached) {
  if (![limit, reserve, lessons, replies, cached].every(n => Number.isSafeInteger(n) && n >= 0)
      || reserve > limit || cached > lessons) throw RangeError('Invalid request counts')
  const newLessons = Math.max(0, lessons - cached)
  const recorded = Math.min(newLessons, Math.max(0, limit - reserve))
  const spoken = Math.min(replies, limit - recorded)
  return { recorded, delayed: newLessons - recorded, spoken, fallback: replies - spoken, left: limit - recorded - spoken }
}

export function evaluate(answer) {
  const text = answer.normalize('NFC')
  const required = /\b(7|sete|seven)\s+(dias|days)\b/i.test(text)
  const forbidden = /vitalício|lifetime/i.test(text)
  return { required, forbidden, pass: required && !forbidden }
}

export function review(days, error) {
  const questions = [
    { id: 'A', age: 30, last: null, error: false },
    { id: 'B', age: 8, last: 10, error: true },
    { id: 'C', age: 40, last: days, error },
    { id: 'D', age: 20, last: 6, error: false }
  ]
  const recent = q => q.last !== null && q.last <= 7
  const first = questions.filter(q => !recent(q)).sort((a,b) =>
    Number(b.error) - Number(a.error) || b.age - a.age || a.id.localeCompare(b.id))
  const fillers = questions.filter(recent).sort((a,b) => b.last - a.last || a.id.localeCompare(b.id))
  return first.concat(fillers).slice(0, 3).map(q => q.id)
}
