/* Quizzes: textos, gabaritos e pontuação */
// Objetivo: [pergunta, correta, errada, errada, errada] (as opções são embaralhadas)
const TRIVIA = [
['Scott passou boa parte da série tentando provar que era possível ser um lobisomem sem se tornar um monstro. Qual acontecimento colocou essa convicção à prova de uma maneira especialmente cruel?','A possessão de Stiles pelo Nogitsune','A transformação de Jackson em Kanima','A chegada de Liam à alcateia','O retorno de Peter Hale'],
['A história do Nemeton está ligada à intensificação dos acontecimentos sobrenaturais. Qual foi a consequência de sua reativação?','Ele passou a atrair criaturas e acontecimentos sobrenaturais para a cidade','Ele eliminou os poderes de todos os Alfas','Ele transformou Beacon Hills em um território protegido','Ele revelou a localização de todas as alcateias'],
['Por que enfrentar o Nogitsune foi diferente de enfrentar um inimigo fisicamente poderoso?','Porque manipulava pessoas e transformava sofrimento em parte do jogo','Porque controlava exclusivamente os Alfas','Porque não possuía nenhuma forma física','Porque sua força dependia da Lua Cheia'],
['Allison vive um conflito entre o que a família ensinou e o que descobre sozinha. Qual é a principal mudança em sua visão de mundo?','Ela questiona a ideia de que todas as criaturas são inimigas','Ela deixa de acreditar em criaturas sobrenaturais','Ela decide abandonar definitivamente os amigos','Ela passa a desejar o poder de uma Alfa'],
['O que torna a relação entre Scott e Derek particularmente complexa nas primeiras temporadas?','Derek é desconfiado e pragmático; Scott tenta estabelecer princípios diferentes','Ambos disputam a liderança da mesma família','Derek sabe que Scott destruiu a família Hale','Scott deseja eliminar os lobisomens independentes'],
['Qual arco explora mais diretamente o apagamento de pessoas da memória coletiva?','Os Cavaleiros Fantasmas','O Kanima','Os Doutores do Medo','A alcateia de Deucalion'],
['O que a trajetória de Scott como Alfa Verdadeiro representa na mitologia da série?','Que liderança e poder não exigem a morte de outro Alfa','Que qualquer Beta vira Alfa automaticamente','Que um Alfa Verdadeiro não pode perder uma luta','Que Scott é imune a influências sobrenaturais'],
['O que torna a transformação de Jackson em Kanima particularmente significativa?','Está ligada a conflitos internos e à dificuldade de aceitar a própria identidade','Acontece porque Jackson deseja proteger Scott','É consequência direta de uma mordida de Peter','É a evolução natural de qualquer lobisomem'],
['O que torna as ações dos Doutores do Medo especialmente perturbadoras?','Usam experimentação científica para manipular a natureza sobrenatural','Não possuem conhecimento científico','São uma antiga família de lobisomens','Dependem exclusivamente de magia druídica'],
['A alcateia não depende apenas de laços biológicos. O que sustenta a alcateia de Scott?','Confiança, escolha de permanecer juntos e proteção mútua','Uma linhagem familiar','A obediência absoluta ao Alfa','O domínio territorial']];

// Abertas: [pergunta, resposta esperada]
const PERSONAGENS = [
['Stiles costuma perceber primeiro que algo está errado, mas nem sempre é ouvido. O que o torna tão importante para a alcateia?','Capacidade investigativa, raciocínio, percepção, lealdade e iniciativa.'],
['Derek prefere o silêncio a explicar decisões. Quando isso o protege e quando prejudica suas relações?','Considere as perdas familiares, a desconfiança, os traumas e a dificuldade de mostrar vulnerabilidade.'],
['Qual a diferença entre como Lydia é vista no início e o que ela realmente é capaz de fazer?','Inteligência, percepção, investigação e o desenvolvimento das habilidades de banshee.'],
['Scott acredita numa alternativa à violência. O que mantém essa convicção?','Empatia, princípios morais, esperança e o compromisso de proteger os outros.'],
['Qual acontecimento melhor demonstra a ambiguidade de Peter ao ajudar alguém?','Avalie ambição, manipulação, autopreservação e alianças por interesse próprio.'],
['Como os anos como coiote influenciam a forma de Malia entender regras sociais e afeto?','Adaptação à vida humana, dificuldades sociais, instintos e construção de vínculos.'],
['O que Allison revela sobre a diferença entre herdar uma crença e escolher acreditar nela?','Ela questiona as crenças da família e desenvolve o próprio senso de justiça.'],
['O que precisa acontecer para Chris Argent e Scott deixarem de ser definidos por lados opostos?','Chris revê suas crenças e muda a forma de enxergar as criaturas.'],
['Por que reduzir Stiles ao humor ignora uma parte essencial dele?','O humor é um mecanismo de enfrentamento, que não apaga inteligência, vulnerabilidade e coragem.'],
['Sem poderes, o que ainda tornaria Lydia, Stiles, Scott e Derek indispensáveis?','Liderança, investigação, estratégia e proteção.']];

