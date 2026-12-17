import type { FaqItem } from "@/types";

export const homeFaqs: FaqItem[] = [
  {
    question: "Como somar horas e minutos?",
    answer:
      "Some as horas e os minutos separadamente. A cada 60 minutos, acrescente 1 hora. Exemplo: 7h20 + 1h50 → 8 horas e 70 minutos → 9h10.",
  },
  {
    question: "Por que a calculadora comum erra a soma de horas?",
    answer:
      "Porque ela conta em base 10, e o tempo conta em base 60. Digitar 7,20 + 1,50 dá 8,70, mas o certo é 9h10.",
  },
  {
    question: "Como subtrair horas quando os minutos não dão?",
    answer:
      "Pegue 1 hora emprestada e transforme em 60 minutos. Exemplo: 8h15 − 2h40 → 7 horas e 75 minutos − 2h40 → 5h35. O passo com 75 minutos é só um rascunho, não um resultado.",
  },
  {
    question: "Como calcular as horas trabalhadas com intervalo de almoço?",
    answer:
      "Subtraia a entrada da saída e desconte o intervalo. Exemplo: das 08:00 às 17:00 com 1 hora de almoço → 9h − 1h = 8 horas. Use a aba Horas trabalhadas para fazer isso automaticamente.",
  },
  {
    question: "Como converter horas e minutos em hora decimal?",
    answer:
      "Divida os minutos por 60 e some às horas: 7h30 = 7,5 e 7h20 ≈ 7,33. Use a hora decimal para multiplicar pelo valor da hora.",
  },
  {
    question: "A calculadora aceita totais acima de 24 horas ou negativos?",
    answer:
      "Sim. O resultado é uma duração, não um horário do relógio: pode passar de 24 horas (como 40h25 na semana) ou ficar negativo (como −1h15).",
  },
  {
    question: "Como calcular quanto vou receber pelas horas?",
    answer:
      "Preencha o valor por hora na aba Somar horas. A calculadora multiplica o total em hora decimal pelo valor e arredonda ao centavo: 9h10 a R$ 25,00 = R$ 229,17. É um valor bruto estimado, sem descontos.",
  },
  {
    question: "Meus dados são salvos ou enviados para algum lugar?",
    answer:
      "Não. Os cálculos são feitos no seu navegador; nada é enviado a servidores nem gravado, e não é preciso criar conta.",
  },
];
