import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { WorkedHoursCalculator } from "@/components/calculators/WorkedHoursCalculator";
import { workedHoursPage as meta } from "@/data/calculators";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: meta.title, description: meta.description, path: meta.path });

export default function Page() {
  return (
    <CalculatorPageLayout
      meta={meta}
      calculator={<WorkedHoursCalculator />}
      sources={["clt", "cf", "ec141"]}
      laborDisclaimer
      nextStep={
        <p>
          Com o total de horas em mãos, veja se houve excedente na{" "}
          <Link href="/horas-extras">calculadora de horas extras</Link> ou acompanhe o saldo no{" "}
          <Link href="/banco-de-horas">banco de horas</Link>.
        </p>
      }
    >
      <h2>O que são horas trabalhadas</h2>
      <p>
        Horas trabalhadas são o tempo efetivamente dedicado ao trabalho em um dia ou período: do registro de entrada ao
        de saída, <strong>descontados os intervalos de descanso</strong>. A CLT determina que os intervalos de descanso
        não são computados na duração do trabalho (art. 71, §2º), por isso o almoço não entra na conta.
      </p>
      <p>
        É o número que aparece no fechamento do cartão de ponto e serve de base para conferir a jornada, as horas extras
        e o banco de horas.
      </p>

      <h2>Como o cálculo funciona</h2>
      <ol>
        <li>Calcula-se o período total: saída − entrada.</li>
        <li>Desconta-se o intervalo informado.</li>
        <li>Se a saída for menor que a entrada, considera-se que ela ocorreu no dia seguinte (jornada que passa da meia-noite).</li>
        <li>No modo semana, somam-se os totais de cada dia em base 60.</li>
      </ol>
      <div className="example">
        <p><strong>Exemplo 1 — jornada comercial</strong></p>
        <p>Entrada 08:00, saída 17:48, intervalo de 1:00.</p>
        <p>17:48 − 08:00 = 9h48. Menos 1h de intervalo = <strong>8h48</strong> trabalhadas.</p>
      </div>
      <div className="example">
        <p><strong>Exemplo 2 — turno noturno</strong></p>
        <p>Entrada 22:00, saída 06:00, intervalo de 1:00.</p>
        <p>Até a meia-noite: 2h. Depois: 6h. Período = 8h. Menos 1h = <strong>7h</strong> trabalhadas.</p>
      </div>
      <div className="example">
        <p><strong>Exemplo 3 — semana</strong></p>
        <p>Segunda a sexta com 8h48 por dia: 5 × 8h48 = 40h240min = <strong>44h00</strong> na semana.</p>
      </div>

            <BlogFigure
        src="/ilustracoes/horas-trabalhadas.svg"
        alt="Linha do tempo de um dia de trabalho: 4 horas das 08:00 às 12:00, almoço de 1 hora até as 13:00 e mais 4 horas até as 17:00, totalizando 8 horas trabalhadas"
        caption="Das 08:00 às 17:00 são 9 horas no local; sem a hora de almoço, ficam 8 horas trabalhadas."
        width={1200}
        height={440}
      />

      <h2>Tempo decorrido, horas trabalhadas e horas pagas</h2>
      <p>
        São três números diferentes, e é comum confundi-los. O <strong>tempo decorrido</strong> vai da entrada à
        saída. As <strong>horas trabalhadas</strong> são esse tempo menos o intervalo de descanso, que não entra na
        jornada. As <strong>horas pagas</strong> dependem das regras de remuneração: a hora extra, por exemplo, vale
        mais que a hora normal.
      </p>
      <div className="example">
        <p><strong>Exemplo: entrada 08:00, saída 18:00, intervalo de 1h, jornada de 8h e hora de R$ 10,00</strong></p>
        <p>Tempo decorrido: 18:00 − 08:00 = <strong>10h</strong>.</p>
        <p>Horas trabalhadas: 10h − 1h de intervalo = <strong>9h</strong>.</p>
        <p>
          Horas pagas: 8h normais + 1h extra com adicional de 50%. A hora extra vale R$ 15,00, então o dia rende 8 ×
          R$ 10,00 + R$ 15,00 = <strong>R$ 95,00</strong>, o equivalente a 9,5 horas normais.
        </p>
      </div>

      <h2>Intervalo: o que diz a CLT</h2>
      <p>
        Pelo art. 71 da CLT, em trabalho contínuo com mais de 6 horas é obrigatório um intervalo para repouso ou
        alimentação de <strong>no mínimo 1 hora</strong> e, em regra, no máximo 2 horas. Quando o trabalho passa de 4
        horas sem exceder 6, o intervalo é de <strong>15 minutos</strong> (art. 71, §1º). A calculadora mostra um aviso
        quando o intervalo informado fica abaixo desses mínimos, mas acordos coletivos e regras de categorias específicas
        podem alterar esses limites.
      </p>

      <h2>Limites de jornada</h2>
      <p>
        A Constituição prevê jornada normal de até 8 horas diárias (art. 7º, XIII), assim como a CLT (art. 58). O limite
        semanal está mudando: a Emenda Constitucional nº 141/2026 reduz a jornada normal de 44 para{" "}
        <strong>42 horas semanais dois meses após a sua publicação</strong> (publicada em 16/10/2026) e para{" "}
        <strong>40 horas semanais um ano depois disso</strong>. Use a calculadora semanal para comparar o seu total com
        o limite aplicável ao seu contrato.
      </p>

      <h2>Exemplo: conferindo o cartão de ponto da semana</h2>
      <p>
        Os horários reais raramente são redondos. Veja uma semana hipotética com jornada prevista de 8h48 por dia (44
        horas semanais):
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Dia</th>
            <th scope="col">Entrada</th>
            <th scope="col">Saída</th>
            <th scope="col">Intervalo</th>
            <th scope="col">Trabalhado</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Segunda</td><td>08:02</td><td>17:51</td><td>1:00</td><td>8h49</td></tr>
          <tr><td>Terça</td><td>07:58</td><td>17:45</td><td>1:05</td><td>8h42</td></tr>
          <tr><td>Quarta</td><td>08:10</td><td>18:02</td><td>0:58</td><td>8h54</td></tr>
          <tr><td>Quinta</td><td>08:00</td><td>17:48</td><td>1:00</td><td>8h48</td></tr>
          <tr><td>Sexta</td><td>08:05</td><td>17:30</td><td>1:00</td><td>8h25</td></tr>
          <tr><td colSpan={4}><strong>Total da semana</strong></td><td><strong>43h38</strong></td></tr>
        </tbody>
      </table>
      <p>
        Comparando com as 44h00 previstas, a semana fechou com <strong>22 minutos a menos</strong>, quase todos na sexta,
        quando a saída foi às 17:30. Para acompanhar esse saldo ao longo do mês, leve os totais para a{" "}
        <Link href="/banco-de-horas">calculadora de banco de horas</Link>.
      </p>
      <p>
        Dica: anote os horários no mesmo dia, de preferência direto do registro de ponto. Reconstruir a semana de memória
        é a principal fonte de divergência com o espelho de ponto da empresa.
      </p>

      <p>
        Seu cartão tem quatro batidas por dia (entrada, saída e volta do almoço, saída)? A{" "}
        <Link href="/calculadora-de-ponto">calculadora de ponto</Link> recebe as batidas direto, compara cada dia com a
        jornada prevista e aplica a tolerância de 10 minutos da CLT.
      </p>

      <h2>Erros comuns e limitações</h2>
      <ul>
        <li>
          <strong>Somar horários como números decimais.</strong> 08:50 − 08:20 não é 0,30 hora: são 30 minutos, ou 0,5
          hora. Para converter, use o <Link href="/converter-hora-decimal">conversor de hora decimal</Link>.
        </li>
        <li>
          <strong>Esquecer de descontar o intervalo.</strong> O período entre entrada e saída não é igual às horas
          trabalhadas quando há pausa.
        </li>
        <li>
          <strong>Tolerância do ponto.</strong> A CLT (art. 58, §1º) não desconta nem conta como extra variações de até 5
          minutos por marcação, com limite de 10 minutos diários. A calculadora mostra o tempo exato e não aplica essa
          tolerância automaticamente.
        </li>
        <li>
          <strong>Mais de um intervalo.</strong> Se você teve várias pausas, some-as e informe o total no campo de
          intervalo (por exemplo, 1:00 + 0:15 = 1:15).
        </li>
        <li>
          <strong>Hora noturna.</strong> O total aqui é em horas de relógio. Para a hora noturna reduzida, use a{" "}
          <Link href="/adicional-noturno">calculadora de adicional noturno</Link>.
        </li>
      </ul>
      <p>
        Para somas livres de períodos, sem entrada e saída, a <Link href="/">calculadora de horas</Link> principal é mais
        direta.
      </p>
    </CalculatorPageLayout>
  );
}