const ARQUIVOS = [
['Por que o dom de uma banshee pode ser tão angustiante quanto poderoso?','Ela percebe sinais de morte, mas nem sempre consegue impedi-la.'],
['Como o Nogitsune transforma os aliados de alguém em parte da ameaça?','Com manipulação, ilusões e sofrimento psicológico.'],
['O que o Kanima revela sobre transformação e identidade?','Ele está ligado ao conflito interno, à identidade e à busca por um mestre.'],
['O que acontece quando alguém é apagado da memória de todos, mas continua existindo?','Isolamento, perda de vínculos e dificuldade de provar que a pessoa existiu.'],
['Por que identificar uma criatura não significa compreender suas intenções?','A espécie não revela personalidade nem motivações.'],
['Por que seria um erro tratar os Oni como outra variedade de lobisomem?','São entidades da mitologia japonesa, com características próprias.'],
['O que diferencia um Hellhound de uma criatura que só quer caçar ou matar?','Ele tem a função de proteger o equilíbrio sobrenatural e conduzir certos mortos.'],
['Como as quimeras mostram que combinar características não garante controle?','Os Doutores do Medo combinam artificialmente traços sobrenaturais.'],
['Por que Deaton é tão importante mesmo sem ser um combatente principal?','Ele oferece conhecimento, orientação e compreensão das regras.'],
['Sem o Nemeton, o que perderia importância na mitologia?','O elo central entre vários acontecimentos e criaturas.']];

const MEMORIA = [
['O que a descoberta de Laura Hale na floresta revela?','O assassinato da antiga Alfa, que abre a investigação envolvendo Derek e Peter.'],
['Por que a história dos Hale explica a desconfiança de Derek?','A tragédia familiar está na origem de parte das suas defesas.'],
['Qual a importância de Noshiko Yukimura no passado do Nogitsune?','Ela o enfrentou na Segunda Guerra Mundial e está ligada à sua prisão.'],
['Como os Argent influenciam os conflitos antes de Scott entender a transformação?','Representam uma tradição de caça que opõe humanos e criaturas.'],
['O que a história de Paige revela sobre Derek?','Ela foi importante para ele; sua transformação deixou uma culpa que ele carrega.'],
['Que acontecimento marcou a infância de Malia e sua família?','Ela se transformou numa viagem de carro na lua cheia; o acidente matou a mãe e a irmã adotivas.'],
['Por que os desaparecimentos dos Cavaleiros Fantasmas são diferentes?','As vítimas também são apagadas da memória dos outros.'],
['Qual a importância de Stiles e o xerife para a série?','É uma das principais bases emocionais de Stiles.'],
['Como a chegada de Liam altera a alcateia?','Ele é o primeiro Beta mordido por Scott, o que traz novas responsabilidades.'],
['O que o salto temporal da sexta temporada permite mostrar?','Personagens mais velhos, novas responsabilidades e as consequências do que viveram.']];

