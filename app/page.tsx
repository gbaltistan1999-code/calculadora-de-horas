import Image from "next/image";
import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";
import { ArrowLeftRight, ArrowRight, Briefcase, Check, PiggyBank, ShieldCheck, TrendingUp, X } from "lucide-react";
import { HomeCalculatorTabs } from "@/components/calculators/HomeCalculatorTabs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { homeFaqs } from "@/data/home";
import { formatPostDate, getAllPosts, postPath } from "@/lib/blog";
import { buildMetadata, faqJsonLd, webApplicationJsonLd } from "@/lib/seo";
import { legalSources } from "@/data/legal-sources";
import { calculatorLinks, siteConfig } from "@/lib/site-config";

const TITLE = "Calculadora de Horas: Somar, Subtrair e Horas Trabalhadas";
const DESCRIPTION =
  "Some e subtraia horas e minutos sem erro de base 60, calcule horas trabalhadas, intervalo e folha de ponto semanal grátis e sem cadastro.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/" });

/** "Outras calculadoras" on the homepage (worked hours already lives in the panel above). */
const otherCalculators = calculatorLinks.filter((l) => l.href !== "/horas-trabalhadas");

const audiences = [
  {
    title: "Quem bate ponto",
    image: "/ilustracoes/publico-ponto.svg",
    imageAlt: "Cartão de ponto com relógio",
    text: "Confira as horas do cartão de ponto, as horas extras e o saldo do banco de horas antes de fechar o mês.",
  },
  {
    title: "RH e departamento pessoal",
    image: "/ilustracoes/publico-rh.svg",
    imageAlt: "Prancheta com lista de conferência marcada",
    text: "Faça conferências rápidas de jornadas e escalas. Para a folha oficial, use o sistema de folha de pagamento.",
  },
  {
    title: "Freelancers e autônomos",
    image: "/ilustracoes/publico-freelancer.svg",
    imageAlt: "Notebook ao lado de uma moeda com R$",
    text: "Some as sessões de trabalho de um projeto e calcule o valor a cobrar pelo preço da sua hora.",
  },
  {
    title: "Quem trabalha em escala",
    image: "/ilustracoes/publico-escala.svg",
    imageAlt: "Sol e lua lado a lado, com as marcações 12h e 36h da escala",
    text: "Plantões 12x36, escalas 6x1 e turnos noturnos que passam da meia-noite, com a linha do tempo de 24 horas.",
  },
  {
    title: "Estudantes e concurseiros",
    image: "/ilustracoes/publico-estudantes.svg",
    imageAlt: "Pilha de livros e uma ampulheta",
    text: "Planeje e acompanhe horas de estudo, estágio ou atividades complementares sem errar a conta.",
  },
];

