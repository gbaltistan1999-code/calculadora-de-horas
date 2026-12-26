import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Na escala 12x36 você trabalha 12 horas seguidas e descansa as 36 horas seguintes. Ela é comum em hospitais,
        portarias, segurança e indústrias que funcionam dia e noite. Parece simples, mas levanta muitas dúvidas: quantas
        horas dá no mês, como ficam os feriados, se há hora extra e como é pago o plantão noturno. Este guia responde a
        cada uma, com contas e com o que diz a CLT.
      </p>

      <h2>Como funciona a escala 12x36</h2>
      <p>
        O plantão tem 12 horas, por exemplo das 07:00 às 19:00. Depois vêm 36 horas de descanso, até as 07:00 do
        dia seguinte ao próximo. Na prática, você trabalha <strong>um dia sim e um dia não</strong>, sempre no mesmo
        horário.
      </p>
      <p>
        Como a semana tem 7 dias, a escala não cai sempre nos mesmos dias da semana: as semanas alternam entre{" "}
        <strong>4 plantões e 3 plantões</strong>. É por isso que, num mês, você pode trabalhar em uma segunda e folgar
        na segunda seguinte.
      </p>
      <BlogFigure
        src="/blog/escala-12x36-semanas.svg"
        alt="Duas semanas da escala 12x36: na primeira, plantões na segunda, quarta, sexta e domingo (48 horas); na segunda, plantões na terça, quinta e sábado (36 horas)"
        caption="Em duas semanas, a escala 12x36 alterna 4 e 3 plantões: 48 e 36 horas, uma média de 42 horas por semana."
        width={1200}
        height={520}
      />

      <h2>O que diz a CLT</h2>
      <p>
        A escala 12x36 está no <strong>art. 59-A da CLT</strong>, incluído pela Reforma Trabalhista de 2017. Os pontos
        principais são:
      </p>
      <ul>
        <li>
          <strong>Precisa de acordo.</strong> A escala pode ser combinada por acordo individual escrito, convenção
          coletiva ou acordo coletivo. O STF confirmou a validade do acordo individual (ADI 5.994, julgada em 2023).
        </li>
        <li>
          <strong>O intervalo pode ser tirado ou indenizado.</strong> A lei diz que os intervalos para repouso e
          alimentação devem ser “observados ou indenizados”: ou você faz a pausa, ou recebe por ela.
        </li>
        <li>
          <strong>O salário já inclui o descanso semanal e os feriados.</strong> Pelo parágrafo único do art. 59-A, a
          remuneração mensal abrange o descanso semanal remunerado e o descanso em feriados, e os feriados trabalhados
          são considerados compensados.
        </li>
        <li>
          <strong>Trabalho doméstico também pode.</strong> A Lei Complementar 150/2015 (art. 10) permite a escala
          12x36 para empregados domésticos, por acordo escrito.
        </li>
      </ul>
      <p>
        Muitas convenções coletivas têm regras próprias para a 12x36, como pagar em dobro os feriados trabalhados. Se a
        convenção da sua categoria for mais favorável, vale o que estiver nela.
      </p>

      <h2>Quantas horas a 12x36 dá por semana e por mês</h2>
      <p>
        Em cada ciclo de 48 horas (12 de trabalho e 36 de descanso), há um plantão. Uma semana tem 168 horas, ou 3,5
        ciclos, então a média é de <strong>42 horas por semana</strong> do início ao fim dos plantões. Descontando 1
        hora de intervalo por plantão, ficam 11 horas trabalhadas em cada um, e a média cai para{" "}
        <strong>38h30 por semana</strong>.
      </p>
      <p>No mês, o número de plantões depende da quantidade de dias e do dia em que a escala começa:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Dias no mês</th>
            <th scope="col">Plantões</th>
            <th scope="col">Horas (12h por plantão)</th>
            <th scope="col">Horas (11h, com 1h de intervalo)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>28</td><td>14</td><td>168h</td><td>154h</td></tr>
          <tr><td>29</td><td>14 ou 15</td><td>168h ou 180h</td><td>154h ou 165h</td></tr>
          <tr><td>30</td><td>15</td><td>180h</td><td>165h</td></tr>
          <tr><td>31</td><td>15 ou 16</td><td>180h ou 192h</td><td>165h ou 176h</td></tr>
        </tbody>
      </table>
      <p>
        O salário mensal é o mesmo nos meses de 15 e de 16 plantões: o que muda são as horas trabalhadas. Para conferir
        um mês específico, some os seus plantões na <Link href="/calculadora-de-ponto">calculadora de ponto</Link> ou
        na <Link href="/horas-trabalhadas">calculadora de horas trabalhadas</Link>, que tem o turno 12x36 pronto na
        página inicial.
      </p>

      <h2>Exemplos de cálculo</h2>
      <p>Nos exemplos, a hora diurna vale R$ 10,00. Confira o valor da sua no holerite ou com o RH.</p>

      <div className="example">
        <p><strong>Exemplo 1: plantão diurno com intervalo</strong></p>
        <p>Plantão das 07:00 às 19:00 = 12 horas.</p>
        <p>Intervalo de 1 hora: 12h − 1h = <strong>11 horas trabalhadas</strong>.</p>
        <p>
          Se o intervalo não foi tirado, ele deve ser indenizado. Pela CLT (art. 71, §4º), o tempo suprimido é pago com
          acréscimo de 50%: 1h × R$ 10,00 × 1,5 = <strong>R$ 15,00</strong> no plantão.
        </p>
      </div>

      <div className="example">
        <p><strong>Exemplo 2: plantão noturno das 19:00 às 07:00</strong></p>
        <p>
          O horário noturno urbano vai das 22:00 às 05:00: são 7 horas de relógio, que valem 8 horas noturnas por causa
          da hora reduzida de 52min30s.
        </p>
        <p>Adicional noturno de 20%: 8 × R$ 10,00 × 20% = <strong>R$ 16,00</strong> por plantão.</p>
        <p>Em um mês de 15 plantões: 15 × R$ 16,00 = <strong>R$ 240,00</strong>.</p>
        <p>
          Se o intervalo de 1 hora cair dentro do horário noturno, sobram 6 horas de relógio nesse período, que valem
          cerca de 6h51 noturnas.
        </p>
      </div>

      <div className="example">
        <p><strong>Exemplo 3: hora extra no fim do plantão</strong></p>
        <p>O plantão deveria terminar às 19:00, mas a troca atrasou e você saiu às 20:30: 1h30 a mais.</p>
        <p>Hora extra com 50%: 1,5 × R$ 10,00 × 1,5 = <strong>R$ 22,50</strong>.</p>
      </div>
      <p>
        Para fazer essas contas com os seus valores, use a{" "}
        <Link href="/adicional-noturno">calculadora de adicional noturno</Link> e a{" "}
        <Link href="/horas-extras">calculadora de horas extras</Link>. O passo a passo da hora reduzida está no guia{" "}
        <Link href="/blog/adicional-noturno-hora-reduzida">adicional noturno: como calcular a hora reduzida</Link>.
      </p>

      <h2>Plantão noturno: e as horas depois das 5h?</h2>
      <p>
        No plantão das 19:00 às 07:00, as horas das 05:00 às 07:00 já estão fora do horário noturno. Em jornadas comuns,
        o TST entende que o adicional continua valendo quando a jornada noturna é prorrogada depois das 5h (Súmula 60,
        II). Na 12x36, porém, o parágrafo único do art. 59-A diz que as prorrogações do trabalho noturno são
        consideradas compensadas.
      </p>
      <p>
        Esse ponto ainda gera discussão, e várias convenções coletivas garantem o adicional sobre essas horas. Antes de
        concluir que o seu holerite está certo ou errado, confira a convenção da sua categoria.
      </p>

      <h2>Hora extra na escala 12x36</h2>
      <p>
        Na 12x36, a jornada já é de 12 horas, então o que passar disso é hora extra, com adicional de pelo menos 50%.
        Também contam como extra os plantões a mais, chamados de “dobras”, feitos em dias que seriam de descanso.
      </p>
      <p>
        Fique atento quando as dobras viram rotina: o descanso de 36 horas é a razão de ser da escala. Se você trabalha
        nos seus dias de folga com frequência, guarde o espelho de ponto e converse com o RH ou o sindicato.
      </p>

      <h2>Vantagens e cuidados</h2>
      <ul>
        <li>
          <strong>Mais dias livres.</strong> Você vai ao trabalho cerca de 15 vezes por mês, e não 22. Isso economiza
          deslocamento e deixa dias inteiros de folga.
        </li>
        <li>
          <strong>Plantões longos cansam.</strong> Doze horas seguidas, ainda mais à noite, pesam. As pausas não são
          opcionais: se não houver intervalo, ele deve ser indenizado.
        </li>
        <li>
          <strong>Os dias da semana mudam.</strong> Como a escala alterna 3 e 4 plantões, nem sempre você estará livre
          nos mesmos dias. Vale planejar o mês com antecedência.
        </li>
        <li>
          <strong>Feriados e Natal.</strong> Pela lei, o feriado trabalhado é considerado compensado. Se a sua convenção
          paga em dobro, confira se isso aparece no holerite.
        </li>
      </ul>

      <h2>Resumo</h2>
      <p>
        Na escala 12x36 você trabalha 12 horas e descansa 36, um dia sim e outro não. As semanas alternam 4 e 3
        plantões, com média de 42 horas por semana (38h30 descontando 1 hora de intervalo), e o mês tem 14 a 16
        plantões. A escala depende de acordo, o salário já inclui o descanso semanal e os feriados, o intervalo deve
        ser tirado ou indenizado, e o que passar das 12 horas é hora extra. As contas deste guia são estimativas para
        conferência e não substituem o cálculo da folha de pagamento; convenções coletivas podem prever regras
        diferentes. Veja também a <Link href="/metodologia">metodologia</Link> do site.
      </p>
    </>
  );
}
