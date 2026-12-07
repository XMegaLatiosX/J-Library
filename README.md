# J Library

Biblioteca pessoal de componentes React + Tailwind v4, com vitrine pra ver tudo funcionando.

```bash
npm install
npm run dev
```

Abre o endereço que o Vite mostrar. Na barra lateral tá cada componente, com abas **Preview** (funcionando) e **Código** (com botão de copiar).

## Estrutura

```
src/
  index.css            tokens (@theme): cores, fontes, animações + modo escuro
  lib/
    index.js           import único: import { Button, Modal } from './lib'
    utils.js           cn, waLink, money, unsplash, hash, clamp
    hooks.js           useInView, useCountUp, useMediaQuery, useScrollLock,
                       useClickOutside, useEscape, useScrollY, useLocalStorage
    icons.jsx          <Icon name="whatsapp" />, SVG inline
    components/        um arquivo por componente (ou família)
  showcase/            a vitrine, que não vai pros sites
    registry.jsx       lista de demos: adicionar componente novo = 1 item aqui
```

## Usar num site novo

1. Copia `src/lib/` e o bloco `@theme` do `index.css` pro projeto.
2. Troca as cores do `@theme`. Os componentes usam `bg-brand`, `text-ink`, `border-line`…
3. `import { Hero, BookingPicker, WhatsAppFloat } from './lib'`

## Adicionar um componente

1. Cria `src/lib/components/Nome.jsx`.
2. Exporta em `src/lib/index.js`.
3. Adiciona um item em `src/showcase/registry.jsx` com `id`, `name`, `cat`, `file`, `desc` e `Demo`.

Sem dependências além de React e Tailwind.
