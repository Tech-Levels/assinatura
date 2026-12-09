import type { CSSProperties, ReactElement } from "react";

export type MarcaTag = "rodrigo" | "tech-levels";

export interface TagProps {
  /** Qual marca mostrar. Padrão: "tech-levels". */
  marca?: MarcaTag;
  /** Texto antes do logo. Padrão: "Desenvolvido por". */
  texto?: string;
  /** Link de destino. Padrão: site da marca. */
  href?: string;
  /** Troca a cor do logo (padrão: cor da marca). */
  corLogo?: string;
  /** Logo na mesma cor do texto (para fundos onde a cor da marca não funciona). */
  monocromatico?: boolean;
  /** Altura do logo em px. Padrão: 16. */
  alturaLogo?: number;
  /** Carrega a Satoshi 700 do Fontshare. Desligue se o site já carrega a fonte. Padrão: true. */
  carregarFonte?: boolean;
  className?: string;
  style?: CSSProperties;
}

export declare function Tag(props: TagProps): ReactElement;
export declare const marcas: Record<MarcaTag, { nome: string; url: string; cor: string }>;
export default Tag;