// Perfis: [pergunta, [opção, índices dos perfis que pontuam]...]
const ALIADO = [
['Há alguém numa foto antiga da família Hale que não deveria estar ali. O que você faz?',['Procuro detalhes que não combinem com a época','12'],['Procuro quem conheça a história da família','05'],['Confronto quem escondeu a foto','34'],['Guardo e observo quem se interessa por ela','31']],
['Stiles sumiu e o caderno dele tem páginas arrancadas. Primeira atitude?',['Reconstruir a investigação','12'],['Reunir a alcateia','05'],['Descobrir quem teve acesso ao caderno','23'],['Seguir a última pista','41']],
['Lydia ouviu algo que ninguém mais ouviu, e o grupo desconfia. Você…',['Acredita e tenta compreender','05'],['Procura evidências','21'],['Investiga o local','43'],['Busca uma explicação sobrenatural','52']],
['Derek oferece ajuda sem explicar o motivo. Você…',['Aceita, atento às intenções','51'],['Exige uma explicação','14'],['Confia na experiência dele','30'],['Investiga por conta própria','43']],
['Alguém da equipe esconde uma transformação. Você…',['Tenta entender o medo por trás','05'],['Pesquisa a criatura','25'],['Conversa em particular','50'],['Avalia o risco para os outros','34']],
['Pista óbvia ou uma contradição que ninguém notou?',['Sigo a pista menos evidente','14'],['Reúno todos para comparar','05'],['Busco prova concreta','23'],['Descubro quem ganha com a pista óbvia','31']],
['Seu aliado vai se arriscar por alguém que ama. Você…',['Mostra as consequências','23'],['Prepara um plano','12'],['Vai junto','40'],['Procura evitar o confronto','50']],
['Uma criatura ferida parece inofensiva e o grupo quer ir embora. Você…',['Descobre o que houve com ela','21'],['Observa à distância','35'],['Ajuda','05'],['Verifica se é armadilha','34']],
['Um desconhecido sabe sobre sua vida e oferece informação. Você…',['Pergunta como sabe tanto','14'],['Aceita, mas verifica tudo','25'],['Descobre quem ele representa','12'],['Não revela nada até entender','34']],
['O que mais pesa ao escolher quem investiga com você?',['Que não me abandone','04'],['Que ache respostas que ninguém acharia','12'],['Que mantenha a calma','53'],['Que perceba quando algo está errado','25']]];

const SOBREVIVER = [
['As fotos do seu melhor amigo sumiram e ninguém lembra dele. Primeira decisão?',['Buscar provas físicas','2'],['Ver se outros foram afetados','1'],['Procurar quem entende do sobrenatural','5'],['Ir ao último lugar em que estiveram juntos','3']],
['Há símbolos em árvores perto do Nemeton. Você…',['Fotografa antes de tocar','2'],['Identifica os símbolos','5'],['Procura sinais de visita recente','1'],['Avisa o grupo e não segue só','4']],
['Quem ajuda sua equipe pode ser o responsável. Você…',['Continua observando','1'],['Confronta com evidências','0'],['Avisa os demais','3'],['Investiga a motivação','2']],
['A criatura que persegue o grupo evita uma área. Você…',['Investiga o local','2'],['Usa como rota de fuga','4'],['Estuda o comportamento dela','5'],['Atrai a criatura para longe dos outros','3']],
['A pessoa mais inteligente está ferida; a mais rápida não sabe tudo. Quem leva a informação?',['Quem sabe interpretá-la','5'],['Quem chega primeiro','4'],['Divido a informação','1'],['Crio um plano que não dependa de uma só','0']],
['Uma solução perfeita cobra um preço desconhecido. Você…',['Descobre o preço antes','1'],['Rejeita','4'],['Investiga quem já aceitou','2'],['Considera se não houver saída','0']],
['Alguém da equipe está sendo manipulado e não acredita em você. Você…',['Apresenta provas','2'],['Chama alguém em quem a pessoa confie','0'],['Afasta a pessoa da influência','3'],['Espera para mostrar a contradição','1']],
['Duas entradas: uma com sinais recentes, outra abandonada. Você…',['Usa a recente, para saber quem esteve ali','2'],['Usa a abandonada, menos vigiada','4'],['Examina as duas antes','1'],['Divide a equipe','0']],
['Quem já causou sofrimento deu a informação que salvou vocês. O que pesa?',['O histórico','4'],['A veracidade atual','5'],['A chance de estar mudando','0'],['O risco para o grupo','3']],
['Você sobreviveu, mas não impediu tudo. Como encara?',['Preciso aprender com isso','5'],['Nem tudo se controla','4'],['Preciso estar preparado','0'],['Sobreviver também é proteger alguém','3']]];

