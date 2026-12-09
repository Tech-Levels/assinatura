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
  /** Cor do logo (fixa, não muda no hover). Padrão: azul da marca #0778E8. Também via variável CSS --tag-cor-logo. */
  corLogo?: string;
  /** Logo na mesma cor do texto (muda junto no hover), mesmo com corLogo. */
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
