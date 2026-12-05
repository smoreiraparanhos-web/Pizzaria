// Ponto de entrada: cada módulo cuida de uma parte da página.
import { prepararLinksGerais } from './whatsapp.js?v=2';
import { iniciarSacola } from './sacola.js?v=2';
import { iniciarHorario } from './horario.js?v=2';
import { iniciarVitrine, iniciarAtalhoDaSacola } from './vitrine.js?v=2';
import { iniciarEfeitos } from './efeitos.js?v=2';

// Confirma ao script do <head> que os módulos carregaram. Sem isso, em 3 s ele mostra todo o
// conteúdo sem animação, para nada ficar escondido se o JavaScript falhar.
document.documentElement.dataset.modulos = 'ok';

// Os links do WhatsApp vêm primeiro: são a função principal da página.
prepararLinksGerais();

// a sacola antes do horário (ela escuta o evento 'horario') e antes da vitrine (que usa os
// botões do cardápio já preparados pela sacola)
for (const iniciar of [iniciarSacola, iniciarHorario, iniciarVitrine, iniciarAtalhoDaSacola, iniciarEfeitos]) {
  // um erro num módulo não pode derrubar o resto da página
  try { iniciar(); } catch (erro) { console.error(erro); }
}
