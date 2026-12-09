import type { CSSProperties, ReactElement } from "react";

export interface TagProps {
  /** Texto antes do logo. Padrão: "Desenvolvido por". */
  texto?: string;
  /** Link de destino. Padrão: techlevels.com.br. */
  href?: string;
  /** Cor da tag parada (texto e logo). Padrão: #757575. Também via variável CSS --tag-cor. */
  cor?: string;
  /** Cor da tag no hover (texto e logo). Padrão: #fff. Também via variável CSS --tag-cor-hover. */
  corHover?: string;
  /** Fixa uma cor própria para o logo, que então não muda no hover. Padrão: acompanha o texto. */
  corLogo?: string;
  /** Logo sempre na cor do texto, mesmo com corLogo. */
  monocromatico?: boolean;
  /** Altura do logo em px. Padrão: 16. */
  alturaLogo?: number;
  /** Carrega a Satoshi 700 do Fontshare. Desligue se o site já carrega a fonte. Padrão: true. */
  carregarFonte?: boolean;
  className?: string;
  style?: CSSProperties;
}

export declare function Tag(props: TagProps): ReactElement;
export declare const marcas: Record<"tech-levels", { nome: string; url: string; cor: string; logo: (cor: string, altura: number) => ReactElement }>;
export default Tag;
