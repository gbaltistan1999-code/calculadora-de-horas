import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { PontoCalculator } from "@/components/calculators/PontoCalculator";
import { pontoPage as meta } from "@/data/calculators";
import { formatHM } from "@/lib/format";
import {
  applyTolerance,
  EXAMPLE_WEEK,
  EXAMPLE_WEEKDAY,
  expectedForDay,
  parseExpected,
  parsePunchRow,
  summarizeWeek,
  WEEK_DAYS,
} from "@/lib/ponto";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: meta.title, description: meta.description, path: meta.path });

const signed = (m: number) => (m > 0 ? `+${formatHM(m)}` : formatHM(m));

/* The example week is computed with the calculator's own functions, so the text and the tool always agree. */
const expectedDay = (() => {
  const r = parseExpected(EXAMPLE_WEEKDAY);
  return r.ok ? r.minutes : 0;
})();
const exampleRows = EXAMPLE_WEEK.map((row) => parsePunchRow(row));
const example = summarizeWeek(exampleRows.map((day, i) => ({ day, expected: expectedForDay(i, expectedDay, 0) })));
const exampleRaw = summarizeWeek(
  exampleRows.map((day, i) => ({ day, expected: expectedForDay(i, expectedDay, 0) })),
  false,
);

/** Worked time against an 8-hour day, to show the tolerance rule. */
const TOLERANCE_CASES = [484, 490, 492, 472, 460];

