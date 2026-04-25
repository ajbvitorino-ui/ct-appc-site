export default function Home() {
  return (
    <>
      <section className="section">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="inline-block rounded-full bg-[#0D9488]/10 px-3 py-1 text-sm font-semibold text-[#0D9488]">
              Comissão de Trabalhadores da APPC
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Juntos por uma representação próxima, informada e construtiva.
            </h1>
            <p className="max-w-xl text-base text-slate-600 sm:text-lg">
              Bem-vindo ao site da CT APPC. Aqui encontra informação institucional,
              comunicados, documentação relevante e canais de contacto.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/noticias" className="btn-primary">
                Ver comunicados
              </a>
              <a href="/documentos" className="btn-secondary">
                Consultar documentos
              </a>
            </div>
          </div>
          <div className="card bg-gradient-to-br from-white to-[#0D9488]/5">
            <h2 className="mb-3 text-xl font-semibold text-slate-900">
              Destaques
            </h2>
            <ul className="space-y-3 text-slate-700">
              <li>• Reunião geral de trabalhadores — 15 de maio de 2026.</li>
              <li>• Publicado novo comunicado sobre condições de trabalho.</li>
              <li>• Atualização de protocolos internos disponível em Documentos.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Áreas principais</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Quem Somos", "Conheça a missão e os membros da CT.", "/quem-somos"],
            ["Notícias", "Acompanhe comunicados e atualizações.", "/noticias"],
            ["Documentos", "Aceda a regulamentos, atas e formulários.", "/documentos"],
            ["Contactos", "Fale connosco através dos canais oficiais.", "/contactos"],
          ].map(([titulo, descricao, link]) => (
            <a key={titulo} href={link} className="card hover:border-[#0D9488]/50">
              <h3 className="text-lg font-semibold text-slate-900">{titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{descricao}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
