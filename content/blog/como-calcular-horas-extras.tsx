import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Saber quanto valem as suas horas extras parece complicado, mas a conta tem só quatro passos: descobrir quantas
        horas passaram da jornada, transformar esse tempo em decimal, achar o valor da hora normal e aplicar o
        adicional. Neste guia, fazemos a conta completa de uma semana real de cartão de ponto, do horário de entrada
        até o valor em reais.
      </p>

      <h2>O que conta como hora extra</h2>
      <p>
        Hora extra é todo o tempo trabalhado além da jornada normal do seu contrato. Se o contrato prevê 8 horas por
        dia e você trabalhou 9h30, fez <strong>1h30 de hora extra</strong> naquele dia.
      </p>
      <p>Três regras da CLT e da Constituição ajudam a entender o cálculo:</p>
      <ul>
        <li>
          <strong>Adicional mínimo de 50%.</strong> A hora extra vale pelo menos 50% a mais que a hora normal
          (Constituição, art. 7º, XVI; CLT, art. 59, §1º). A convenção coletiva da sua categoria pode prever mais.
        </li>
        <li>
          <strong>Limite de 2 horas extras por dia</strong>, em regra (CLT, art. 59).
        </li>
        <li>
          <strong>Tolerância de 5 minutos por marcação</strong>, com limite de 10 minutos por dia: dentro desse limite,
          as pequenas variações do ponto não contam como hora extra (CLT, art. 58, §1º). Se passar dos 10 minutos, o
          tempo todo é considerado, segundo o entendimento do TST (Súmula 366).
        </li>
      </ul>

      <h2>O cálculo em 4 passos</h2>
      <BlogFigure
        src="/blog/horas-extras-passos.svg"
        width={1000}
        height={460}
        alt="Quatro passos: 1, horas extras em hh:mm; 2, converter para decimal; 3, valor da hora normal; 4, multiplicar pela hora com adicional"
        caption="Do cartão de ponto ao valor em reais."
      />
      <ol>
        <li>
          <strong>Some as horas extras</strong> de cada dia (horas trabalhadas − jornada do dia).
        </li>
        <li>
          <strong>Converta o total para hora decimal</strong>: divida os minutos por 60. 4h15 = 4,25 h.
        </li>
        <li>
          <strong>Ache o valor da hora normal</strong>: salário mensal ÷ divisor de horas do mês.
        </li>
        <li>
          <strong>Multiplique</strong>: horas extras em decimal × hora normal × 1,5 (para 50%) ou × 2 (para 100%).
        </li>
      </ol>

      <h2>Exemplo completo: uma semana de cartão de ponto</h2>
      <p>
        Ana tem contrato de <strong>8 horas por dia, de segunda a sexta</strong> (40 horas semanais), com 1 hora de
        almoço, e salário de <strong>R$ 2.400,00</strong>. A convenção da categoria prevê adicional de 50%. Estes foram
        os horários da semana:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Dia</th>
            <th scope="col">Entrada</th>
            <th scope="col">Saída</th>
            <th scope="col">Trabalhado</th>
            <th scope="col">Hora extra</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Segunda</td><td>08:00</td><td>18:30</td><td>9h30</td><td>1h30</td></tr>
          <tr><td>Terça</td><td>08:00</td><td>17:00</td><td>8h00</td><td>—</td></tr>
          <tr><td>Quarta</td><td>08:00</td><td>19:00</td><td>10h00</td><td>2h00</td></tr>
          <tr><td>Quinta</td><td>07:57</td><td>17:04</td><td>8h07</td><td>— (tolerância)</td></tr>
          <tr><td>Sexta</td><td>08:00</td><td>17:45</td><td>8h45</td><td>0h45</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>44h22</strong></td><td><strong>4h15</strong></td></tr>
        </tbody>
      </table>
      <p>
        Na quinta, Ana chegou 3 minutos antes e saiu 4 minutos depois: são 7 minutos no dia, dentro da tolerância de 10
        minutos. Por isso esses minutos não entram como hora extra.
      </p>
      <div className="example">
        <p>
          <strong>Passo 1 — horas extras:</strong> 1h30 + 2h00 + 0h45 = <strong>4h15</strong>.
        </p>
        <p>
          <strong>Passo 2 — decimal:</strong> 15 ÷ 60 = 0,25 → <strong>4,25 h</strong>.
        </p>
        <p>
          <strong>Passo 3 — hora normal:</strong> R$ 2.400,00 ÷ 200 = <strong>R$ 12,00</strong>. (O divisor 200
          corresponde à jornada de 40 horas semanais.)
        </p>
        <p>
          <strong>Passo 4 — valor:</strong> R$ 12,00 × 1,5 = R$ 18,00 por hora extra. 4,25 h × R$ 18,00 ={" "}
          <strong>R$ 76,50</strong> na semana.
        </p>
      </div>
      <p>
        Se Ana tivesse multiplicado “4,15” em vez de 4,25, chegaria a R$ 74,70: R$ 1,80 a menos só nessa semana. Em
        horas, os minutos sempre precisam ser divididos por 60 antes da multiplicação. Veja mais no artigo{" "}
        <Link href="/blog/hora-decimal-o-que-e">hora decimal: o que é e como converter</Link>.
      </p>
      <p>
        Para não fazer essa tabela à mão, preencha a <strong>Folha de ponto</strong> na{" "}
        <Link href="/">página inicial</Link> ou a{" "}
        <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link>: ela soma a semana e permite baixar os
        dados em CSV.
      </p>

      <h2>Qual divisor usar</h2>
      <p>
        O divisor é o número de horas pagas no mês e muda conforme a jornada do contrato. Os mais usados são:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Jornada semanal</th>
            <th scope="col">Divisor usual</th>
            <th scope="col">Hora normal com salário de R$ 2.400,00</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>44 horas</td><td>220</td><td>R$ 10,91</td></tr>
          <tr><td>42 horas</td><td>210</td><td>R$ 11,43</td></tr>
          <tr><td>40 horas</td><td>200</td><td>R$ 12,00</td></tr>
        </tbody>
      </table>
      <p>
        Com a Emenda Constitucional nº 141/2026, o limite da jornada normal passa de 44 para 42 horas semanais e,
        depois, para 40 horas, o que muda o divisor de muitos contratos. Confirme o seu com o RH, o contador ou o
        sindicato da categoria. O cálculo de 1 hora extra muda de acordo: com o mesmo salário, ela vale mais quando o
        divisor é menor.
      </p>

      <h2>Hora extra a 100%</h2>
      <p>
        O adicional de 100% (hora paga em dobro) aparece em convenções coletivas e no trabalho em domingos e feriados
        que não foram compensados com outra folga. A conta é a mesma; só muda o multiplicador.
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> Ana trabalhou 3 horas em um feriado, sem folga compensatória.
        </p>
        <p>
          R$ 12,00 × 2 = R$ 24,00 por hora. 3 h × R$ 24,00 = <strong>R$ 72,00</strong>.
        </p>
      </div>
      <p>
        Quando o mesmo mês tem horas a 50% e a 100%, calcule cada grupo separadamente e some os valores.
      </p>

      <h2>O reflexo no descanso semanal remunerado (DSR)</h2>
      <p>
        Horas extras feitas com frequência também aumentam o valor do descanso semanal remunerado (Súmula 172 do TST).
        Uma forma comum de estimar esse reflexo é:
      </p>
      <p>
        <strong>DSR = (valor das horas extras do mês ÷ dias úteis do mês) × domingos e feriados do mês</strong>
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> no mês, Ana fez 17 horas extras a 50%: 17 × R$ 18,00 = R$ 306,00. O mês teve 25
          dias úteis (segunda a sábado, sem feriados) e 5 domingos e feriados.
        </p>
        <p>
          DSR = R$ 306,00 ÷ 25 × 5 = <strong>R$ 61,20</strong>. Total: R$ 306,00 + R$ 61,20 ={" "}
          <strong>R$ 367,20</strong> brutos.
        </p>
      </div>
      <p>
        A forma exata de contar os dias úteis pode variar conforme a empresa e a norma coletiva. Use esse cálculo para
        conferir a ordem de grandeza, não como valor oficial.
      </p>

      <h2>Hora extra ou banco de horas?</h2>
      <p>
        Nem toda hora a mais é paga em dinheiro. Se a empresa tem um acordo de <strong>banco de horas</strong>, o tempo
        extra pode ser compensado com folgas em vez de pago, dentro dos prazos do acordo (CLT, art. 59, §§ 2º e 5º).
        Horas que não forem compensadas no prazo devem ser pagas como extras. Para acompanhar o saldo, use a{" "}
        <Link href="/banco-de-horas">calculadora de banco de horas</Link>.
      </p>

      <h2>Erros comuns</h2>
      <ul>
        <li>
          <strong>Multiplicar os minutos como se fossem decimais.</strong> 4h15 é 4,25 h, e não 4,15.
        </li>
        <li>
          <strong>Arredondar a hora normal cedo demais.</strong> Com salário de R$ 3.000,00 e divisor 220, a hora é R$
          13,6364. Arredonde só o resultado final.
        </li>
        <li>
          <strong>Esquecer o intervalo.</strong> O almoço não é tempo trabalhado e não gera hora extra.
        </li>
        <li>
          <strong>Ignorar a convenção coletiva.</strong> Ela pode prever adicional maior que 50% ou regras próprias.
        </li>
        <li>
          <strong>Confundir valor bruto com líquido.</strong> Sobre as horas extras ainda incidem INSS e, conforme o
          caso, imposto de renda.
        </li>
      </ul>

      <h2>Calcule as suas horas extras</h2>
      <p>
        A <Link href="/horas-extras">calculadora de horas extras</Link> faz os passos 2 a 4 automaticamente: informe as
        horas, o salário (ou o valor da hora), o divisor e o percentual. O resultado é uma estimativa bruta para
        conferência e não substitui o cálculo da folha de pagamento. Em caso de divergência no holerite, fale com o RH,
        o contador ou o sindicato.
      </p>
    </>
  );
}