export default function Page() {
  return (
    <CalculatorPageLayout
      meta={meta}
      calculator={<PontoCalculator />}
      sources={["clt", "cf", "ec141"]}
      laborDisclaimer
      nextStep={
        <p>
          Sobraram horas no fim da semana? Veja quanto elas valem na{" "}
          <Link href="/horas-extras">calculadora de horas extras</Link> ou acompanhe o saldo do mês no{" "}
          <Link href="/banco-de-horas">banco de horas</Link>. Se o holerite mostra as horas com vírgula, use o{" "}
          <Link href="/converter-hora-decimal">conversor de hora decimal</Link>.
        </p>
      }
    >
      <h2>Como usar a calculadora de ponto</h2>
      <ol>
        <li>
          <strong>Informe a sua jornada.</strong> Digite quantas horas você deve trabalhar por dia de segunda a sexta e,
          se for o caso, no sábado. Quem trabalha 42 horas em cinco dias, por exemplo, tem jornada de 8h24.
        </li>
        <li>
          <strong>Copie as batidas do ponto.</strong> Para cada dia, digite a entrada, a saída para o intervalo, a volta
          e a saída. Pode digitar só os números: “758” vira 07:58.
        </li>
        <li>
          <strong>Confira o resultado.</strong> A calculadora mostra o total de cada dia, o saldo diário, o total da
          semana e quanto ficou de hora a mais e de hora a menos.
        </li>
        <li>
          <strong>Guarde ou compare.</strong> Copie o resultado ou baixe a planilha em CSV, que abre no Excel, para
          comparar com o espelho de ponto da empresa.
        </li>
      </ol>
      <p>
        Na primeira vez, clique em <strong>Preencher exemplo</strong> para ver uma semana pronta. Se os horários se
        repetem, preencha a segunda-feira e use <strong>Repetir segunda até sexta</strong>.
      </p>

      <h2>Como ler o seu cartão de ponto</h2>
      <p>
        O cartão de ponto, ou espelho de ponto, é o relatório com todas as marcações do mês. Na maioria das empresas
        cada dia tem quatro batidas, sempre na mesma ordem:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Batida</th>
            <th scope="col">O que significa</th>
            <th scope="col">Exemplo</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1ª: entrada</td><td>Começo do expediente</td><td>07:58</td></tr>
          <tr><td>2ª: saída para o intervalo</td><td>Saída para o almoço</td><td>12:00</td></tr>
          <tr><td>3ª: volta do intervalo</td><td>Retorno do almoço</td><td>13:00</td></tr>
          <tr><td>4ª: saída</td><td>Fim do expediente</td><td>17:30</td></tr>
        </tbody>
      </table>
      <p>
        O tempo de almoço não entra na conta: só vale o tempo entre a 1ª e a 2ª batida e entre a 3ª e a 4ª (CLT, art.
        71, §2º). Em dias com meio expediente costuma haver só duas batidas. Nesse caso, preencha a entrada e a saída e
        deixe as colunas do intervalo em branco.
      </p>
      <p>
        Alguns espelhos de ponto trazem colunas a mais, como “horas extras”, “atrasos” e “banco”. É justamente o que
        você confere aqui: se os seus totais baterem com os do relatório, ótimo. Se não baterem, a diferença costuma
        estar em uma batida esquecida, em um ajuste manual ou na forma de aplicar a tolerância.
      </p>

      <h2>Como calcular um dia de ponto, passo a passo</h2>
      <div className="example">
        <p><strong>Batidas: 07:58, 12:00, 13:00 e 17:30. Jornada de 8h24.</strong></p>
        <p>1. Manhã: de 07:58 até 12:00 são 4h02.</p>
        <p>2. Tarde: de 13:00 até 17:30 são 4h30.</p>
        <p>3. Total do dia: 4h02 + 4h30 = <strong>8h32</strong>.</p>
        <p>4. Diferença: 8h32 − 8h24 = +0h08. Como são só 8 minutos, a tolerância se aplica e o saldo do dia fica zerado.</p>
      </div>
      <p>
        Faça a conta sempre em horas e minutos. Somar os horários como se fossem números decimais (4,02 + 4,30 = 8,32)
        até parece funcionar nesse caso, mas erra assim que os minutos passam de 60: 4h45 + 3h30 é 8h15, e não 7,75.
        Para entender por quê, veja o guia{" "}
        <Link href="/blog/como-somar-horas-e-minutos">como somar horas e minutos sem errar</Link>.
      </p>

            <BlogFigure
        src="/ilustracoes/calculadora-de-ponto.svg"
        alt="Cartão de ponto com as batidas 07:58, 12:00, 13:00 e 17:30: manhã de 4h02 e tarde de 4h30, total de 8h32 para uma jornada de 8h24"
        caption="As quatro batidas formam dois períodos; a diferença de 8 minutos para a jornada fica dentro da tolerância."
        width={1200}
        height={460}
      />

      <h2>A tolerância de 5 e 10 minutos</h2>
      <p>
        Ninguém bate o ponto exatamente no mesmo minuto todos os dias, e a lei leva isso em conta. Pelo art. 58, §1º,
        da CLT, variações de até <strong>5 minutos por marcação</strong>, com limite de <strong>10 minutos por
        dia</strong>, não são descontadas do salário nem pagas como hora extra.
      </p>
      <p>
        O detalhe que mais gera dúvida é o que acontece quando o limite é ultrapassado. Não se paga só o que passou de
        10 minutos: o TST entende que conta <strong>o tempo inteiro</strong> (Súmula 366). Veja como fica para quem tem
        jornada de 8 horas:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Trabalhou</th>
            <th scope="col">Diferença</th>
            <th scope="col">O que conta</th>
          </tr>
        </thead>
        <tbody>
          {TOLERANCE_CASES.map((worked) => {
            const diff = worked - 480;
            const counted = applyTolerance(diff);
            return (
              <tr key={worked}>
                <td>{formatHM(worked)}</td>
                <td>{signed(diff)}</td>
                <td>
                  {counted === 0
                    ? diff > 0
                      ? "Nada: dentro da tolerância"
                      : "Nada é descontado"
                    : counted > 0
                      ? `${formatHM(counted)} a mais (todos os minutos)`
                      : `${formatHM(-counted)} a menos`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        A calculadora aplica a regra pelo total do dia, porque não sabe o horário contratado de cada batida. Na prática,
        o limite de 5 minutos por marcação também pesa: se você chegou 7 minutos antes e saiu no horário, a variação
        daquela batida já passou de 5 minutos, mesmo com o dia abaixo de 10. Algumas convenções coletivas tratam da
        tolerância de outro jeito. Se esse for o seu caso, desmarque a opção e confira as regras da sua categoria.
      </p>

      <h2>Exemplo: uma semana inteira</h2>
      <p>
        Esta é a semana que aparece quando você clica em “Preencher exemplo”: jornada de 8h24 de segunda a sexta,
        totalizando 42 horas, sem expediente no sábado.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Dia</th>
            <th scope="col">Batidas</th>
            <th scope="col">Trabalhado</th>
            <th scope="col">Diferença</th>
            <th scope="col">Saldo do dia</th>
          </tr>
        </thead>
        <tbody>
          {example.days.map((d, i) =>
            d.filled ? (
              <tr key={WEEK_DAYS[i]}>
                <td>{WEEK_DAYS[i]}</td>
                <td>{EXAMPLE_WEEK[i].filter(Boolean).join(" · ")}</td>
                <td>{formatHM(d.worked)}</td>
                <td>{signed(d.diff)}</td>
                <td>{d.counted === 0 && d.diff !== 0 ? "0h00 (tolerância)" : signed(d.counted)}</td>
              </tr>
            ) : null,
          )}
        </tbody>
      </table>
      <p>
        Na semana, foram <strong>{formatHM(example.worked)}</strong> trabalhadas para {formatHM(example.expected)}{" "}
        previstas. Somando os dias que passaram da tolerância, ficaram {formatHM(example.extra)} a mais (quarta e
        sexta) e {formatHM(example.missing)} a menos (o atraso de quinta), com saldo de{" "}
        <strong>{signed(example.balance)}</strong>.
      </p>
      <p>
        Repare na terça: o funcionário chegou às 08:10 e trabalhou exatamente 10 minutos a menos, o limite da
        tolerância, então nada é descontado. Sem a tolerância, o saldo da semana seria {signed(exampleRaw.balance)}. A
        calculadora também aponta a sexta-feira, em que o intervalo foi de 40 minutos: para quem trabalha mais de 6
        horas, a CLT prevê no mínimo 1 hora de intervalo (art. 71).
      </p>

      <h2>Horas a mais, horas a menos e saldo: qual número usar</h2>
      <p>A calculadora mostra os três porque cada um serve para uma situação:</p>
      <ul>
        <li>
          <strong>Sem banco de horas</strong>, cada dia é fechado separadamente. As horas a mais são pagas como horas
          extras, com adicional de pelo menos 50%, e as horas a menos podem ser descontadas. Use os dois números
          separados.
        </li>
        <li>
          <strong>Com banco de horas ou acordo de compensação</strong> (CLT, art. 59), as horas a mais e a menos se
          compensam, e o que importa é o <strong>saldo</strong>. Veja como funciona no guia{" "}
          <Link href="/blog/banco-de-horas-como-funciona">banco de horas: como funciona e o que diz a CLT</Link>.
        </li>
      </ul>
      <p>
        Se não souber qual é o seu caso, a resposta está no contrato de trabalho, no acordo de banco de horas ou na
        convenção coletiva. Na dúvida, pergunte ao RH como as horas são fechadas na sua empresa.
      </p>

      <h2>Os limites da lei que o ponto ajuda a conferir</h2>
      <ul>
        <li>
          <strong>Jornada normal:</strong> até 8 horas por dia (CF, art. 7º, XIII, e CLT, art. 58). Com a Emenda
          Constitucional nº 141/2026, o limite semanal caiu de 44 para 42 horas em 16/12/2026 e cai para 40 horas um ano
          depois.
        </li>
        <li>
          <strong>Horas extras:</strong> no máximo 2 por dia (CLT, art. 59), salvo regimes especiais, como a escala
          12x36.
        </li>
        <li>
          <strong>Intervalo para almoço:</strong> de 1 a 2 horas para jornadas acima de 6 horas, e de 15 minutos para
          jornadas entre 4 e 6 horas (CLT, art. 71).
        </li>
        <li>
          <strong>Descanso entre dois dias:</strong> pelo menos 11 horas seguidas entre o fim de uma jornada e o início
          da seguinte (CLT, art. 66). A calculadora avisa quando isso não acontece.
        </li>
      </ul>

      <h2>Quem é obrigado a ter controle de ponto</h2>
      <p>
        Empresas com mais de 20 empregados precisam registrar a entrada e a saída de cada um, em registro manual,
        mecânico ou eletrônico (CLT, art. 74, §2º). A lei também permite o <strong>ponto por exceção</strong>, em que só
        se anotam as horas fora do normal, desde que haja acordo individual escrito, convenção ou acordo coletivo (§4º).
      </p>
      <p>
        Vale guardar uma cópia do seu espelho de ponto todo mês, ou pelo menos uma foto. Se algum dia houver diferença
        entre o que você trabalhou e o que foi pago, esse registro é a forma mais simples de conferir.
      </p>

      <h2>Erros comuns ao conferir o ponto</h2>
      <ul>
        <li>
          <strong>Contar o intervalo como trabalho.</strong> O total do dia vai da entrada até a saída, menos o almoço.
        </li>
        <li>
          <strong>Misturar formatos.</strong> “7,50” no holerite costuma ser 7 horas e meia (7h30), e não 7h50.
        </li>
        <li>
          <strong>Achar que a tolerância é de 10 minutos por batida.</strong> São 5 minutos por marcação e 10 no dia
          inteiro.
        </li>
        <li>
          <strong>Esquecer a virada da meia-noite.</strong> Em turnos noturnos, a saída às 02:00 é no dia seguinte. A
          calculadora entende isso sozinha. Para o adicional, use a{" "}
          <Link href="/adicional-noturno">calculadora de adicional noturno</Link>.
        </li>
        <li>
          <strong>Usar a jornada errada.</strong> Quem trabalha 42 horas em cinco dias tem jornada diária de 8h24, e não
          de 8 horas.
        </li>
      </ul>
      <p>
        Precisa só do total de um dia, com entrada, saída e intervalo? Use a{" "}
        <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link>. Os cálculos seguem os critérios
        descritos na <Link href="/metodologia">metodologia</Link> do site.
      </p>
    </CalculatorPageLayout>
  );
}
