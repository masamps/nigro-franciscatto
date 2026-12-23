/**
 * Mensagem de fim de ano, escolhida pela data. Fora do período retorna null.
 *
 * Depende só de dia e mês, então volta sozinha todo dezembro, já com o ano
 * certo. Para desligar de vez, remova <FaixaDeFestas /> da Home.
 */
export const mensagemDeFestas = (hoje: Date): string | null => {
  const dia = hoje.getDate();
  const mes = hoje.getMonth() + 1;
  const ano = hoje.getFullYear();

  if (mes === 12 && dia >= 15 && dia <= 25) {
    return "A equipe Nigro Franciscatto deseja a você e sua família um Feliz Natal.";
  }
  if (mes === 12 && dia >= 26) {
    return `Que ${ano + 1} seja um ano de segurança, saúde e conquistas. Feliz Ano Novo!`;
  }
  if (mes === 1 && dia <= 6) {
    return `Que ${ano} seja um ano de segurança, saúde e conquistas. Feliz Ano Novo!`;
  }
  return null;
};
