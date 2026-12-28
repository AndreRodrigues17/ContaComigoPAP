/**
 * Erro com uma mensagem que pode ser mostrada a quem usa o site. `campo` diz
 * em que campo do formulário está o problema. Os outros erros nunca saem do
 * servidor: o site só recebe "Algo correu mal no servidor".
 */
export class ErroPedido extends Error {
  readonly estado: number;
  readonly campo: string | undefined;

  constructor(estado: number, mensagem: string, campo?: string) {
    super(mensagem);
    this.estado = estado;
    this.campo = campo;
  }
}
