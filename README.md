# @tech-levels/tag

Tag (assinatura) de rodapé dos sites da Tech LEVELS: "Desenvolvido por [logo] Tech LEVELS". Componente React sem dependências, funciona em Server Component do Next.js (React 19).

Padrão: Satoshi 14px Bold, gap de 8px entre texto, logo e nome. Cinza (`#757575`) parado e branco (`#fff`) no hover; no hover só o logo e o nome sobem 2px, o texto "Desenvolvido por" fica parado. Sem movimento com `prefers-reduced-motion`. Acessível: link em nova aba com "(abre em nova aba)" para leitor de tela e área de toque de 44px.

## Instalar

```
npm i github:Tech-Levels/tag#v1.0.0
```

## Usar

```tsx
import { Tag } from "@tech-levels/tag";

<Tag />                                    // cinza -> branco (padrão)
<Tag cor="#9aa0a6" corHover="#0778E8" />   // cores deste site
```

Cores por site, sem mexer no componente: variáveis CSS em qualquer elemento acima da tag (ex.: no footer):

```css
footer { --tag-cor: #9aa0a6; --tag-cor-hover: #0778E8; }
```

Em fundo claro, use uma cor escura parada e outra mais escura no hover. O logo acompanha a cor do texto; `corLogo` fixa uma cor própria para ele.

Props: `texto`, `href`, `cor`, `corHover`, `corLogo`, `monocromatico`, `alturaLogo`, `carregarFonte`, `className`, `style`.

A fonte Satoshi vem do Fontshare (gratuita). Se o site já carrega a Satoshi, use `carregarFonte={false}`. Para sublinhar o nome no hover: `[data-tag-nome]` no CSS do site.

## Atualizar nos sites

Mudou o logo ou o link aqui: subir a versão em `package.json`, criar a tag e, em cada site, trocar a tag no `package.json` pela nova. Esta mudança (hover e cores configuráveis, sem a marca pessoal) foi mantida em v1.0.0 por decisão do dono: mova a tag `v1.0.0` para o commit novo (`git tag -f v1.0.0 && git push -f origin v1.0.0`) e reinstale nos sites (`pnpm up @tech-levels/tag`, ou apague o lock da dependência).