const quickLinks = [
  { href: "/horas-trabalhadas", label: "Horas trabalhadas", text: "Dia e semana, com intervalo", icon: Briefcase },
  { href: "/horas-extras", label: "Horas extras", text: "Valor com 50%, 100% ou outro", icon: TrendingUp },
  { href: "/banco-de-horas", label: "Banco de horas", text: "Saldo positivo ou negativo", icon: PiggyBank },
  { href: "/diferenca-entre-horarios", label: "Diferença de horários", text: "Inclusive após a meia-noite", icon: ArrowLeftRight },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationJsonLd({ name: "Calculadora de Horas", description: DESCRIPTION, path: "/" }),
          // Same array as the visible FAQ below.
          faqJsonLd(homeFaqs),
        ]}
      />
      <div>
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-14">
        <header className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
          <p className="num inline-block rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-semibold tracking-[0.12em] text-accent">
            GRÁTIS · RÁPIDA · SEM CADASTRO
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-charcoal sm:mt-5 sm:text-5xl">
            Calculadora de Horas: Somar, Subtrair e Calcular Horas Trabalhadas
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-soft sm:mt-5 sm:text-lg">
            <strong className="text-accent">Sem erro de base 60:</strong> some e subtraia horas e minutos, calcule as
            horas trabalhadas com intervalo, a diferença entre dois horários ou a folha de ponto da semana.
          </p>
          <p className="mt-2 hidden text-sm text-stone-muted sm:block">
            Feita para quem confere o cartão de ponto, freelancers que cobram por hora, RH e estudantes.
          </p>
        </header>

        <HomeCalculatorTabs />

        <figure className="mt-12">
          <Image
            src="/ilustracoes/home-ferramentas.svg"
            alt="As quatro ferramentas da calculadora em volta de um relógio colorido: somar horas (1:45 + 2:30 = 4:15), horas trabalhadas (08:00 às 17:00 menos 1h = 8h00), diferença de horas (22:00 a 06:00 = 8h00) e folha de ponto (5 dias de 8h = 40h00)"
            width={1200}
            height={560}
            unoptimized
            className="hidden h-auto w-full rounded-3xl sm:block"
          />
          {/* Taller version with larger text for phones; only one of the two is displayed. */}
          <Image
            src="/ilustracoes/home-ferramentas-celular.svg"
            alt="As quatro ferramentas da calculadora abaixo de um relógio colorido: somar horas (1:45 + 2:30 = 4:15), horas trabalhadas (8h00), diferença de horas (22:00 a 06:00 = 8h00) e folha de ponto (40h00)"
            width={600}
            height={820}
            unoptimized
            className="mx-auto h-auto w-full max-w-sm rounded-3xl sm:hidden"
          />
          <figcaption className="mt-2 text-center text-sm text-stone-muted">
            Quatro calculadoras em um só painel, todas em base 60.
          </figcaption>
        </figure>

        <section aria-labelledby="base-60" className="mt-12">
          <h2 id="base-60" className="text-2xl font-bold tracking-tight text-charcoal">
            Uma hora tem 60 minutos, não 100
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            <li className="rounded-2xl border border-danger/25 bg-danger-soft p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-danger">
                <X aria-hidden className="h-4 w-4" /> Calculadora comum
              </p>
              <p className="num mt-3 text-xl text-charcoal-soft">
                1.45 + 2.30 = <span className="font-bold text-danger line-through decoration-2">3.75</span>
              </p>
              <p className="mt-2 text-xs text-stone-muted">Conta em base 10, como se a hora tivesse 100 minutos.</p>
            </li>
            <li className="rounded-2xl border border-accent/25 bg-accent-soft p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-accent">
                <Check aria-hidden className="h-4 w-4" /> Calculadora de Horas
              </p>
              <p className="num mt-3 text-xl text-charcoal-soft">
                1:45 + 2:30 = <span className="font-bold text-accent">4:15</span>
              </p>
              <p className="mt-2 text-xs text-stone-muted">75 minutos viram 1 hora e 15 minutos.</p>
            </li>
            <li className="rounded-2xl border border-sand-200 bg-paper p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                <ArrowLeftRight aria-hidden className="h-4 w-4 text-accent" /> Conversão
              </p>
              <p className="num mt-3 text-xl text-charcoal-soft">
                8:30 = <span className="font-bold text-charcoal">8,5 h</span>
              </p>
              <p className="mt-2 text-xs text-stone-muted">30 minutos são meia hora: 30 ÷ 60 = 0,5.</p>
            </li>
          </ul>
        </section>

        <nav aria-labelledby="acesso-rapido" className="mt-12">
          <h2 id="acesso-rapido" className="text-sm font-semibold uppercase tracking-wide text-stone-muted">
            Acesso rápido
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickLinks.map((q) => (
              <li key={q.href}>
                <Link
                  href={q.href}
                  className="group flex h-full flex-col gap-2 rounded-xl border border-sand-200 bg-paper p-3 hover:border-accent"
                >
                  <q.icon aria-hidden className="h-5 w-5 text-accent" />
                  <span className="text-sm font-semibold text-charcoal group-hover:text-accent">{q.label}</span>
                  <span className="text-xs leading-snug text-stone-muted">{q.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <aside
          aria-labelledby="como-calculamos"
          className="mt-8 rounded-2xl border border-sand-200 bg-sand-100 p-4 text-sm leading-relaxed text-charcoal-soft sm:p-5"
        >
          <h2 id="como-calculamos" className="flex items-center gap-2 text-base font-semibold text-charcoal">
            <ShieldCheck aria-hidden className="h-5 w-5 text-accent" />
            Como os resultados são calculados
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Precisão:</strong> tudo é convertido em minutos inteiros, calculado e só no final mostrado em horas
              e minutos. Assim não há erros de base 60 nem de arredondamento.
            </li>
            <li>
              <strong>Privacidade:</strong> as contas rodam no seu navegador. Nada do que você digita é enviado ou
              salvo.
            </li>
            <li>
              <strong>Valores em reais:</strong> o total em hora decimal é multiplicado pelo valor da hora e
              arredondado ao centavo. É uma estimativa bruta: não inclui INSS, IR, DSR ou outros reflexos e não
              substitui o cálculo oficial da folha de pagamento.
            </li>
          </ul>
          <p className="mt-3">
            <Link href="/metodologia" className="font-medium text-accent underline underline-offset-2">
              Veja a metodologia completa e como os cálculos são verificados
            </Link>
          </p>
        </aside>

        <section aria-labelledby="como-funciona" className="mt-12">
          <h2 id="como-funciona" className="text-2xl font-bold tracking-tight text-charcoal">
            Como funciona, em 3 passos
          </h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">
            <li className="rounded-2xl border border-sand-200 bg-paper p-5">
              <span className="num text-2xl font-bold text-accent">1</span>
              <p className="mt-2 font-semibold text-charcoal">Escolha a ferramenta</p>
              <p className="mt-1 text-sm text-stone-muted">
                Somar horas, horas trabalhadas, diferença de horas ou folha de ponto, no menu da calculadora.
              </p>
            </li>
            <li className="rounded-2xl border border-sand-200 bg-paper p-5">
              <span className="num text-2xl font-bold text-accent">2</span>
              <p className="mt-2 font-semibold text-charcoal">Digite os horários</p>
              <p className="mt-1 text-sm text-stone-muted">
                Por exemplo, entrada <span className="num">08:00</span>, saída <span className="num">17:00</span> e
                pausa <span className="num">01:00</span>. Ou clique em um turno pronto.
              </p>
            </li>
            <li className="rounded-2xl border border-sand-200 bg-paper p-5">
              <span className="num text-2xl font-bold text-accent">3</span>
              <p className="mt-2 font-semibold text-charcoal">Veja e use o resultado</p>
              <p className="mt-1 text-sm text-stone-muted">
                O total aparece na hora (<span className="num">08:00</span> trabalhadas, 8 h em decimal). Copie o
                resultado ou baixe a semana em CSV.
              </p>
            </li>
          </ol>
        </section>

        <section aria-labelledby="para-quem" className="mt-12">
          <h2 id="para-quem" className="text-2xl font-bold tracking-tight text-charcoal">
            Para quem é a calculadora
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <li key={a.title} className="rounded-2xl border border-sand-200 bg-paper p-5">
                <Image src={a.image} alt={a.imageAlt} width={240} height={150} unoptimized className="mb-4 h-auto w-full rounded-xl" />
                <p className="font-semibold text-charcoal">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-stone-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <article className="prose-content mt-14">
          <h2>Quatro calculadoras em um só lugar</h2>
          <p>Escolha a aba que corresponde à sua dúvida, logo acima:</p>
          <ul>
            <li>
              <strong>Somar horas</strong>: some e subtraia quantas durações quiser (por exemplo, 3h45 + 2h30 − 0h50) e
              veja o total em horas, hora decimal, minutos e, se informar o valor da hora, em reais.
            </li>
            <li>
              <strong>Horas trabalhadas</strong>: informe entrada, saída e intervalo; a calculadora desconta a pausa e
              entende jornadas que passam da meia-noite.
            </li>
            <li>
              <strong>Diferença de horas</strong>: descubra quanto tempo há entre dois horários, como 22:00 e 06:00 (8
              horas).
            </li>
            <li>
              <strong>Folha de ponto</strong>: preencha os horários de segunda a domingo para ter o total da semana, a
              média por dia e baixar tudo em CSV para abrir no Excel ou no Google Planilhas. Se o seu cartão tem quatro
              batidas por dia, use a <Link href="/calculadora-de-ponto">calculadora de ponto</Link>, que também mostra
              o saldo e aplica a tolerância de 10 minutos.
            </li>
          </ul>
          <p>
            Para calcular o valor de horas extras, o saldo do banco de horas ou o adicional noturno, use as{" "}
            <a href="#outras-calculadoras">calculadoras específicas</a> no fim da página.
          </p>

          <h2>O que a calculadora de horas faz</h2>
          <p>
            Esta ferramenta soma e subtrai durações em horas e minutos respeitando a base 60 do tempo — o ponto em que a
            calculadora comum costuma errar. Você pode lançar quantas linhas precisar, misturar somas e subtrações e
            obter o resultado em quatro formatos:
          </p>
          <ul>
            <li>
              <strong>horas e minutos</strong> (9h10);
            </li>
            <li>
              <strong>formato de relógio</strong> (09:10), que pode passar de 24 horas, como 30:30;
            </li>
            <li>
              <strong>hora decimal</strong> (9,17), útil para multiplicar pelo valor da hora;
            </li>
            <li>
              <strong>total em minutos</strong> (550 min).
            </li>
          </ul>
          <p>
            Se você informar o valor por hora, a calculadora também mostra o total em reais. O resultado pode ser maior
            que 24 horas e também negativo, quando as subtrações superam as somas.
          </p>

          <h2>Como usar a aba Somar horas</h2>
          <ol>
            <li>Em cada linha, escolha a operação: <strong>+ somar</strong> ou <strong>− subtrair</strong>.</li>
            <li>Digite as horas e os minutos (de 0 a 59). Campos vazios contam como zero.</li>
            <li>Use <strong>Adicionar linha</strong> para lançar mais períodos ou a lixeira para remover.</li>
            <li>Se quiser o valor a receber, preencha o <strong>valor por hora</strong> em R$.</li>
            <li>
              O resultado aparece automaticamente. Use <strong>Copiar resultado</strong> para colar em outro lugar ou{" "}
              <strong>Limpar</strong> para recomeçar.
            </li>
          </ol>

          <h2>Por que somar horas pede cuidado</h2>
          <p>
            Como mostram os cartões acima, a calculadora comum conta em base 10, e o tempo conta em base 60. Por isso
            esta ferramenta converte tudo em minutos, faz a conta com números inteiros e só no final volta a mostrar
            horas e minutos, sem erros de arredondamento. Se preferir fazer a conta no papel, siga os passos abaixo.
          </p>

          <h2>Como somar horas manualmente</h2>
          <ol>
            <li>Some todas as horas.</li>
            <li>Some todos os minutos.</li>
            <li>Divida o total de minutos por 60: o quociente vira horas e o resto continua como minutos.</li>
            <li>Junte as horas do passo 1 com as do passo 3.</li>
          </ol>
          <div className="example">
            <p>
              <strong>Exemplo:</strong> 3h45 + 2h30 + 1h50
            </p>
            <p>Horas: 3 + 2 + 1 = 6 h. Minutos: 45 + 30 + 50 = 125 min.</p>
            <p>125 ÷ 60 = 2 horas e sobram 5 minutos.</p>
            <p>
              Resultado: 6h + 2h05 = <strong>8h05</strong>.
            </p>
          </div>

          <BlogFigure
            src="/ilustracoes/somar-horas.svg"
            alt="Soma armada de 3h45 + 2h30 + 1h50: as horas dão 6h e os minutos 125, que viram 2h05, com resultado de 8h05"
            caption="Some horas e minutos em colunas separadas e transforme cada 60 minutos em 1 hora."
            width={1200}
            height={500}
          />

          <h2>Como subtrair horas manualmente</h2>
          <p>
            Subtraia horas de horas e minutos de minutos. Quando os minutos de cima forem menores que os de baixo,
            “pegue emprestada” 1 hora e transforme em 60 minutos — como no “vai um” da escola, só que com 60.
          </p>
          <div className="example">
            <p>
              <strong>Exemplo:</strong> 8h15 − 2h40
            </p>
            <ol>
              <li>
                Compare os minutos: 15 é menor que 40, então não dá para subtrair direto.
              </li>
              <li>
                Pegue 1 hora emprestada das 8 horas: ficam <strong>7 horas</strong>, e essa hora vira 60 minutos que se
                somam aos 15: 15 + 60 = <strong>75 minutos</strong>.
              </li>
              <li>Subtraia os minutos: 75 − 40 = 35 minutos.</li>
              <li>Subtraia as horas: 7 − 2 = 5 horas.</li>
            </ol>
            <p>
              Resultado: <strong>5h35</strong>.
            </p>
            <p>
              <strong>Atenção:</strong> no passo 2, “7 horas e 75 minutos” (que às vezes aparece escrito como 7h75) é só
              um rascunho da conta. Não é um horário válido — 75 minutos não cabem em uma hora — e nunca deve ser o
              resultado final.
            </p>
            <p>
              Para conferir, faça a conta inversa: 5h35 + 2h40 = 7 horas e 75 minutos = 7h + 1h15 = 8h15. ✔
            </p>
          </div>
          <p>
            Se a quantidade subtraída for maior que a inicial, o resultado é negativo: 1h00 − 2h15 ={" "}
            <strong>−1h15</strong>. A calculadora mostra o sinal de menos para deixar isso claro.
          </p>

          <h2>Como converter horas e minutos em decimal</h2>
          <p>
            Para multiplicar horas por um valor em reais, primeiro transforme os minutos em fração de hora:{" "}
            <strong>divida os minutos por 60</strong> e some às horas.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Horas e minutos</th>
                <th scope="col">Cálculo</th>
                <th scope="col">Hora decimal</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>6h15</td><td>6 + 15 ÷ 60</td><td>6,25</td></tr>
              <tr><td>6h40</td><td>6 + 40 ÷ 60</td><td>≈ 6,67</td></tr>
              <tr><td>8h10</td><td>8 + 10 ÷ 60</td><td>≈ 8,17</td></tr>
              <tr><td>8h45</td><td>8 + 45 ÷ 60</td><td>8,75</td></tr>
            </tbody>
          </table>
          <div className="example">
            <p>
              <strong>Pagamento por hora:</strong> 6h40 trabalhadas a R$ 30,00 a hora.
            </p>
            <p>
              6h40 = 6 + 40 ÷ 60 ≈ 6,6667 h. Valor: 6,6667 × R$ 30,00 = <strong>R$ 200,00</strong>.
            </p>
            <p>
              Se você multiplicasse 6,40 × 30, chegaria a R$ 192,00 — R$ 8,00 a menos só nessa conta.
            </p>
          </div>
          <p>
            Para converter em lote ou fazer o caminho inverso (decimal para horas), use o{" "}
            <Link href="/converter-hora-decimal">conversor de hora decimal</Link>. Se você tem um total só em minutos
            (como 150 min) e quer saber quantas horas são, use a{" "}
            <Link href="/calculadora-de-minutos">calculadora de minutos</Link>.
          </p>

          <h2>Exemplos práticos</h2>
          <h3>Fechar o cartão de ponto da semana</h3>
          <p>
            Lance as horas de cada dia como linhas de soma — por exemplo, 8h12, 7h58, 8h30, 8h05 e 7h40 — e veja o total
            semanal (40h25). Se você tem os horários de entrada e saída, a{" "}
            <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link> faz a conta de cada dia, já
            descontando o intervalo.
          </p>
          <h3>Cobrar um cliente como freelancer</h3>
          <p>
            Some as sessões de trabalho do projeto (1h45 + 2h20 + 0h50 = 4h55), informe o seu valor por hora e copie o
            resultado para a fatura ou orçamento.
          </p>
          <h3>Planejar o tempo de estudo</h3>
          <p>
            Defina uma meta, como 20 horas no mês, lance-a como soma e subtraia cada sessão de estudo concluída. O
            resultado mostra quanto falta; se ficar negativo, você passou da meta.
          </p>
          <h3>Descontar atrasos ou saídas antecipadas</h3>
          <p>
            Comece com a jornada prevista (8h00) e subtraia o atraso (0h25): restam 7h35. Para acompanhar o saldo ao
            longo de vários dias, a <Link href="/banco-de-horas">calculadora de banco de horas</Link> é mais prática.
          </p>

          <h2>Exemplos com escalas de trabalho brasileiras</h2>
          <p>
            Veja quantas horas rendem as escalas mais comuns no Brasil. Todos os valores abaixo podem ser conferidos na
            aba <strong>Horas trabalhadas</strong> e são verificados pelos testes automáticos do site.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Escala</th>
                <th scope="col">Horário e pausa</th>
                <th scope="col">Por dia</th>
                <th scope="col">Por semana</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>5x2 — 44 horas</td><td>08:00–17:48, 1h</td><td>8h48</td><td>44h (5 dias)</td></tr>
              <tr><td>6x1 — 44 horas</td><td>08:00–16:20, 1h</td><td>7h20</td><td>44h (6 dias)</td></tr>
              <tr><td>5x2 — 42 horas</td><td>08:00–17:24, 1h</td><td>8h24</td><td>42h (5 dias)</td></tr>
              <tr><td>5x2 — 40 horas</td><td>08:00–17:00, 1h</td><td>8h00</td><td>40h (5 dias)</td></tr>
              <tr><td>12x36</td><td>07:00–19:00, 1h</td><td>11h00 por plantão</td><td>varia com o mês</td></tr>
              <tr><td>Meio período</td><td>08:00–14:15, 15 min</td><td>6h00</td><td>30h (5 dias)</td></tr>
            </tbody>
          </table>
          <p>
            Com a <a href={legalSources.ec141.url} target="_blank" rel="noopener noreferrer">Emenda Constitucional nº 141/2026</a>, o limite da jornada normal cai de 44 para 42 e depois para 40 horas
            semanais; por isso as linhas de 42 e 40 horas ajudam a comparar o antes e o depois. Na escala 12x36, o total
            semanal muda conforme o número de plantões que caem em cada semana.
          </p>
          <div className="example">
            <p>
              <strong>Trabalho noturno:</strong> das 22:00 às 05:00 são 7 horas no relógio. Para trabalhadores urbanos,
              a CLT considera a hora noturna de 52 minutos e 30 segundos, então essas 7 horas contam como{" "}
              <strong>8 horas noturnas</strong>, com adicional de pelo menos 20%. Calcule o valor na{" "}
              <Link href="/adicional-noturno">calculadora de adicional noturno</Link>.
            </p>
          </div>
          <p>
            Os intervalos da tabela seguem a regra geral da <a href={legalSources.clt.url} target="_blank" rel="noopener noreferrer">CLT (art. 71)</a>: pelo menos 1 hora para jornadas acima de 6
            horas e 15 minutos para jornadas entre 4 e 6 horas. Convenções coletivas e contratos podem prever horários
            diferentes; confira sempre a sua escala.
          </p>
        </article>

        <section
          aria-labelledby="sobre-o-autor"
          className="mt-14 flex flex-col gap-4 rounded-2xl border border-sand-200 bg-paper p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <Image
            src={siteConfig.author.image}
            alt={`Foto de ${siteConfig.author.name}`}
            width={96}
            height={96}
            className="h-20 w-20 shrink-0 rounded-full border border-sand-200 object-cover sm:h-24 sm:w-24"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-muted">Sobre o autor</p>
            <h2 id="sobre-o-autor" className="mt-1 text-xl font-bold tracking-tight text-charcoal">
              {siteConfig.author.name}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">
              Escreve os artigos do blog e as explicações das calculadoras. As regras de cálculo e as fontes oficiais
              usadas estão documentadas na metodologia do site.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <Link href={siteConfig.author.url} rel="author" className="font-medium text-accent underline underline-offset-2">
                Conheça o autor
              </Link>
              <Link href="/metodologia" className="font-medium text-accent underline underline-offset-2">
                Ver a metodologia
              </Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="do-blog" className="mt-14">
          <h2 id="do-blog" className="text-2xl font-bold tracking-tight text-charcoal">
            Do blog
          </h2>
          <p className="mt-2 text-charcoal-soft">Guias passo a passo para entender e conferir as suas contas.</p>
          <ul className="mt-5 space-y-3">
            {getAllPosts().map((p) => (
              <li key={p.slug}>
                <Link
                  href={postPath(p.slug)}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-sand-200 bg-paper p-4 hover:border-accent"
                >
                  <span>
                    <span className="block font-semibold text-charcoal group-hover:text-accent">{p.title}</span>
                    <span className="mt-1 block text-xs text-stone-muted">
                      <time dateTime={p.published}>{formatPostDate(p.published)}</time>
                    </span>
                  </span>
                  <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/blog" className="font-medium text-accent underline underline-offset-2">
              Ver todos os artigos
            </Link>
          </p>
        </section>

        <Faq items={homeFaqs} withSchema={false} />

        <section aria-labelledby="outras-calculadoras" className="mt-14">
          <h2 id="outras-calculadoras" className="text-2xl font-bold tracking-tight text-charcoal">
            Outras calculadoras
          </h2>
          <p className="mt-2 text-charcoal-soft">Ferramentas específicas para jornada, salário e conversões de tempo.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {otherCalculators.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full items-start justify-between gap-3 rounded-xl border border-sand-200 bg-paper p-4 hover:border-accent"
                >
                  <span>
                    <span className="block font-semibold text-charcoal group-hover:text-accent">
                      {l.name}
                    </span>
                    <span className="mt-1 block text-sm text-stone-muted">{l.description}</span>
                  </span>
                  <ArrowRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="prose-content mt-14">
          <h2>Conclusão</h2>
          <p>
            Somar e subtrair horas fica simples quando se lembra que o tempo é contado em base 60. Para contas rápidas,
            use a calculadora no topo desta página; para entender o resultado, as explicações acima mostram o passo a
            passo. Se a sua dúvida envolve jornada de trabalho, comece pela{" "}
            <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link> e, se houver excedente, siga para a{" "}
            <Link href="/horas-extras">calculadora de horas extras</Link>.
          </p>
        </section>
      </div>
      </div>
    </>
  );
}
