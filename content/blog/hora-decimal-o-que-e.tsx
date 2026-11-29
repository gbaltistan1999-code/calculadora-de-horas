import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Planilhas, sistemas de folha de pagamento e notas de serviço costumam mostrar o tempo como um número decimal:
        7,75 horas, 1,5 hora, 0,25 hora. Esse formato facilita multiplicar horas pelo valor da hora, mas confunde
        quem está acostumado a ler o relógio.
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
          <tr><td>15 min</td><td>0,25</td></tr>
          <tr><td>20 min</td><td>0,33</td></tr>
          <tr><td>30 min</td><td>0,50</td></tr>
          <tr><td>40 min</td><td>0,67</td></tr>
          <tr><td>45 min</td><td>0,75</td></tr>
          <tr><td>50 min</td><td>0,83</td></tr>
        </tbody>
      </table>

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

      <h2>Converta sem fazer conta</h2>
      <p>
        Use o <Link href="/converter-hora-decimal">conversor de hora decimal</Link> para transformar hh:mm em decimal e
        vice-versa. Se o objetivo é saber o valor de horas além da jornada, a calculadora de{" "}
        <Link href="/horas-extras">horas extras</Link> já faz a conversão e aplica o percentual.
      </p>
    </>
  );
}
