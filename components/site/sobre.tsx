import { Reveal } from "@/components/site/reveal";

export function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 border-t border-white/10 bg-neutral-950">
      <Reveal className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
          Sobre a loja
        </p>
        <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
          Streetwear de verdade, direto na sua rua
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400">
          A Tênis Head nasceu da cena de rua: curadoria de lançamentos, clássicos raros e
          atendimento direto pelo WhatsApp, sem burocracia. Aqui você monta o carrinho, manda pra
          gente e fecha o pedido igual conversa com um amigo que entende de sneaker.
        </p>
      </Reveal>
    </section>
  );
}
