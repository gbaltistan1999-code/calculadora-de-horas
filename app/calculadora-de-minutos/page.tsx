import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { MinutesCalculator } from "@/components/calculators/MinutesCalculator";
import { minutesPage as meta } from "@/data/calculators";
import { formatDecimal, formatHM, formatInteger } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: meta.title, description: meta.description, path: meta.path });

/** Conversion table rows, computed with the same functions as the calculator. */
const TABLE = [15, 30, 45, 60, 90, 100, 120, 150, 180, 200, 240, 300, 360, 480, 500, 600, 720, 1000, 1440];

export default function Page() {
  return (
    <CalculatorPageLayout
      meta={meta}
      calculator={<MinutesCalculator />}
      nextStep={
        <p>
          Precisa somar horas e minutos juntos, como 2h45 + 1h30? Use a{" "}
          <Link href="/">calculadora de horas e minutos</Link>. Para multiplicar pelo valor da hora, converta para{" "}
          <Link href="/converter-hora-decimal">hora decimal</Link>.
        </p>
      }
    >
      <h2>Como converter minutos em horas</h2>
      <p>
        Uma hora tem 60 minutos. Para transformar minutos em horas, <strong>divida por 60</strong>: o resultado inteiro
        são as horas, e o que sobra continua como minutos.
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> 150 minutos.
        </p>
        <p>150 ÷ 60 = 2, com resto 30 (porque 2 × 60 = 120 e 150 − 120 = 30).</p>
        <p>
          Resultado: <strong>2 horas e 30 minutos (2h30)</strong>.
        </p>
      </div>

            <BlogFigure
        src="/ilustracoes/calculadora-de-minutos.svg"
        alt="150 minutos divididos em dois blocos de 60 minutos e um de 30 minutos, que somam 2 horas e 30 minutos, ou 2,5 horas"
        caption="Cada 60 minutos formam uma hora; o que sobra continua como minutos."
        width={1200}
        height={420}
      />

      <h2>Como converter horas em minutos</h2>
      <p>
        Faça o caminho inverso: <strong>multiplique as horas por 60</strong> e some os minutos que sobraram.
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> 3h20 = 3 × 60 + 20 = <strong>200 minutos</strong>.
        </p>
      </div>

      <h2>O erro mais comum: 100 minutos não é 1 hora</h2>
      <p>
        Como estamos acostumados a contar de 10 em 10, é fácil achar que 100 minutos são “1 hora cheia” ou escrever 1h40
        como 1,40. Os dois estão errados:
      </p>
      <ul>
        <li>
          <strong>100 minutos = 1h40</strong>, porque 100 − 60 = 40.
        </li>
        <li>
          <strong>1h40 em decimal é 1,67 h</strong> (40 ÷ 60 ≈ 0,67), e não 1,40.
        </li>
      </ul>
      <p>
        Essa diferença importa quando você multiplica horas por um valor em reais. Veja mais em{" "}
        <Link href="/blog/hora-decimal-o-que-e">hora decimal: o que é e como converter</Link>.
      </p>

      <h2>Tabela de minutos em horas</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Minutos</th>
            <th scope="col">Horas e minutos</th>
            <th scope="col">Hora decimal</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map((m) => (
            <tr key={m}>
              <td>{formatInteger(m)} min</td>
              <td>{formatHM(m)}</td>
              <td>{formatDecimal(m / 60)} h</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Exemplos práticos</h2>
      <h3>Duração de um filme ou série</h3>
      <p>
        Um filme de 135 minutos dura 135 ÷ 60 = 2 horas e 15 minutos (<strong>2h15</strong>). Começando às 20:00, termina
        às 22:15.
      </p>
      <h3>Carga horária de aulas</h3>
      <p>
        Seis aulas de 50 minutos somam 6 × 50 = 300 minutos, ou seja, <strong>5 horas</strong> por dia. Em uma semana de 5
        dias, são 1.500 minutos = 25 horas.
      </p>
      <h3>Atrasos acumulados no mês</h3>
      <p>
        Atrasos de 12, 8, 25 e 15 minutos somam 60 minutos = <strong>1 hora</strong>. Use o modo{" "}
        <strong>Somar minutos</strong> e digite “12 8 25 15”. Para acompanhar o saldo com as horas extras, veja a{" "}
        <Link href="/banco-de-horas">calculadora de banco de horas</Link>.
      </p>
      <h3>Treinos da semana</h3>
      <p>
        Três treinos de 45 minutos somam 135 minutos = <strong>2h15</strong> por semana. A meta de 150 minutos semanais
        de atividade física equivale a 2h30.
      </p>

      <h2>Como fazer a conta na calculadora do celular</h2>
      <p>
        A calculadora do celular não tem a função “resto”, mas dá para chegar lá em três passos. Veja com 150 minutos:
      </p>
      <ol>
        <li>Divida por 60: 150 ÷ 60 = 2,5.</li>
        <li>A parte inteira são as horas: <strong>2</strong>.</li>
        <li>Multiplique o que sobrou depois da vírgula por 60: 0,5 × 60 = <strong>30</strong> minutos.</li>
      </ol>
      <p>
        Resultado: 2h30. O cuidado é não parar no passo 1: “2,5” não quer dizer 2 horas e 5 minutos, e sim 2 horas e
        meia.
      </p>

      <h2>Minutos no trabalho: atrasos, tolerância e deslocamento</h2>
      <p>
        No trabalho, os minutos pequenos são os que mais somem da conta, justamente porque parecem não importar. Três
        situações comuns:
      </p>
      <ul>
        <li>
          <strong>Atrasos repetidos.</strong> Chegar 7 minutos atrasado em 4 dias dá 28 minutos no mês. Pela CLT,
          variações de até 5 minutos por marcação, com limite de 10 por dia, não são descontadas; acima disso, conta o
          tempo inteiro. A <Link href="/calculadora-de-ponto">calculadora de ponto</Link> aplica essa regra por você.
        </li>
        <li>
          <strong>Deslocamento.</strong> 50 minutos por dia entre ida e volta, em 22 dias úteis, somam 1.100 minutos:{" "}
          <strong>18h20</strong> no mês, mais do que dois dias inteiros de trabalho de 8 horas.
        </li>
        <li>
          <strong>Pausas curtas.</strong> Cinco pausas de 10 minutos somam 50 minutos. Se o seu ponto mostra menos horas
          do que você esperava, vale somar essas pausas e conferir.
        </li>
      </ul>

      <h2>Carga horária de cursos e aulas gravadas</h2>
      <p>
        Cursos online costumam informar a duração de cada vídeo em minutos, e o certificado pede a carga horária em
        horas. Um curso com 40 vídeos de 12 minutos tem 40 × 12 = 480 minutos, ou seja, <strong>8 horas</strong>. Se os
        vídeos têm durações diferentes, cole todas na opção <strong>Somar minutos</strong>, separadas por espaço, e a
        calculadora mostra o total em horas.
      </p>

      <h2>Minutos, horas, dias e segundos</h2>
      <ul>
        <li>1 hora = 60 minutos = 3.600 segundos</li>
        <li>1 dia = 24 horas = 1.440 minutos</li>
        <li>1 semana = 168 horas = 10.080 minutos</li>
      </ul>
      <p>
        A calculadora mostra o resultado em todos esses formatos e, a partir de 24 horas, também em dias (por exemplo,
        1.590 minutos = 1 dia e 2h30).
      </p>
    </CalculatorPageLayout>
  );
}
