import { app } from "./app.ts";
import { configuracao } from "./configuracao.ts";

const { porta, endereco } = configuracao;

app.listen(porta, endereco, (erro) => {
  if (erro !== undefined) {
    console.error(`O servidor não arrancou na porta ${porta}:`, erro.message);
    process.exit(1);
  }
  console.log(`Servidor do ContaComigo em http://localhost:${porta}`);
});
