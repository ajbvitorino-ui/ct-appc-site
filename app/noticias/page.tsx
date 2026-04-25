const noticias = [
  {
    titulo: "Comunicado Geral - Abril 2026",
    data: "10/04/2026",
    resumo:
      "Síntese das reuniões com a direção e principais pontos debatidos pela CT APPC.",
  },
  {
    titulo: "Reforço de Equipas e Organização de Turnos",
    data: "22/03/2026",
    resumo:
      "Informação preliminar sobre propostas de ajustamento de horários e reforço de recursos.",
  },
  {
    titulo: "Sessão de Escuta aos Trabalhadores",
    data: "05/03/2026",
    resumo:
      "Convite à participação dos trabalhadores para recolha de contributos e preocupações.",
  },
];

export default function NoticiasPage() {
  return (
    <section className="section">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Notícias e Comunicados
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Consulte as publicações mais recentes da Comissão de Trabalhadores.
      </p>

      <div className="mt-8 space-y-4">
        {noticias.map((item) => (
          <article key={item.titulo} className="card">
            <p className="text-sm font-medium text-[#0D9488]">{item.data}</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">
              {item.titulo}
            </h2>
            <p className="mt-2 text-slate-700">{item.resumo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}