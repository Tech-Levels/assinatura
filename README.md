# @tech-levels/assinatura

Assinatura de rodapé dos sites da Tech LEVELS: "Desenvolvido por [logo] Tech LEVELS" (ou Rodrigo Formigon). Componente React sem dependências, funciona em Server Component do Next.js (React 19).

Padrão: Satoshi 14px Bold, gap de 8px entre texto, logo e nome. A cor do texto vem do footer; o logo usa a cor da marca. Acessível: link em nova aba com "(abre em nova aba)" para leitor de tela e área de toque de 44px.

## Instalar

```
npm i github:Tech-Levels/assinatura#v1.1.0
```

## Usar

```tsx
import { Assinatura } from "@tech-levels/assinatura";

<Assinatura />                        // Tech LEVELS
<Assinatura marca="rodrigo" />        // Rodrigo Formigon
<Assinatura monocromatico />          // logo na cor do texto
```

Props: `marca`, `texto`, `href`, `corLogo`, `monocromatico`, `alturaLogo`, `carregarFonte`, `className`, `style`.

A fonte Satoshi vem do Fontshare (gratuita). Se o site já carrega a Satoshi, use `carregarFonte={false}`. Para sublinhar o nome no hover: `[data-assinatura-nome]` no CSS do site.

## Atualizar nos sites

Mudou o logo ou o link aqui: subir a versão em `package.json`, criar a tag (`v1.0.1`) e, em cada site, trocar a tag no `package.json` pela nova.
