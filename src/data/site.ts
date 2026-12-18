// Links do site. Troque os provisórios (marcados com TODO) pelos definitivos.
// PREÇO DO CURSO — para mudar o valor, edite só estas duas linhas:
//   de:  preço "cheio", que aparece riscado ("De R$ 397")
//   por: preço atual da oferta ("por R$ 197"). Se for igual ao "de", o riscado some.
// O "menos de R$ X por dia" e a resposta do FAQ são calculados sozinhos a partir do "por".
export const price = {
  de: 397,
  por: 197,
  diasDeAcesso: 365, // 12 meses de acesso
};

const brl = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
// "menos de R$ X por dia": valor por dia arredondado para cima, de 10 em 10 centavos
const porDia = Math.ceil((price.por / price.diasDeAcesso) * 10) / 10;
export const priceText = {
  de: `R$ ${brl(price.de)}`,
  por: `R$ ${brl(price.por)}`,
  porDia: `R$${porDia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
  temDesconto: price.por < price.de,
};

export const site = {
  title: 'Minha Jornada Fértil · Curso on-line com a nutricionista Laís Hess',
  description: 'Um curso on-line criado para transformar informações que hoje parecem desconectadas em um caminho mais claro e possível de seguir.',
  // TODO: link do checkout da Hotmart
  checkout: 'https://pay.hotmart.com/PROVISORIO',
  social: {
    // TODO: perfis da Laís
    instagram: 'https://instagram.com/PROVISORIO',
    youtube: 'https://youtube.com/@PROVISORIO',
    tiktok: 'https://tiktok.com/@PROVISORIO',
    whatsapp: 'https://wa.me/5500000000000',
  },
  crn: 'Nutricionista · CRN3 52487',
};
