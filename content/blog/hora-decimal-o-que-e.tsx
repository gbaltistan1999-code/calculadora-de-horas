import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Você abre o holerite e vê “horas extras: 12,50”. Ou o sistema de ponto diz que você trabalhou 7,75 horas na
        terça. Ou o cliente pede a nota com “4,75 h de serviço”. Todos esses números estão em <strong>hora
        decimal</strong>, um formato que facilita as contas, mas confunde quem está acostumado a ler o relógio. Este
        guia explica o que ele significa, como converter nos dois sentidos e onde estão as armadilhas.
      </p>

      <h2>O que é hora decimal</h2>
      <p>
        Hora decimal é a duração expressa em frações de hora, em vez de horas e minutos. A parte inteira são as horas;
        a parte depois da vírgula é uma fração de 60 minutos. Por isso <strong>1,5 hora é 1h30</strong>, e não 1h50:
        meia hora é metade de 60 minutos.
      </p>
      <BlogFigure
        src="/blog/hora-decimal-relogio.svg"
        width={1000}
        height={460}
        alt="Relógio dividido em quartos: 15 minutos são 0,25 hora, 30 minutos 0,50, 45 minutos 0,75 e 60 minutos 1,00"
        caption="Cada quarto do relógio equivale a 0,25 hora."
      />
      <p>
        Uma forma fácil de pensar: o número depois da vírgula responde “que pedaço da hora é esse?”. Meia hora é 0,5;
        um quarto de hora é 0,25; três quartos são 0,75. Em departamentos pessoais, o mesmo formato também é chamado de
        <em> hora centesimal</em>, porque a hora passa a ser dividida em 100 partes em vez de 60.
      </p>

      <h2>Onde você vai encontrar hora decimal</h2>
      <ul>
        <li>
          <strong>No holerite e no espelho de ponto:</strong> horas extras, adicional noturno e faltas costumam aparecer
          como 12,50 ou 3,25.
        </li>
        <li>
          <strong>Em planilhas:</strong> para multiplicar horas por um valor, a planilha precisa do tempo em número.
        </li>
        <li>
          <strong>Em notas e orçamentos de serviço:</strong> quem cobra por hora geralmente fatura em decimal, como 4,75
          h × R$ 80,00.
        </li>
        <li>
          <strong>Em sistemas de projeto e de horas:</strong> muitos registram o tempo de cada tarefa em décimos de hora.
        </li>
      </ul>

      <h2>Como converter hh:mm para decimal</h2>
      <p>Divida os minutos por 60 e some às horas.</p>
      <div className="example">
        <p>
          <strong>7h45:</strong> 45 ÷ 60 = 0,75. Resultado: <strong>7,75 h</strong>.
        </p>
        <p>
          <strong>8h20:</strong> 20 ÷ 60 = 0,333... Resultado: <strong>8,33 h</strong> (arredondado).
        </p>
      </div>

      <h2>Como converter decimal para hh:mm</h2>
      <p>Multiplique a parte depois da vírgula por 60 para obter os minutos.</p>
      <div className="example">
        <p>
          <strong>2,4 h:</strong> 0,4 × 60 = 24. Resultado: <strong>2h24</strong>.
        </p>
        <p>
          <strong>6,15 h:</strong> 0,15 × 60 = 9. Resultado: <strong>6h09</strong>.
        </p>
      </div>
      <p>
        Dá para fazer isso na calculadora do celular: digite o número inteiro (por exemplo, 12,5), tire a parte inteira
        de cabeça (fica 0,5) e multiplique por 60. No holerite do começo deste texto, 12,50 horas extras são{" "}
        <strong>12h30</strong>.
      </p>

      <h2>Tabela de conversão rápida</h2>
      <table>
        <thead>
          <tr>
            <th>Minutos</th>
            <th>Hora decimal</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>6 min</td><td>0,10</td></tr>
          <tr><td>10 min</td><td>0,17</td></tr>
          <tr><td>12 min</td><td>0,20</td></tr>
          <tr><td>15 min</td><td>0,25</td></tr>
          <tr><td>20 min</td><td>0,33</td></tr>
          <tr><td>30 min</td><td>0,50</td></tr>
          <tr><td>40 min</td><td>0,67</td></tr>
          <tr><td>45 min</td><td>0,75</td></tr>
          <tr><td>48 min</td><td>0,80</td></tr>
          <tr><td>50 min</td><td>0,83</td></tr>
        </tbody>
      </table>
      <p>
        Um atalho que ajuda: cada 0,1 hora são 6 minutos. Então 0,2 h = 12 min, 0,5 h = 30 min e 0,8 h = 48 min. Para a
        tabela completa, de 1 a 59 minutos, use o <Link href="/converter-hora-decimal">conversor de hora decimal</Link>.
      </p>

      <h2>Por que isso importa no salário e na cobrança</h2>
      <p>
        Para calcular quanto vale um período de trabalho, é preciso multiplicar o tempo em decimal pelo valor da hora.
        Usar os minutos como se fossem decimais gera diferença no pagamento.
      </p>
      <div className="example">
        <p>
          <strong>Valor da hora: R$ 40,00. Tempo: 7h45.</strong>
        </p>
        <p>
          Certo: 7,75 × 40 = <strong>R$ 310,00</strong>. Errado: 7,45 × 40 = R$ 298,00. A diferença é de R$ 12,00 em um
          único dia.
        </p>
      </div>
      <p>
        Em um mês de 22 dias, esse mesmo erro passaria de R$ 260,00. É por isso que vale conferir o formato antes de
        multiplicar qualquer coisa.
      </p>

      <h2>Exemplo: fechando uma nota de serviço</h2>
      <p>
        Uma designer trabalhou três sessões em um projeto: 1h50, 2h15 e 0h40. Ela cobra R$ 80,00 por hora.
      </p>
      <div className="example">
        <p>1. Some em minutos: 110 + 135 + 40 = 285 minutos.</p>
        <p>2. Converta para decimal: 285 ÷ 60 = <strong>4,75 h</strong> (ou seja, 4h45).</p>
        <p>3. Multiplique: 4,75 × R$ 80,00 = <strong>R$ 380,00</strong>.</p>
      </div>
      <p>
        Repare que a soma foi feita em minutos, e só no fim virou decimal. Somar já em decimal arredondado (1,83 + 2,25 +
        0,67) também chega a 4,75 neste caso, mas em listas longas os arredondamentos se acumulam.
      </p>

      <h2>Arredondamento: quantas casas usar</h2>
      <p>
        Alguns minutos não viram um decimal exato: 20 minutos são 0,3333…, e o holerite mostra 0,33. Na maioria das
        contas isso não faz diferença, mas ela aparece em totais grandes.
      </p>
      <div className="example">
        <p>
          <strong>160h20 no mês, a R$ 15,00 a hora.</strong>
        </p>
        <p>Exato: 160,3333… × R$ 15,00 = R$ 2.405,00.</p>
        <p>Com 2 casas: 160,33 × R$ 15,00 = R$ 2.404,95.</p>
      </div>
      <p>
        São só 5 centavos, mas a regra é boa: <strong>faça a conta com o máximo de casas e arredonde só o valor final em
        reais</strong>. As calculadoras deste site trabalham com minutos inteiros e arredondam apenas no fim.
      </p>

      <h2>Hora decimal no Excel e no Google Planilhas</h2>
      <p>
        Nas planilhas, um horário como 07:30 é guardado como fração de um dia (07:30 é 0,3125 do dia). Por isso, para
        transformar em horas decimais, multiplique por 24:
      </p>
      <ul>
        <li>
          <strong>De hh:mm para decimal:</strong> <code>=A1*24</code>, com a célula formatada como número.
        </li>
        <li>
          <strong>De decimal para hh:mm:</strong> <code>=A1/24</code>, com a célula formatada como{" "}
          <code>[h]:mm</code>. Os colchetes fazem a planilha mostrar totais acima de 24 horas, como 40:30.
        </li>
      </ul>

      <h2>Perguntas rápidas</h2>
      <ul>
        <li><strong>0,1 hora são quantos minutos?</strong> 6 minutos.</li>
        <li><strong>1,2 hora é 1h20?</strong> Não: é 1h12 (0,2 × 60 = 12).</li>
        <li><strong>0,75 hora são quantos minutos?</strong> 45 minutos.</li>
        <li><strong>8h48 em decimal?</strong> 8,8 horas, a jornada diária de quem faz 44 horas em 5 dias.</li>
      </ul>

      <h2>Converta sem fazer conta</h2>
      <p>
        Use o <Link href="/converter-hora-decimal">conversor de hora decimal</Link> para transformar hh:mm em decimal e
        vice-versa. Se o objetivo é saber o valor de horas além da jornada, a calculadora de{" "}
        <Link href="/horas-extras">horas extras</Link> já faz a conversão e aplica o percentual. E se você tem um total
        só em minutos, como 285, a <Link href="/calculadora-de-minutos">calculadora de minutos</Link> mostra as horas
        e o decimal de uma vez.
      </p>
    </>
  );
}
