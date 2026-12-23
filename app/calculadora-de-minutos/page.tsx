import Link from "next/link";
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