const QUIZZES = {
  trivia:      {nome:'Você realmente conhece Teen Wolf?', tipo:'certo', q:TRIVIA},
  personagens: {nome:'Por trás dos personagens', tipo:'aberta', q:PERSONAGENS},
  arquivos:    {nome:'Arquivos sobrenaturais', tipo:'aberta', q:ARQUIVOS},
  memoria:     {nome:'Sua memória de Beacon Hills', tipo:'aberta', q:MEMORIA},
  aliado:      {nome:'Qual personagem seria seu aliado?', tipo:'perfil', q:ALIADO, r:['Scott McCall','Stiles Stilinski','Lydia Martin','Derek Hale','Malia Tate','Kira Yukimura']},
  sobreviver:  {nome:'Você sobreviveria em Beacon Hills?', tipo:'perfil', q:SOBREVIVER, r:['O líder','O estrategista','O investigador','O protetor','O sobrevivente','O especialista sobrenatural']}
};
let S;

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

function loadQuiz(id) {
  S = {id, i:0, pontos:0, perfil:[0,0,0,0,0,0]};
  document.querySelectorAll('.qsb').forEach(b => b.classList.toggle('on', b.id === 'btn-' + id));
  render();
}

function render() {
  const Q = QUIZZES[S.id], box = document.getElementById('quizMain');
  box.replaceChildren(el('h2', Q.nome, 'qz-title'));
  const botao = (texto, fn, cls = 'qz-opt') => {
    const b = el('button', texto, cls); b.onclick = fn; box.append(b); return b;
  };
  const avancar = () => { S.i++; render(); };

  if (S.i >= Q.q.length) {
    if (Q.tipo === 'perfil') {
      const max = Math.max(...S.perfil);
      const nomes = Q.r.filter((_, i) => S.perfil[i] === max);
      box.append(el('p', 'Seu resultado', 'qz-meta'), el('p', nomes.join(' e '), 'qz-result'));
    } else {
      box.append(el('p', (Q.tipo === 'certo' ? 'Acertos: ' : 'Você marcou como acertadas: ') + S.pontos + ' de ' + Q.q.length, 'qz-result'));
    }
    botao('Refazer quiz', () => loadQuiz(S.id), 'qz-next');
    return;
  }

  const [pergunta, ...resto] = Q.q[S.i];
  box.append(el('p', `Pergunta ${S.i + 1} de ${Q.q.length}`, 'qz-meta'), el('p', pergunta, 'qz-q'));

  if (Q.tipo === 'aberta') {
    const campo = el('textarea', '', 'qz-text');
    campo.placeholder = 'Escreva sua resposta antes de conferir';
    campo.setAttribute('aria-label', 'Sua resposta');
    box.append(campo);
    const ver = botao('Ver resposta esperada', () => {
      ver.remove();
      box.append(el('p', resto[0], 'qz-gab'));
      botao('Acertei', () => { S.pontos++; avancar(); });
      botao('Não acertei', avancar);
    }, 'qz-next');
  } else if (Q.tipo === 'perfil') {
    resto.forEach(([texto, ids]) => botao(texto, () => {
      [...ids].forEach(n => S.perfil[n]++); avancar();
    }));
  } else {
    const certa = resto[0];
    const botoes = shuffle(resto).map(texto => botao(texto, () => {
      botoes.forEach(b => { b.disabled = true; if (b.textContent === certa) b.classList.add('certa'); });
      if (texto === certa) S.pontos++;
      else botoes.find(b => b.textContent === texto).classList.add('errada');
      botao('Próxima pergunta', avancar, 'qz-next');
    }));
  }
}

document.querySelector('.quiz-sidebar').replaceChildren(el('div', 'Escolha o quiz', 'qs-title'),
  ...Object.entries(QUIZZES).map(([id, q]) => {
    const b = el('button', q.nome, 'qsb'); b.id = 'btn-' + id; b.onclick = () => loadQuiz(id); return b;
  }));
