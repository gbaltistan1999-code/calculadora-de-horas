import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Somar horas é uma das contas mais comuns no dia a dia: fechar o cartão de ponto, conferir a jornada da semana,
        cobrar um serviço por hora. Mesmo assim, é uma das que mais geram erro. O motivo é simples: o tempo não segue a
        mesma lógica dos números que usamos na calculadora.
      </p>
      <p>
        Se você já digitou horas na calculadora do celular e achou o resultado estranho, não foi falta de atenção: a
        ferramenta é que não foi feita para isso. Abaixo estão dois métodos que funcionam sempre, como fazer a mesma
        conta no Excel e os erros que mais aparecem.
      </p>

      <h2>Por que a calculadora comum erra</h2>
      <p>
        A calculadora trabalha em <strong>base 10</strong>: depois do 9 vem o 10. O relógio trabalha em{" "}
        <strong>base 60</strong>: depois de 59 minutos vem 1 hora. Quando você digita <code>7,20 + 1,50</code>, a
        calculadora responde <code>8,70</code>, um valor que não existe no relógio.
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> 7h20 + 1h50. A calculadora mostra 8,70. O resultado correto é{" "}
          <strong>9h10</strong>, porque 20 + 50 = 70 minutos, que equivalem a 1 hora e 10 minutos.
        </p>
      </div>

      <h2>Método 1: somar horas e minutos separadamente</h2>
      <ol>
        <li>Some todas as horas.</li>
        <li>Some todos os minutos.</li>
        <li>
          Se os minutos passarem de 59, divida por 60: o quociente vira horas extras a somar e o resto fica como
          minutos.
        </li>
      </ol>
      <BlogFigure
        src="/blog/como-somar-horas-metodo.svg"
        width={1000}
        height={440}
        alt="Soma armada: 7 horas e 20 minutos mais 1 hora e 50 minutos dá 8 horas e 70 minutos; os 70 minutos viram 1 hora e 10 minutos, total 9h10"
        caption="Quando os minutos passam de 59, cada 60 minutos viram 1 hora."
      />
      <div className="example">
        <p>
          <strong>Semana de trabalho:</strong> 8h12 + 7h48 + 8h30 + 9h05 + 6h55.
        </p>
        <p>
          Horas: 8 + 7 + 8 + 9 + 6 = 38. Minutos: 12 + 48 + 30 + 5 + 55 = 150. Como 150 minutos = 2h30, o total é 38h
          + 2h30 = <strong>40h30</strong>.
        </p>
      </div>

      <h2>Método 2: converter tudo em minutos</h2>
      <p>
        É o método mais seguro, e o mesmo usado pelas calculadoras deste site. Multiplique as horas por 60, some os
        minutos, faça a conta e converta de volta no final.
      </p>
      <div className="example">
        <p>7h20 = 7 × 60 + 20 = 440 min. 1h50 = 1 × 60 + 50 = 110 min.</p>
        <p>
          440 + 110 = 550 min. 550 ÷ 60 = 9 com resto 10, ou seja, <strong>9h10</strong>.
        </p>
      </div>

      <h2>Como subtrair horas</h2>
      <p>
        Na subtração, o cuidado é com o &quot;empréstimo&quot;. Se os minutos de cima forem menores que os de baixo,
        tire 1 hora e transforme-a em 60 minutos.
      </p>
      <div className="example">
        <p>
          <strong>8h15 − 3h40:</strong> 15 é menor que 40, então 8h15 vira 7 horas e 75 minutos. Agora: 7h75 − 3h40
          = <strong>4h35</strong>.
        </p>
        <p>
          O “7h75” é só um rascunho da conta, nunca um resultado: 75 minutos não cabem em uma hora. Para conferir, faça
          o caminho de volta: 4h35 + 3h40 = 7 horas e 75 minutos = 8h15.
        </p>
      </div>

      <h2>Somar durações não é o mesmo que somar horários</h2>
      <p>
        Uma confusão comum é misturar <strong>duração</strong> (quanto tempo algo levou) com <strong>horário</strong>{" "}
        (que horas o relógio marca). As contas são parecidas, mas o resultado se comporta de forma diferente:
      </p>
      <ul>
        <li>
          <strong>Duração + duração = duração.</strong> 8h + 9h = 17 horas de trabalho. Pode passar de 24: uma semana de
          trabalho tem facilmente 40h30.
        </li>
        <li>
          <strong>Horário + duração = horário.</strong> Entrar às 08:00 e trabalhar 9 horas dá 17:00. Aqui o relógio
          “vira” depois da meia-noite: 22:00 + 3 horas = 01:00 do dia seguinte.
        </li>
        <li>
          <strong>Horário − horário = duração.</strong> Das 08:40 às 17:45 se passaram 9h05. Para essa conta, use a{" "}
          <Link href="/diferenca-entre-horarios">diferença entre horários</Link>, que também entende quando o período
          passa da meia-noite.
        </li>
      </ul>

      <h2>Somar horas e transformar em dinheiro</h2>
      <p>
        Depois de somar, muita gente precisa multiplicar o total pelo valor da hora. Aí entra mais um passo: converter
        para <strong>hora decimal</strong>, em que os minutos viram fração de hora.
      </p>
      <div className="example">
        <p>
          <strong>A semana do exemplo acima: 40h30, a R$ 20,00 a hora.</strong>
        </p>
        <p>30 minutos são meia hora, então 40h30 = 40,5 horas.</p>
        <p>
          40,5 × R$ 20,00 = <strong>R$ 810,00</strong>. Multiplicando 40,30 × 20, o resultado seria R$ 806,00.
        </p>
      </div>
      <p>
        Veja como converter qualquer valor no guia{" "}
        <Link href="/blog/hora-decimal-o-que-e">hora decimal: o que é e como converter</Link>.
      </p>

      <h2>Como somar horas no Excel ou no Google Planilhas</h2>
      <ol>
        <li>Digite as durações no formato <code>8:12</code>, <code>7:48</code> e assim por diante, uma por célula.</li>
        <li>Na célula do total, use <code>=SOMA(A1:A5)</code>.</li>
        <li>
          Formate o total como <code>[h]:mm</code>. Sem os colchetes, a planilha “zera” a cada 24 horas e mostra 16:30
          em vez de 40:30.
        </li>
        <li>Para ter o total em decimal, use <code>=A6*24</code> em uma célula formatada como número.</li>
      </ol>

      <h2>Erros mais comuns</h2>
      <ul>
        <li>Digitar horas com vírgula na calculadora (7,20 não é 7h20; é 7h12).</li>
        <li>Esquecer de converter minutos acima de 59 em horas.</li>
        <li>Na subtração, &quot;emprestar&quot; 100 minutos em vez de 60.</li>
        <li>Somar intervalos que deveriam ser descontados da jornada.</li>
        <li>Formatar o total da planilha como hh:mm em vez de [h]:mm, e ver 16:30 onde deveria haver 40:30.</li>
        <li>Multiplicar o total em horas e minutos (40,30) pelo valor da hora, em vez do decimal (40,5).</li>
      </ul>

      <h2>O jeito mais rápido</h2>
      <p>
        Para não fazer a conta à mão, use a <Link href="/">calculadora de horas</Link>: digite os períodos e o
        resultado aparece em horas e minutos, em hora decimal e, se quiser, em reais. Para cartão de ponto, com
        entrada, saída e intervalo, use a calculadora de{" "}
        <Link href="/horas-trabalhadas">horas trabalhadas</Link>. Se o seu cartão tem quatro batidas por dia, a{" "}
        <Link href="/calculadora-de-ponto">calculadora de ponto</Link> soma a semana inteira e mostra o saldo.
      </p>
    </>
  );
}
