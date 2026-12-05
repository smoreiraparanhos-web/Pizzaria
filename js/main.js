// Lume Pizzaria (demonstração): ponto de entrada. Cada módulo cuida de uma parte da página.
import { prepararLinksGerais } from './whatsapp.js?v=1';
import { iniciarSacola } from './sacola.js?v=1';
import { iniciarHorario } from './horario.js?v=1';

// confirma ao script do <head> que os módulos carregaram; sem isso, em 3 s ele mostra tudo sem animação
document.documentElement.dataset.modulos = 'ok';

// os links do WhatsApp vêm primeiro: são a função principal da página
prepararLinksGerais();

for (const iniciar of [iniciarSacola, iniciarHorario]) {
  // um erro em uma parte não pode derrubar o resto da página
  try { iniciar(); } catch (erro) { console.error(erro); }
}
