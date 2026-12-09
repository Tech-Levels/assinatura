import { createElement as h } from "react";
import { marcas } from "./marcas.js";

const FONTE_URL = "https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap";

// Cores padrão: cinza parado, branco no hover. Cada site troca por variável CSS
// (--tag-cor, --tag-cor-hover) em qualquer elemento acima da tag, ou pelas props.
const CSS = `
[data-tag]{color:var(--tag-cor,#757575);transition:color .2s ease}
[data-tag]:hover,[data-tag]:focus-visible{color:var(--tag-cor-hover,#fff)}
[data-tag-eleva]{transition:transform .2s ease}
[data-tag]:hover [data-tag-eleva],[data-tag]:focus-visible [data-tag-eleva]{transform:translateY(-2px)}
@media (prefers-reduced-motion:reduce){[data-tag],[data-tag-eleva]{transition:none}[data-tag]:hover [data-tag-eleva],[data-tag]:focus-visible [data-tag-eleva]{transform:none}}
`;

const SR_ONLY = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

/**
 * Tag de rodapé (assinatura): "Desenvolvido por [logo] Tech LEVELS".
 * Satoshi 14px Bold, gap de 8px. Cinza parado e branco no hover (configurável
 * por site); no hover só o logo e o nome sobem, o texto "Desenvolvido por" fica.
 */
export function Tag({
  texto = "Desenvolvido por",
  href,
  cor,
  corHover,
  corLogo,
  monocromatico = false,
  alturaLogo = 16,
  carregarFonte = true,
  className,
  style,
}) {
  const m = marcas["tech-levels"];
  // Logo acompanha a cor do texto (cinza -> branco). corLogo fixa uma cor própria.
  const logo = monocromatico ? "currentColor" : corLogo ?? "currentColor";
  const vars = {};
  if (cor) vars["--tag-cor"] = cor;
  if (corHover) vars["--tag-cor-hover"] = corHover;
  return h(
    "a",
    {
      href: href ?? m.url,
      target: "_blank",
      rel: "noopener noreferrer",
      className,
      "data-tag": "tech-levels",
      style: {
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 8,
        fontFamily: "Satoshi, ui-sans-serif, system-ui, sans-serif",
        fontSize: 14,
        fontWeight: 700,
        lineHeight: 1,
        minHeight: 44,
        textDecoration: "none",
        ...vars,
        ...style,
      },
    },
    h("style", { href: "tech-levels-tag", precedence: "default" }, CSS),
    carregarFonte &&
      h("link", { rel: "stylesheet", href: FONTE_URL, precedence: "default" }),
    h("span", null, texto),
    h(
      "span",
      {
        "data-tag-eleva": "",
        style: { display: "inline-flex", alignItems: "center", gap: 8 },
      },
      m.logo(logo, alturaLogo),
      h("span", { "data-tag-nome": "" }, m.nome)
    ),
    h("span", { style: SR_ONLY }, "(abre em nova aba)")
  );
}

export { marcas };
export default Tag;
