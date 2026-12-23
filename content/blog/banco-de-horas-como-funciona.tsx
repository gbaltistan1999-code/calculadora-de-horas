import Link from "next/link";
import { BlogFigure } from "@/components/BlogFigure";

export default function Post() {
  return (
    <>
      <p>
        Ficou uma hora a mais no trabalho e, em vez de receber hora extra, ganhou uma hora de folga para usar depois?
        Isso é o <strong>banco de horas</strong>. Ele é comum, mas gera muitas dúvidas: quem pode fazer, por quanto tempo
        as horas valem, o que acontece se você não tirar a folga e como fica o saldo negativo. Este guia responde a cada
        uma delas com base na CLT.
      </p>

      <h2>O que é banco de horas</h2>
      <p>
        Banco de horas é um acordo em que as horas trabalhadas além da jornada não são pagas em dinheiro na hora: elas
        viram <strong>crédito</strong>, que você compensa depois com folgas, saídas mais cedo ou chegadas mais tarde.
        Quando trabalha menos do que o previsto, o saldo fica <strong>negativo</strong> e você “deve” horas à empresa.
      </p>
      <p>
        Em geral, cada hora a mais vira uma hora de folga (1 para 1). Algumas convenções coletivas usam proporções
        diferentes, como hora trabalhada em domingo valendo mais no banco, por isso vale conferir a regra da sua
        categoria.
      </p>

      <h2>Banco de horas ou hora extra paga?</h2>
      <table>
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">Hora extra paga</th>
            <th scope="col">Banco de horas</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>O que você recebe</td><td>Dinheiro, com adicional de no mínimo 50%</td><td>Folga, em geral 1 hora por hora</td></tr>
          <tr><td>Quando</td><td>No salário do mês</td><td>Dentro do prazo do acordo</td></tr>
          <tr><td>Precisa de acordo?</td><td>Sim, para fazer as horas (CLT, art. 59)</td><td>Sim, com prazo definido</td></tr>
          <tr><td>Se não for compensado</td><td>—</td><td>Vira hora extra paga</td></tr>
        </tbody>
      </table>

      <h2>As regras da CLT</h2>
      <p>O artigo 59 da CLT prevê três formas de compensar horas, cada uma com um prazo máximo:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Tipo de acordo</th>
            <th scope="col">Prazo para compensar</th>
            <th scope="col">Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Acordo ou convenção coletiva (com o sindicato)</td><td>Até 1 ano</td><td>Art. 59, §2º</td></tr>
          <tr><td>Acordo individual por escrito</td><td>Até 6 meses</td><td>Art. 59, §5º</td></tr>
          <tr><td>Acordo individual, tácito ou escrito</td><td>No mesmo mês</td><td>Art. 59, §6º</td></tr>
        </tbody>
      </table>
      <p>Além do prazo, duas regras valem no dia a dia:</p>
      <ul>
        <li>
          <strong>Limite de 10 horas por dia.</strong> Mesmo com banco de horas, a jornada não deve passar de 10 horas
          diárias (art. 59, §2º), o que equivale a até 2 horas além de uma jornada de 8 horas.
        </li>
        <li>
          <strong>Rescisão.</strong> Se o contrato terminar antes de você compensar todo o crédito, as horas restantes
          devem ser pagas como horas extras, calculadas sobre a remuneração da data da rescisão (art. 59, §3º).
        </li>
      </ul>

      <h2>Como o saldo funciona na prática</h2>
      <BlogFigure
        src="/blog/banco-de-horas-fluxo.svg"
        width={1000}
        height={460}
        alt="Fluxo do banco de horas: hora trabalhada a mais vira crédito; dentro do prazo vira folga; se o prazo vencer, é paga como hora extra"
        caption="O crédito vira folga dentro do prazo; o que vencer deve ser pago como hora extra."
      />
      <p>
        O saldo é a soma, dia a dia, de <strong>horas trabalhadas − horas previstas</strong>. Veja um mês de quem tem
        jornada prevista de 8 horas por dia:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Período</th>
            <th scope="col">O que aconteceu</th>
            <th scope="col">Saldo</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Semana 1</td><td>Ficou 1h a mais em 3 dias</td><td>+3h00</td></tr>
          <tr><td>Semana 2</td><td>Saiu 30 min mais cedo em 1 dia</td><td>+2h30</td></tr>
          <tr><td>Semana 3</td><td>Ficou 1h30 a mais em 2 dias</td><td>+5h30</td></tr>
          <tr><td>Semana 4</td><td>Tirou meia folga (4h)</td><td><strong>+1h30</strong></td></tr>
        </tbody>
      </table>
      <p>
        No fim do mês, sobram <strong>1h30 de crédito</strong> para usar dentro do prazo do acordo. Para fazer essa
        conta com as suas próprias horas, use a <Link href="/banco-de-horas">calculadora de banco de horas</Link>.
      </p>

      <h2>O que acontece quando o prazo vence</h2>
      <p>
        Se as horas de crédito não forem compensadas dentro do prazo, elas devem ser pagas como horas extras, com o
        adicional de pelo menos 50% (ou o percentual da sua convenção).
      </p>
      <div className="example">
        <p>
          <strong>Exemplo:</strong> acordo individual escrito, com prazo de 6 meses. Ao fim do prazo, restam{" "}
          <strong>5 horas</strong> de crédito sem folga. A hora normal é R$ 12,00 (salário de R$ 2.400,00 ÷ 200).
        </p>
        <p>
          Hora extra a 50%: R$ 12,00 × 1,5 = R$ 18,00. Valor a receber: 5 × R$ 18,00 = <strong>R$ 90,00</strong>{" "}
          brutos.
        </p>
      </div>
      <p>
        Para calcular esse valor com o seu salário e o seu percentual, use a{" "}
        <Link href="/horas-extras">calculadora de horas extras</Link>. Se tiver dúvidas sobre os passos, veja o guia{" "}
        <Link href="/blog/como-calcular-horas-extras">como calcular horas extras</Link>.
      </p>

      <h2>E o saldo negativo?</h2>
      <p>
        Saldo negativo significa que você trabalhou menos do que o previsto, por exemplo, por sair mais cedo. Em geral,
        ele é compensado trabalhando a mais em outros dias, dentro das regras do acordo. O que acontece com um saldo
        negativo que sobra no fim do prazo ou na rescisão depende do que o acordo e a convenção coletiva preveem, e é um
        ponto que costuma gerar divergência. Se for o seu caso, peça ao RH a regra por escrito.
      </p>

      <h2>Como acompanhar o seu banco de horas</h2>
      <ol>
        <li>
          <strong>Anote entrada, saída e intervalo todos os dias</strong>, ou confira o espelho de ponto. A aba Folha de
          ponto da <Link href="/">página inicial</Link> soma a semana e baixa os dados em CSV.
        </li>
        <li>
          <strong>Use a jornada prevista correta.</strong> Quem trabalha 44 horas em 5 dias tem jornada de 8h48 por dia,
          não de 8h00. Com a redução da jornada para 42 e depois 40 horas, esse número pode mudar.
        </li>
        <li>
          <strong>Feche o saldo toda semana</strong> e compare com o que a empresa informa.
        </li>
        <li>
          <strong>Marque a data em que cada crédito vence</strong>, para usar as folgas antes do prazo.
        </li>
        <li>
          <strong>Atenção ao formato do espelho de ponto.</strong> “1,50” costuma significar 1h30, e não 1h50. Na
          dúvida, converta no <Link href="/converter-hora-decimal">conversor de hora decimal</Link>.
        </li>
      </ol>

      <h2>Perguntas para fazer ao RH</h2>
      <ul>
        <li>O banco de horas é por acordo coletivo ou individual? Qual é o prazo de compensação?</li>
        <li>Cada hora a mais vale uma hora de folga, ou há outra proporção (por exemplo, domingos e feriados)?</li>
        <li>Como e quando posso usar as folgas?</li>
        <li>O que acontece com o saldo positivo e com o negativo no fim do prazo e na rescisão?</li>
        <li>Onde consulto o meu saldo atualizado?</li>
      </ul>

      <h2>Resumo</h2>
      <p>
        O banco de horas troca hora extra paga por folga, dentro de um prazo: até 1 ano por acordo coletivo, até 6
        meses por acordo individual escrito ou no mesmo mês. A jornada não deve passar de 10 horas por dia, e o crédito
        que não for compensado no prazo, ou que sobrar na rescisão, deve ser pago como hora extra. As contas deste guia
        são estimativas para conferência e não substituem o cálculo da folha de pagamento; regras de convenções
        coletivas podem ser diferentes. Veja também a <Link href="/metodologia">metodologia</Link> do site.
      </p>
    </>
  );
}
