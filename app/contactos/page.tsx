export default function ContactosPage() {
  return (
    <section className="section">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Contactos
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Entre em contacto com a CT APPC para esclarecimentos, sugestões ou
        pedidos de acompanhamento.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold text-slate-900">Formulário</h2>
          <form className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Nome
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-[#0D9488] focus:ring-2"
                placeholder="O seu nome"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-[#0D9488] focus:ring-2"
                placeholder="nome@exemplo.pt"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Mensagem
              </label>
              <textarea
                rows={5}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-[#0D9488] focus:ring-2"
                placeholder="Escreva a sua mensagem"
              />
            </div>
            <button type="submit" className="btn-primary">
              Enviar mensagem
            </button>
          </form>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-slate-900">
            Informação de contacto
          </h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>
              <span className="font-semibold">Email:</span> ct@appc.pt
            </li>
            <li>
              <span className="font-semibold">Telefone:</span> +351 22 000 00
              00
            </li>
            <li>
              <span className="font-semibold">Morada:</span> Rua Exemplo, 100,
              4050-000 Porto
            </li>
            <li>
              <span className="font-semibold">Horário:</span> Segunda a Sexta,
              09:00–17:00
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}