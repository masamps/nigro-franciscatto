import { Sparkles } from "lucide-react";
import { mensagemDeFestas } from "@/lib/festas";

/**
 * Faixa de fim de ano no topo da home, logo abaixo do menu fixo (h-20).
 * É "peer" do conteúdo do topo, que compensa a altura dela para continuar
 * centralizado na tela em vez de descer.
 */
const FaixaDeFestas = () => {
  const mensagem = mensagemDeFestas(new Date());
  if (!mensagem) return null;

  return (
    <div data-faixa="" className="peer relative z-10 mt-20 w-full border-b border-amber-200/40 bg-black/25">
      <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-center gap-3 text-center font-serif text-sm md:text-base text-amber-100">
        <Sparkles className="w-4 h-4 flex-none text-amber-200" aria-hidden="true" />
        <span className="[text-wrap:balance]">{mensagem}</span>
        <Sparkles className="w-4 h-4 flex-none text-amber-200" aria-hidden="true" />
      </p>
    </div>
  );
};

export default FaixaDeFestas;
