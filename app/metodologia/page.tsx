import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { legalSources } from "@/data/legal-sources";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Metodologia: Como as Calculadoras de Horas Funcionam",
  description:
    "Veja as fórmulas de cada calculadora, como os resultados são arredondados, como os cálculos são testados e quais regras da CLT são usadas.",
  path: "/metodologia",
});

const sources = [legalSources.cf, legalSources.clt, legalSources.ec141, legalSources.rural, legalSources.domestico];

export default function Page() {
  return (
    <StaticPage
      title="Metodologia"
      crumb="Metodologia"
      path="/metodologia"
      lead="Como cada calculadora faz as contas, como os resultados são verificados e quais são os limites das estimativas."
      updated={siteConfig.lastUpdated}
    >
      <h2>O princípio: tudo em minutos inteiros</h2>
      <p>
        Toda duração digitada é convertida em <strong>minutos inteiros</strong> antes de qualquer operação: 7h20 vira
        440 minutos. A conta é feita com números inteiros e só no final o resultado volta a aparecer como horas e minutos
        (formato 7h20 ou 07:20), hora decimal ou reais. Assim não há o erro de base 10 da calculadora comum nem perdas de
        arredondamento no meio da conta.
      </p>

      <h2>As fórmulas de cada calculadora</h2>
      <h3>Somar e subtrair horas</h3>
      <p>
        Total = soma das linhas de adição − soma das linhas de subtração, em minutos. O resultado pode passar de 24 horas
        (é uma duração, não um horário) e pode ser negativo.
      </p>
      <h3>Horas trabalhadas</h3>
      <p>
        Horas trabalhadas = (saída − entrada) − intervalo. Se a saída for menor que a entrada, a calculadora entende que
        o turno terminou no dia seguinte e soma 24 horas à saída. Entrada igual à saída, ou intervalo maior que o turno,
        gera um aviso em vez de um resultado.
      </p>
      <h3>Diferença entre horários</h3>
      <p>
        Diferença = horário final − horário inicial; se o final for menor, soma-se 24 horas (passagem da meia-noite).
        Horários iguais dão zero, ou 24 horas se você marcar a opção de dia inteiro.
      </p>
      <h3>Hora decimal</h3>
      <p>
        Decimal = minutos ÷ 60 (7h30 = 7,5). No sentido inverso, minutos = decimal × 60, arredondado ao minuto mais
        próximo (7,33 h = 440 minutos = 7h20). Na tela, a hora decimal aparece com até 2 casas.
      </p>
      <h3>Horas extras</h3>
      <ol>
        <li>Hora normal = salário mensal ÷ divisor (220, 210, 200 ou outro), ou o valor da hora informado.</li>
        <li>Hora extra = hora normal × (1 + percentual ÷ 100). Com 50%, multiplica-se por 1,5.</li>
        <li>Total = horas extras em decimal × hora extra.</li>
      </ol>
      <p>
        A hora normal é usada com todas as casas decimais; só o valor final é arredondado ao centavo. O adicional mínimo
        de 50% vem da Constituição (art. 7º, XVI) e da CLT (art. 59, §1º).
      </p>
      <h3>Banco de horas</h3>
      <p>
        Saldo = soma de (horas trabalhadas − horas previstas) de cada dia. Saldo positivo é crédito; negativo é débito.
      </p>
      <h3>Adicional noturno</h3>
      <p>
        A calculadora mede quantos minutos do turno caem dentro do período noturno e aplica o adicional sobre eles. Os
        padrões seguem a lei e podem ser alterados:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Categoria</th>
            <th scope="col">Período noturno</th>
            <th scope="col">Adicional mínimo</th>
            <th scope="col">Hora reduzida</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Urbano (CLT, art. 73)</td><td>22:00 às 05:00</td><td>20%</td><td>Sim, 52min30s</td></tr>
          <tr><td>Doméstico (LC 150/2015)</td><td>22:00 às 05:00</td><td>20%</td><td>Sim, 52min30s</td></tr>
          <tr><td>Rural — lavoura (Lei 5.889/1973)</td><td>21:00 às 05:00</td><td>25%</td><td>Não</td></tr>
          <tr><td>Rural — pecuária (Lei 5.889/1973)</td><td>20:00 às 04:00</td><td>25%</td><td>Não</td></tr>
        </tbody>
      </table>
      <p>
        Com a hora reduzida, cada 52 minutos e 30 segundos reais contam como 1 hora noturna: 7 horas no relógio (22:00
        às 05:00) equivalem a 8 horas noturnas.
      </p>

      <h2>Como os cálculos são verificados</h2>
      <ul>
        <li>
          A lógica de cálculo fica separada da interface, em funções que não dependem da tela. Isso permite testá-las
          isoladamente.
        </li>
        <li>
          Cada função é verificada por <strong>testes automatizados</strong> com exemplos conferidos à mão, como 7h20 +
          1h50 = 9h10, 22:00 às 06:00 = 8h00, R$ 2.200 ÷ 220 = R$ 10,00 por hora e 22:00 às 05:00 = 8 horas noturnas.
        </li>
        <li>
          As escalas brasileiras mostradas na página inicial (5x2, 6x1, 12x36, meio período e turno noturno) também têm
          testes próprios: se uma conta mudar, a publicação do site é interrompida até a correção.
        </li>
        <li>Os testes rodam a cada alteração do site, antes de qualquer nova versão ir ao ar.</li>
      </ul>

      <h2>Arredondamento</h2>
      <ul>
        <li>Horas e minutos: sempre exatos, sem arredondamento.</li>
        <li>Hora decimal exibida: até 2 casas (7h20 ≈ 7,33).</li>
        <li>Reais: arredondados ao centavo apenas no resultado final, com meio centavo arredondado para cima.</li>
      </ul>

      <h2>O que as estimativas não incluem</h2>
      <p>
        Os valores em reais são <strong>estimativas brutas</strong>. Eles não incluem descontos de INSS e imposto de
        renda, reflexos em descanso semanal remunerado (DSR), férias, 13º salário e FGTS, nem regras de convenções e
        acordos coletivos, que podem prever percentuais e horários diferentes. Use os resultados para entender e conferir
        as contas; eles <strong>não substituem o cálculo oficial da folha de pagamento</strong> nem a orientação de um
        advogado, contador ou do RH. Veja também o <Link href="/aviso-legal">Aviso Legal</Link>.
      </p>

      <h2>Autoria</h2>
      <p>
        Esta metodologia e os textos do site são escritos por{" "}
        <Link href={siteConfig.author.url}>{siteConfig.author.name}</Link>.
      </p>

      <h2>Fontes oficiais</h2>
      <p>As regras trabalhistas usadas nas calculadoras seguem o texto oficial publicado em planalto.gov.br:</p>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p>
        Textos legais consultados em {siteConfig.lastUpdated}. Leis e entendimentos dos tribunais mudam; se encontrar
        uma informação desatualizada ou um erro de cálculo, avise pela página de <Link href="/contato">Contato</Link>.
      </p>
    </StaticPage>
  );
}
