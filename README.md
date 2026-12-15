# Engineering labs

Five small experiments you can run offline. Change one input and compare the result. All data is fictional.

With Node.js 22 or newer, run `node test.mjs` from this folder. No packages or API keys are required.

```js
import { review, retrieve, voice } from './experiments.js'
console.log(review(7, true)) // B, A, C
console.log(review(8, true)) // C, B, A
console.log(retrieve('listen to a lesson'))
console.log(voice(10, 3, 12, 4, 2))
```

Save this as demo.mjs and run `node demo.mjs`. Question C jumps to the front on day eight because the seven-day window includes day seven. In the voice model each uncached clip costs one request. Lessons run first. Unused capacity stays available for replies.

## Experimentos em português

Execute `node test.mjs`. Para testar uma hipótese, altere os valores de um dos exemplos acima em demo.mjs e rode `node demo.mjs`.

- **route** escolhe um perfil por tarefa. Uma exceção explícita vence a regra geral.
- **retrieve** compara seis conceitos por similaridade de cosseno. O vocabulário é manual. Palavras desconhecidas não acrescentam informação.
- **voice** recebe limite, reserva, aulas, respostas e aulas em cache. A reserva protege as respostas mesmo quando as aulas chegam primeiro.
- **evaluate** confere expressões. “Não são sete dias” passa na regra mesmo com a negação.
- **review** monta uma fila com três vagas. Troque o intervalo de C de sete para oito dias e compare a ordem.

The search example uses a hand-built bilingual vocabulary. It cannot infer new synonyms. The answer checker deliberately misses negation. Neither result is a measure of model quality.

## License / Licença

[MIT](LICENSE) · Copyright (c) 2026 Josemar Araújo
