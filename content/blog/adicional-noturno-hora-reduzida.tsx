import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Quem trabalha à noite recebe mais, mas muita gente não sabe dizer <em>quanto</em> mais. A conta tem dois
        ingredientes: o <strong>adicional noturno</strong>, um percentual sobre a hora, e a <strong>hora noturna
        reduzida</strong>, que faz cada hora de relógio contar como mais de uma hora. Este guia explica os dois, mostra
        como converter os minutos passo a passo e traz exemplos com valores em reais.
      </p>

      <h2>O que conta como trabalho noturno</h2>
      <p>
        A Constituição garante que o trabalho noturno seja pago acima do diurno (art. 7º, IX). O horário considerado
        noturno depende da categoria:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Categoria</th>
            <th scope="col">Horário noturno</th>
            <th scope="col">Adicional mínimo</th>
            <th scope="col">Hora reduzida</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Urbano (CLT, art. 73)</td><td>22h às 5h</td><td>20%</td><td>Sim</td></tr>
          <tr><td>Doméstico (LC 150/2015, art. 14)</td><td>22h às 5h</td><td>20%</td><td>Sim</td></tr>
          <tr><td>Rural, lavoura (Lei 5.889/1973, art. 7º)</td><td>21h às 5h</td><td>25%</td><td>Não</td></tr>
          <tr><td>Rural, pecuária (Lei 5.889/1973, art. 7º)</td><td>20h às 4h</td><td>25%</td><td>Não</td></tr>
        </tbody>
      </table>
      <p>
        Esses percentuais são o mínimo da lei. Muitas convenções coletivas garantem mais (30%, 40% ou até 50%), então
        confira a da sua categoria antes de fazer a conta.
      </p>

      <h2>O que é a hora noturna reduzida</h2>
      <p>
        Para trabalhadores urbanos e domésticos, a hora noturna não tem 60 minutos: tem{" "}
        <strong>52 minutos e 30 segundos</strong> (CLT, art. 73, §1º). Na prática, a cada 52min30s de relógio
        trabalhados entre 22h e 5h, conta-se uma hora inteira.
      </p>
      <p>
        É por isso que o período das 22h às 5h, que tem 7 horas de relógio, vale <strong>8 horas noturnas</strong>: 420
        minutos ÷ 52,5 = 8. A hora reduzida vale para a jornada e para o pagamento: quem trabalha 7 horas de relógio
        nesse horário cumpre o equivalente a 8 horas.
      </p>
      <BlogFigure
        src="/blog/adicional-noturno-hora-reduzida.svg"
        alt="Linha do tempo das 22h às 5h: em cima, 7 blocos de 60 minutos de relógio; embaixo, os mesmos 420 minutos divididos em 8 blocos de 52min30s, ou 8 horas noturnas"
        caption="O mesmo período das 22h às 5h: 7 horas de relógio ou 8 horas noturnas de 52min30s."
        width={1200}
        height={520}
      />

      <h2>Como converter horas de relógio em horas noturnas</h2>
      <p>A conversão sempre segue a mesma regra. Você pode usar qualquer uma destas formas, que dão o mesmo resultado:</p>
      <ul>
        <li>
          <strong>Minutos de relógio ÷ 52,5</strong> = horas noturnas em decimal.
        </li>
        <li>
          <strong>Minutos de relógio × 8 ÷ 7</strong> = minutos noturnos.
        </li>
      </ul>
      <p>
        Só entram na conta os minutos trabalhados <strong>dentro</strong> do horário noturno. Se houve intervalo nesse
        período, desconte-o antes. Para saber quantos minutos há entre dois horários, use a{" "}
        <Link href="/diferenca-entre-horarios">diferença entre horários</Link>.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Tempo de relógio no horário noturno</th>
            <th scope="col">Equivale a (horas noturnas)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>30 min</td><td>0h34min17s</td></tr>
          <tr><td>1h</td><td>1h08min34s</td></tr>
          <tr><td>2h</td><td>2h17min09s</td></tr>
          <tr><td>3h</td><td>3h25min43s</td></tr>
          <tr><td>4h</td><td>4h34min17s</td></tr>
          <tr><td>5h</td><td>5h42min51s</td></tr>
          <tr><td>6h</td><td>6h51min26s</td></tr>
          <tr><td>7h (22h às 5h)</td><td>8h00min00s</td></tr>
        </tbody>
      </table>
      <p>
        Atenção ao formato: “6h51” é seis horas e cinquenta e um minutos. Em decimal, as mesmas 6h51min26s são cerca de
        6,86 horas. Se precisar trocar de um formato para o outro, use o{" "}
        <Link href="/converter-hora-decimal">conversor de hora decimal</Link>.
      </p>

      <h2>Como calcular o valor do adicional</h2>
      <ol>
        <li>Calcule o valor da sua hora diurna (por exemplo, salário ÷ 220 para jornada de 44 horas semanais).</li>
        <li>Conte os minutos de relógio trabalhados no horário noturno, sem os intervalos.</li>
        <li>Converta em horas noturnas (minutos ÷ 52,5), se a sua categoria tiver hora reduzida.</li>
        <li>Adicional = horas noturnas × valor da hora × percentual.</li>
      </ol>

      <h2>Exemplos passo a passo</h2>
      <p>Em todos os exemplos, o salário é de R$ 2.200,00 e o divisor é 220, então a hora diurna vale R$ 10,00.</p>

      <div className="example">
        <p><strong>Exemplo 1: turno das 23h às 5h (urbano)</strong></p>
        <p>Tempo no horário noturno: 23:00 às 05:00 = 6 horas = 360 minutos.</p>
        <p>Horas noturnas: 360 ÷ 52,5 ≈ 6,857 h (6h51min26s).</p>
        <p>
          Adicional: 6,857 × R$ 10,00 × 20% ≈ <strong>R$ 13,71</strong> por noite.
        </p>
      </div>

      <div className="example">
        <p><strong>Exemplo 2: turno das 17h à 1h, com intervalo das 20h às 21h</strong></p>
        <p>
          Só a parte das 22:00 à 01:00 é noturna: 3 horas = 180 minutos. O intervalo ficou fora do horário noturno, então
          não muda nada.
        </p>
        <p>Horas noturnas: 180 ÷ 52,5 ≈ 3,429 h (3h25min43s).</p>
        <p>
          Adicional: 3,429 × R$ 10,00 × 20% ≈ <strong>R$ 6,86</strong> por dia.
        </p>
      </div>

      <div className="example">
        <p><strong>Exemplo 3: o adicional no fim do mês</strong></p>
        <p>20 noites das 22:00 às 05:00 = 20 × 8 horas noturnas = 160 horas noturnas.</p>
        <p>
          Adicional do mês: 160 × R$ 10,00 × 20% = <strong>R$ 320,00</strong>.
        </p>
        <p>
          Sem a hora reduzida, a conta daria 140 horas (20 × 7) e R$ 280,00. A diferença de R$ 40,00 é justamente o
          efeito dos 52min30s.
        </p>
      </div>

      <div className="example">
        <p><strong>Exemplo 4: hora extra no horário noturno</strong></p>
        <p>
          A jornada termina às 22:00, mas o trabalhador fica até 23:30. São 90 minutos de hora extra, todos no horário
          noturno.
        </p>
        <p>Horas noturnas: 90 ÷ 52,5 ≈ 1,714 h.</p>
        <p>Hora noturna: R$ 10,00 + 20% = R$ 12,00. Hora extra noturna: R$ 12,00 + 50% = R$ 18,00.</p>
        <p>
          Valor: 1,714 × R$ 18,00 ≈ <strong>R$ 30,86</strong> (sem a hora reduzida seriam R$ 27,00).
        </p>
      </div>
      <p>
        No exemplo 4, o adicional noturno entra na base da hora extra, como prevê a Orientação Jurisprudencial 97 da
        SDI-1 do TST. Para outras situações de hora extra, veja o guia{" "}
        <Link href="/blog/como-calcular-horas-extras">como calcular horas extras</Link>.
      </p>

      <h2>Situações que mudam a conta</h2>
      <ul>
        <li>
          <strong>Trabalho rural.</strong> A lei do trabalhador rural não prevê hora reduzida: conta-se a hora de 60
          minutos, mas o adicional mínimo é de 25%.
        </li>
        <li>
          <strong>Jornada que passa das 5h.</strong> Quando a jornada é cumprida inteira no horário noturno e se estende
          depois das 5h, o TST entende que o adicional também vale para as horas prorrogadas (Súmula 60, II).
        </li>
        <li>
          <strong>Escala 12x36.</strong> O art. 59-A da CLT tem regra própria para a remuneração dessa escala, inclusive
          sobre a prorrogação do trabalho noturno. Confira o que diz a convenção coletiva da sua categoria.
        </li>
        <li>
          <strong>Convenção coletiva.</strong> Algumas convenções trocam a hora reduzida por um percentual maior de
          adicional. Nesse caso, vale o que estiver no acordo.
        </li>
        <li>
          <strong>Reflexos.</strong> O adicional noturno pago com habitualidade integra o salário (Súmula 60, I, do TST) e
          entra no cálculo de outras verbas, como férias, 13º salário e FGTS.
        </li>
      </ul>

      <h2>Como conferir no seu holerite</h2>
      <ol>
        <li>
          Some as horas trabalhadas no horário noturno de cada dia, já sem intervalos. A{" "}
          <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link> ajuda a fechar os totais da semana.
        </li>
        <li>Converta o total em horas noturnas, se tiver direito à hora reduzida.</li>
        <li>
          Compare com a linha “adicional noturno” do holerite. Alguns holerites mostram as horas em decimal (por
          exemplo, 160,00) e outros em hh:mm.
        </li>
        <li>
          Para fazer a conta sem planilha, use a <Link href="/adicional-noturno">calculadora de adicional noturno</Link>
          : ela aplica a hora reduzida e o percentual da sua categoria.
        </li>
      </ol>

      <h2>Resumo</h2>
      <p>
        Para urbanos e domésticos, o trabalho entre 22h e 5h tem adicional mínimo de 20% e hora de 52min30s: cada 7
        horas de relógio valem 8 horas noturnas. Para converter, divida os minutos de relógio por 52,5 e multiplique o
        resultado pelo valor da hora e pelo percentual. Trabalhadores rurais não têm hora reduzida, mas recebem no
        mínimo 25%. As contas deste guia são estimativas para conferência e não substituem o cálculo da folha de
        pagamento; convenções coletivas podem prever regras diferentes. Veja também a{" "}
        <Link href="/metodologia">metodologia</Link> do site.
      </p>
    </>
  );
}
