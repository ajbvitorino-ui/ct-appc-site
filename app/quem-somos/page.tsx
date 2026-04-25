export default function QuemSomosPage() {
  return (
    <section className="section space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Quem Somos
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          A Comissão de Trabalhadores da Associação do Porto de Paralisia Cerebral
          (CT APPC) representa os trabalhadores, promove o diálogo interno e
          contribui para a melhoria contínua das condições laborais.
        </p>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold text-slate-900">Missão da CT</h2>
        <p className="mt-3 text-slate-700">
          Defender os direitos e interesses dos trabalhadores, incentivar a
          transparência na comunicação e colaborar de forma construtiva com os
          órgãos da instituição para fortalecer a qualidade do serviço prestado.
        </p>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold text-slate-900">Membros</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold">Ana Silva</p>
            <p className="text-sm text-slate-600">Presidente</p>
          </li>
          <li className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold">João Pereira</p>
            <p className="text-sm text-slate-600">Vice-Presidente</p>
          </li>
          <li className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold">Marta Costa</p>
            <p className="text-sm text-slate-600">Secretária</p>
          </li>
          <li className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold">Rui Fernandes</p>
            <p className="text-sm text-slate-600">Vogal</p>
          </li>
        </ul>
      </div>
    </section>
  );
}