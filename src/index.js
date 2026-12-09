import { createElement as h } from "react";
import { marcas } from "./marcas.js";

const FONTE_URL = "https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap";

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
 * Assinatura de rodapé: "Desenvolvido por [logo] Tech LEVELS".
 * Satoshi 14px Bold, gap de 8px. Herda a cor do texto do footer.
 */
export function Assinatura({
  marca = "tech-levels",
  texto = "Desenvolvido por",
  href,
  corLogo,
  monocromatico = false,
  alturaLogo = 16,
  carregarFonte = true,
  className,
  style,
}) {
  const m = marcas[marca] ?? marcas["tech-levels"];
  const cor = monocromatico ? "currentColor" : corLogo ?? m.cor;
  return h(
    "a",
    {
      href: href ?? m.url,
      target: "_blank",
      rel: "noopener noreferrer",
      className,
      "data-assinatura": marca,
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
        color: "inherit",
        textDecoration: "none",
        ...style,
      },
    },
    carregarFonte &&
      h("link", { rel: "stylesheet", href: FONTE_URL, precedence: "default" }),
    h("span", null, texto),
    h(
      "span",
      { style: { display: "inline-flex", alignItems: "center", gap: 8 } },
      m.logo(cor, alturaLogo),
      h("span", { "data-assinatura-nome": "" }, m.nome)
    ),
    h("span", { style: SR_ONLY }, "(abre em nova aba)")
  );
}

export { marcas };
export default Assinatura;
