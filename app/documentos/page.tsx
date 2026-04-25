const docs = [
  {
    titulo: "Regulamento Interno (PDF)",
    descricao: "Versão atualizada do regulamento interno da instituição.",
    link: "#",
  },
  {
    titulo: "Ata da Reunião Geral (PDF)",
    descricao: "Resumo e deliberações da última reunião com trabalhadores.",
    link: "#",
  },
  {
    titulo: "Formulário de Sugestões",
    descricao: "Documento para envio estruturado de propostas à CT.",
    link: "#",
  },
];

export default function DocumentosPage() {
  return (
    <section className="section">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Documentos
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        Área de consulta de documentos e ligações úteis para os trabalhadores.
      </p>

      <ul className="mt-8 space-y-4">
        {docs.map((doc) => (
          <li key={doc.titulo} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{doc.titulo}</h2>
            <p className="mt-1 text-slate-700">{doc.descricao}</p>
            <a
              href={doc.link}
              className="mt-3 inline-flex text-sm font-semibold text-[#0D9488] hover:underline"
            >
              Abrir documento
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}