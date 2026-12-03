/**
 * O blog: os textos que eu publiquei no LinkedIn, do jeito que saíram, só sem as hashtags.
 * Cada um ganha uma página em /blog/<slug> e uma capa desenhada em código (CapaPost)
 * com a mesma manchete do card que foi junto no post.
 *
 * Corpo: string é parágrafo; { titulo } é um intertítulo; { codigo } é bloco de código;
 * { lista } é uma lista. O último parágrafo terminando em "?" vira a pergunta do fim,
 * com o convite pra responder no LinkedIn.
 */
export type Bloco = string | { titulo: string } | { codigo: string } | { lista: string[] }

export interface Capa {
  rotulo: string
  linhas: string[]
  /** índice da linha pintada de âmbar */
  destaque?: number
  claro?: boolean
}

export interface Post {
  slug: string
  titulo: string
  resumo: string
  data: string
  temas: string[]
  linkedin: string
  /** o post mais lido aparece em destaque na home */
  maisLido?: boolean
  capa: Capa
  corpo: Bloco[]
}

const li = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`

export const posts: Post[] = [
  {
    slug: 'evento-duplicado-no-consumidor',
    titulo: 'O evento vai chegar duas vezes no consumidor',
    resumo:
      'Tudo bem gravar o evento numa outbox, mas o que acontece quando ele chega duas vezes no consumidor? E ele vai chegar, e é mais comum do que parece.',
    data: '2026-11-30',
    temas: ['mensageria', 'banco de dados'],
    linkedin: li('7533155602907230208'),
    capa: { rotulo: 'mensageria · outbox', linhas: ['O evento', 'vai chegar', 'duas vezes.'], destaque: 2 },
    corpo: [
      'Depois do post sobre chamada HTTP dentro de @Transactional, a pergunta que mais apareceu nos comentários foi sobre o outro lado da história. Tudo bem gravar o evento numa outbox, mas o que acontece quando ele chega duas vezes no consumidor?',
      'E ele vai chegar, e é mais comum do que parece. RabbitMQ, Kafka e a maioria dos brokers trabalham com entrega pelo menos uma vez. Se o consumidor cair depois de processar e antes de confirmar a mensagem, ela volta pra fila. Se a outbox publicar e o processo morrer antes de marcar a linha como enviada, ela sai de novo. E isso não é bug, na verdade faz parte do contrato do broker.',
      'O que tenho feito é tratar a deduplicação como parte do próprio processamento. Cada mensagem carrega um ID, e o consumidor grava esse ID numa tabela de mensagens processadas com unique constraint, na mesma transação em que aplica o efeito no banco. Se a repetida chegar, o insert falha, o consumidor confirma a mensagem e segue.',
      'Quando o efeito sai do banco, como uma cobrança, essa tabela sozinha não resolve. Aí entra a chave de idempotência enviada pro provedor, que garante que a segunda tentativa não vira uma segunda cobrança.',
      'Essa tabela também cresce. Por quanto tempo guardar os IDs depende de quanto tempo uma mensagem pode ficar presa em retry ou na DLQ antes de ser reprocessada.',
      'Nos sistemas de vocês, a deduplicação fica no consumidor, no banco ou vocês confiam no broker?',
    ],
  },
  {
    slug: 'chamada-http-dentro-de-transactional',
    titulo: 'Chamada HTTP dentro de @Transactional',
    resumo:
      'Uma das coisas que mais vejo derrubar sistema em produção não é bug de regra de negócio. É chamada HTTP dentro de @Transactional.',
    data: '2026-11-27',
    temas: ['transação', 'spring boot'],
    linkedin: li('7532067173104574464'),
    maisLido: true,
    capa: { rotulo: 'spring boot · transação', linhas: ['HTTP dentro de', '@Transactional'], destaque: 1 },
    corpo: [
      'Uma das coisas que mais vejo derrubar sistema em produção não é bug de regra de negócio. É chamada HTTP dentro de @Transactional.',
      'O código parece inofensivo. O método salva o pedido, chama a API de pagamento e depois atualiza o status. Tudo dentro da mesma transação, porque assim, se algo falhar, o banco desfaz tudo.',
      'Só que o banco não desfaz o que aconteceu fora dele. Se o pagamento foi aprovado e o commit falhou logo depois, o cliente foi cobrado por um pedido que não existe. E o caminho contrário também acontece, o commit passa e a resposta da API nunca chega.',
      'Tem ainda um custo que quase ninguém mede. Enquanto a API externa não responde, a conexão com o banco fica presa. Basta o serviço de pagamento ficar lento por alguns minutos para o pool de conexões esgotar e a aplicação inteira parar, inclusive as telas que nem usam pagamento.',
      'O que tenho feito nos meus projetos é separar as duas coisas. A transação fica curta e só mexe no banco. A chamada externa acontece depois do commit, com @TransactionalEventListener na fase AFTER_COMMIT, ou passa por uma tabela de outbox quando o evento não pode se perder. Quando existe fila no meio, o consumidor precisa ser idempotente, porque a mensagem pode chegar mais de uma vez.',
      'Dá mais trabalho no começo, mas o comportamento em falha fica previsível, e é isso que importa quando uma integração cai em produção.',
      'Nos projetos de vocês, chamada externa dentro de transação é proibida ou ainda passa no code review?',
    ],
  },
  {
    slug: 'deleted-at-em-toda-tabela',
    titulo: 'deleted_at em toda tabela?',
    resumo: 'Quase todo projeto que eu pego tem uma coluna deleted_at. E quase nenhum precisava dela.',
    data: '2026-11-23',
    temas: ['banco de dados', 'lgpd'],
    linkedin: li('7530712655565824000'),
    capa: { rotulo: 'postgresql · soft delete', linhas: ['deleted_at', 'em toda tabela?'], destaque: 0, claro: true },
    corpo: [
      'Quase todo projeto que eu pego tem uma coluna deleted_at. E quase nenhum precisava dela.',
      'O soft delete parece a escolha segura. Em vez de apagar o registro, você marca como excluído e, se alguém apagar sem querer, dá pra recuperar. Só que essa segurança cobra um preço que aparece aos poucos.',
      'Toda consulta do sistema passa a precisar de um WHERE deleted_at IS NULL. Basta esquecer em um relatório ou numa query nova pra um cliente excluído voltar a aparecer na tela. No Hibernate dá pra usar @SQLRestriction na entidade, mas aí o filtro some de vista e alguém sempre se surpreende quando uma query nativa traz o que não devia.',
      'A unique constraint também quebra. Se o e-mail é único e o usuário excluído continua na tabela, ninguém consegue se cadastrar de novo com aquele e-mail. Dá pra resolver com índice parcial no PostgreSQL, e funciona, mas é mais uma coisa que alguém precisa lembrar.',
      'E tem a LGPD. Quando o titular pede a exclusão dos dados, marcar como excluído não é excluir. O dado continua lá, no backup e no dump que alguém fez pra testar.',
      'Na maioria dos casos o que a gente quer de verdade é outra coisa. Às vezes é histórico de quem mudou o quê, e uma tabela de auditoria resolve melhor. Às vezes é um estado do negócio, como pedido cancelado ou contrato encerrado, que merece ser um status com nome e não uma data de exclusão. E às vezes é só poder desfazer, o que normalmente precisa existir por poucos dias.',
      'Nos painéis que fiz recentemente eu fui por esse caminho. Exclusão de verdade, com o registro na auditoria de quem apagou e quando. O código ficou mais simples e nenhuma consulta precisa lembrar de filtrar nada.',
      'Não estou dizendo que soft delete nunca serve. Em sistema financeiro, por exemplo, apagar registro nem é opção. Mas colocar deleted_at em todas as tabelas por padrão é decidir antes de entender o problema.',
      'Nos projetos de vocês, soft delete é regra ou exceção?',
    ],
  },
  {
    slug: 'a-vaga-de-junior-nao-vai-voltar',
    titulo: 'A vaga de júnior não vai voltar',
    resumo: 'E não estou falando de crise ou de mercado fraco. Estou falando da função.',
    data: '2026-11-20',
    temas: ['carreira', 'ia'],
    linkedin: li('7529581578273075200'),
    capa: { rotulo: 'carreira · ia', linhas: ['A vaga de', 'júnior não', 'vai voltar.'], destaque: 1 },
    corpo: [
      'A vaga de júnior não vai voltar.',
      'E não estou falando de crise ou de mercado fraco. Estou falando da função.',
      'Pense no que um júnior fazia no primeiro ano de empresa. Montava tela, fazia CRUD, corrigia bug pequeno, escrevia o teste que ninguém queria escrever. Era trabalho simples, mas era ali que ele aprendia.',
      'Hoje a IA faz tudo isso em minutos.',
      'O júnior nunca foi contratado pela produtividade. Ele era um investimento. A empresa aceitava pagar pelos erros do começo porque em dois anos ele virava pleno. Só que a tarefa que servia de treino deixou de existir, e sem ela essa conta não fecha mais.',
      'Isso não quer dizer que quem está começando acabou. Quer dizer que a porta de entrada mudou de lugar.',
      'Quem entra agora precisa chegar sabendo o que antes levava anos pra aprender. Entender por que uma arquitetura faz sentido, revisar o que a IA escreveu e perceber quando ela errou, colocar um sistema no ar e manter ele funcionando.',
      'É assim que eu construo meus projetos hoje. A IA escreve muito código, mas quem decide o banco, a API, o deploy e o que vai pra produção sou eu. E é isso que eu vejo o mercado procurando.',
      'Continuar estudando pra ser o júnior de 2020 é se preparar pra uma vaga que não abre mais.',
      'Pra você, a vaga de júnior morreu ou só mudou de cara?',
    ],
  },
  {
    slug: 'refatoracao-demorada',
    titulo: 'Refatoração demorada começa no primeiro commit',
    resumo: 'Refatoração que demora dias pra terminar quase sempre tem o mesmo motivo. O código foi feito só pra rodar.',
    data: '2026-11-16',
    temas: ['arquitetura'],
    linkedin: li('7528164429629304832'),
    capa: { rotulo: 'engenharia de software', linhas: ['Refatoração', 'demorada começa', 'no primeiro commit.'], destaque: 2 },
    corpo: [
      'Refatoração que demora dias pra terminar quase sempre tem o mesmo motivo. O código foi feito só pra rodar.',
      'Alguém foi amontoando código sem pensar em estrutura, sem olhar pros requisitos, sem uma base pra seguir. Na hora funcionou. O problema aparece quando alguém precisa mexer.',
      'Não tô dizendo que refatorar é ruim. Refatoração é importante, requisito muda e o código precisa acompanhar. Mas isso é diferente de passar uma semana arrumando uma coisa que ninguém sabe o que vai quebrar se mexer.',
      'O dev que entende isso não começa um projeto sem ter um norte. Antes de escrever código, ele entende o problema, pensa na arquitetura e define o que vai seguir. E isso não quer dizer aplicar DDD num cadastro de clientes. Quer dizer ter uma estrutura que faça sentido pro tamanho do projeto.',
      'Por isso eu configuro CI/CD no GitHub Actions até em projeto pequeno. A questão não é o tamanho do projeto, é a credibilidade que você passa e o quanto você trabalha de forma profissional.',
      'Com teste é a mesma coisa. Não é sobre quantidade, é sobre ter o que garanta que o comportamento importante não quebra. Ter muitos testes não é exagero, é se prevenir.',
      'E hoje isso pesa ainda mais, porque o dev nem sempre escreve o código. Muitas vezes quem escreve é a IA. Então a responsabilidade fica quase inteira na arquitetura e na engenharia que o dev deveria ter feito antes. Se a base for ruim, a IA vai seguir essa base.',
      'Qual foi a refatoração mais demorada que você já pegou, e o que faltou no começo daquele projeto?',
    ],
  },
  {
    slug: 'lock-otimista',
    titulo: 'Duas pessoas salvaram o mesmo cadastro. Só uma alteração sobreviveu.',
    resumo:
      'Duas pessoas abrem o mesmo cadastro no painel. Uma muda o telefone, a outra muda o endereço. As duas clicam em salvar. Só uma alteração sobrevive.',
    data: '2026-11-12',
    temas: ['concorrência', 'banco de dados'],
    linkedin: li('7526658370158735360'),
    capa: { rotulo: 'lock otimista · jpa', linhas: ['Duas pessoas', 'salvaram.', 'Uma sobreviveu.'], destaque: 2 },
    corpo: [
      'Duas pessoas abrem o mesmo cadastro no painel. Uma muda o telefone, a outra muda o endereço. As duas clicam em salvar.',
      'Resultado? Só uma alteração sobrevive. A outra some, sem erro, sem aviso, sem ninguém perceber.',
      'Isso apareceu de verdade no painel da ONG que apresentei essa semana. A diretoria inteira mexe no mesmo conteúdo, então não demorou. O nome disso é lost update.',
      'Pensa numa folha impressa que duas pessoas pegam pra corrigir. Cada uma risca o que quer e devolve. Quem devolveu por último manda a folha dela pra gráfica, e a correção da outra vai direto pro lixo.',
      'A solução que eu usei se chama lock otimista, e é mais simples do que parece. Cada registro ganha um número de versão. Quando você abre o item, o front guarda esse número. Na hora de salvar, o banco só aceita se a versão ainda for a mesma que você viu, e já aumenta ela em 1 no mesmo comando.',
      { codigo: 'UPDATE item SET titulo = ?, versao = versao + 1 WHERE id = ? AND versao = ?' },
      'Se esse update mexer em zero linhas, é porque alguém salvou antes de você. A API devolve 409 e o front avisa, em vez de sobrescrever calado.',
      'No Java isso já vem praticamente pronto. Coloca @Version num campo da entidade e o Hibernate monta esse WHERE sozinho, e ainda lança OptimisticLockException quando a versão não bate. No Quarkus com Panache e no Spring Data funciona igual.',
      '"Mas por que não trava o registro de uma vez?" Porque na maioria dos painéis o conflito é raro. Travar enquanto a tela tá aberta cria outro problema, a pessoa abre o item, vai almoçar, e ninguém consegue editar até ela voltar.',
      'E o detalhe que quase ninguém cuida é o que acontece depois do 409. Mostrar só "tente novamente" faz a pessoa perder tudo que digitou. O certo é recarregar a versão nova e mostrar o que mudou, pra ela decidir.',
      'Já perderam dado em produção por causa de duas pessoas editando a mesma coisa? Como vocês resolveram?',
    ],
  },
  {
    slug: 'computador-nao-sabe-sortear',
    titulo: 'Computador não sabe sortear',
    resumo:
      'Passei mais de 8 mil horas no Minecraft e só agora entendi como o jogo decide para onde voa o bloco que eu quebro.',
    data: '2026-10-30',
    temas: ['segurança'],
    linkedin: li('7521972812014678016'),
    capa: { rotulo: 'segurança · aleatoriedade', linhas: ['Computador', 'não sabe', 'sortear.'], destaque: 2 },
    corpo: [
      'Passei mais de 8 mil horas no Minecraft e só agora entendi como o jogo decide para onde voa o bloco que eu quebro.',
      'Todos nós sabemos que o computador não sabe sortear. Ele só sabe fazer conta. Quando um jogo precisa de algo "aleatório", ele usa uma fórmula que pega o número anterior, multiplica por um valor enorme, soma outro e fica com o resto de uma divisão. É um pouco complicado, mas de fato funciona e o resultado parece aleatório. Mas tem um problema... é totalmente previsível para quem conhece o primeiro número da sequência.',
      'No Minecraft, esse primeiro número tem um nome que todo jogador conhece, a seed. É por isso que a mesma seed gera exatamente o mesmo mundo em qualquer computador. E foi por isso também que a comunidade conseguiu descobrir a seed de uma imagem famosa do jogo fazendo a conta ao contrário, testando trilhões de possibilidades com o computador de milhares de jogadores.',
      'Para um jogo, essa previsibilidade não é problema. Para segurança, é.',
      'Uma chave de criptografia ou um token de sessão não pode ser adivinhado. Por isso, uma empresa que uso muito no meu dia a dia, a Cloudflare, se empenhou e foi buscar imprevisibilidade fora do computador. No escritório de São Francisco existe uma parede com cerca de 100 luminárias de lava filmadas o tempo todo. Em Londres, uma parede de pêndulos duplos, que se movem de forma caótica. Em Singapura, um contador Geiger medindo o decaimento de uma pastilha de urânio, em que nem a física consegue prever qual átomo vai decair primeiro.',
      'Tudo isso vira número e entra na mistura que ajuda a proteger parte do tráfego da internet.',
      'E para nós, desenvolvedores, tem uma lição aqui. Math.random() e java.util.Random servem para jogo, animação e sorteio de cor. Para senha, token, código de verificação ou qualquer coisa ligada a segurança, o caminho é o gerador criptográfico da linguagem, como crypto.getRandomValues() no JavaScript ou SecureRandom no Java.',
      'E vocês, já encontraram um Math.random() gerando token em produção?',
    ],
  },
  {
    slug: 'retry-sem-idempotencia',
    titulo: 'Retry sem idempotência duplica mensagem',
    resumo:
      'Colocar retry no consumidor da fila parece resolver o problema de falha, mas abre outro que pouca gente lembra, a mensagem duplicada.',
    data: '2026-10-29',
    temas: ['mensageria', 'idempotência'],
    linkedin: li('7521620222701826048'),
    capa: { rotulo: 'mensageria · rabbitmq', linhas: ['Retry sem', 'idempotência', 'duplica mensagem.'], destaque: 2 },
    corpo: [
      'Colocar retry no consumidor da fila parece resolver o problema de falha, mas abre outro que pouca gente lembra, a mensagem duplicada.',
      'O RabbitMQ garante que a mensagem vai ser entregue pelo menos uma vez, e não exatamente uma vez. Se o consumidor processa a mensagem e cai antes de mandar o ack, o broker entende que deu errado e entrega de novo. Aí o cliente recebe o mesmo e-mail duas vezes, a cobrança roda duas vezes, o pedido é criado duplicado.',
      'E isso não é caso raro. Basta um timeout de rede na hora do ack, um deploy que reinicia o consumidor no meio do processamento ou um pod que morre por falta de memória. Em produção, alguma dessas coisas vai acontecer em algum momento.',
      'O retry com backoff resolve a falha temporária, mas sem idempotência cada nova tentativa é uma chance a mais de duplicar alguma coisa. Idempotência, nesse caso, é garantir que processar a mesma mensagem uma vez ou dez vezes dá o mesmo resultado.',
      { titulo: 'O jeito mais simples que eu conheço de resolver isso' },
      {
        lista: [
          'Todo evento já sai da origem com um ID único',
          'O consumidor salva esse ID numa tabela com unique constraint, na mesma transação da operação',
          'Se o ID já existe, a mensagem já foi processada, então ele só dá o ack e segue',
          'Depois de algumas tentativas sem sucesso, a mensagem vai para uma DLQ em vez de ficar em loop',
        ],
      },
      'O detalhe da mesma transação é o que faz funcionar. Se o ID for salvo numa transação e a operação em outra, pode acontecer de gravar o ID e a operação falhar, e aí a mensagem nunca mais é processada. Ou o contrário, a operação acontece, o ID não é salvo e a duplicação volta.',
      'Quando o efeito sai do seu banco, como enviar um e-mail ou chamar uma API de pagamento, a transação não cobre tudo. Nesse caso vale usar a chave de idempotência que o próprio provedor oferece. Muitas APIs de pagamento aceitam um ID no header e ignoram a segunda chamada igual.',
      'Outro cuidado é limpar essa tabela de tempos em tempos. Os IDs só precisam ficar guardados pelo tempo em que uma reentrega ainda pode acontecer.',
      'Vale lembrar que nem toda operação precisa disso. Marcar um pedido como pago pode rodar duas vezes que o resultado é o mesmo. Somar um valor no saldo já não.',
      'E vocês, tratam isso no consumidor, no produtor ou deixam o banco resolver?',
    ],
  },
  {
    slug: 'escalar-a-api-nao-escala-o-banco',
    titulo: 'Escalar a API não escala o banco',
    resumo:
      'Por padrão, o Spring Boot usa o HikariCP com até 10 conexões por instância. Olhando assim parece pouco, o problema é quando você multiplica.',
    data: '2026-10-28',
    temas: ['banco de dados', 'performance'],
    linkedin: li('7521223121077575680'),
    capa: { rotulo: 'spring boot · quarkus · postgresql', linhas: ['Escalar a API', 'não escala', 'o banco.'], destaque: 2, claro: true },
    corpo: [
      'Esses dias, numa conversa nos comentários sobre pool de conexões, caiu uma ficha que eu nunca tinha parado pra pensar direito. E acho que muita gente também nunca parou.',
      'Por padrão, o Spring Boot usa o HikariCP com até 10 conexões por instância. No Quarkus esse padrão é 20. Olhando assim parece pouco, o problema é quando você multiplica.',
      'Se a API roda com 4 instâncias no Spring, já são 40 conexões. Num pico, o autoscaling sobe pra 8 instâncias e isso vira 80. E no deploy com rolling update fica pior, porque as instâncias novas sobem antes das antigas saírem, então por alguns minutos as duas versões ficam ligadas no banco ao mesmo tempo.',
      'Só que o PostgreSQL vem com limite padrão de 100 conexões. E ainda tem o worker, o job agendado e alguém abrindo o DBeaver pra investigar o problema.',
      'Aí aparece o "too many connections" bem na hora que a aplicação mais precisava responder. E subir mais instância nesse momento só piora.',
      { titulo: 'O que dá pra fazer' },
      'Fazer a conta antes. Pega o limite do banco, tira uma reserva e divide pelo número máximo de instâncias que podem estar rodando ao mesmo tempo, contando as do deploy. Esse é o tamanho do pool de cada instância.',
      'Entender que pool maior não deixa nada mais rápido. O banco tem poucos núcleos, e um monte de conexão disputando a mesma CPU só aumenta a fila.',
      'Quando o número de instâncias crescer, colocar um PgBouncer na frente. Ele deixa várias instâncias dividirem poucas conexões reais com o banco.',
      'Nos meus projetos com Quarkus e Spring eu sempre deixei o pool no padrão e nunca tinha pensado nisso, porque tudo rodava numa instância só. É o tipo de coisa que só aparece quando o sistema começa a crescer.',
      'E vocês, já ajustaram o tamanho do pool no projeto ou também deixam no padrão?',
    ],
  },
  {
    slug: 'por-que-vaga-java-pede-angular',
    titulo: 'Por que quase toda vaga Java full-stack pede Angular?',
    resumo:
      'Nas últimas semanas me candidatei a várias vagas full-stack com Java no back. Quase todas pediam Angular no front, e eu trabalho com React. Fui entender o motivo.',
    data: '2026-10-26',
    temas: ['carreira', 'front-end'],
    linkedin: li('7520475357821423616'),
    capa: { rotulo: 'java · angular · react', linhas: ['Por que a vaga', 'Java pede', 'Angular?'], destaque: 2 },
    corpo: [
      'Nas últimas semanas me candidatei a várias vagas full-stack com Java no back. Quase todas pediam Angular no front, e eu trabalho com React. Fui entender o motivo e faz bastante sentido.',
      'Quem mais contrata Java full-stack são empresas grandes e consultorias que atendem banco, seguradora e governo. Muitos desses sistemas tiveram o front padronizado entre 2016 e 2019, quando o Angular novo foi lançado, e continuam em produção até hoje.',
      'Angular também conversa bem com quem vem do Spring. Os dois já chegam com a estrutura decidida, com injeção de dependência, módulos, services e decorators que lembram as anotações do Java. Num time grande, isso significa menos discussão sobre como organizar o projeto. O React é só uma biblioteca e cada time monta a arquitetura do seu jeito, o que funciona muito bem em produto e startup, mas dá mais trabalho de padronizar com 50 pessoas mexendo no mesmo código.',
      'E tem o TypeScript desde o primeiro dia, o que dá a sensação de segurança que quem trabalha com Java valoriza.',
      'O que eu tirei disso é que a distância entre React e Angular é menor do que parece. Tipagem com TypeScript, componentização, consumo de API REST e separar regra em services, tudo isso eu já faço. No app de agendamento que estou construindo, o front em React Native consome uma API em Quarkus, e boa parte das decisões são as mesmas que um projeto Angular exigiria. O que muda é a forma, e forma se aprende.',
      'Pra quem é dev Java e trabalha com React, vale olhar o Angular com outros olhos. E pra quem contrata fica a pergunta. Vocês preferem alguém que já domina Angular ou alguém que entende bem o back e aprende o framework do front rápido?',
    ],
  },
  {
    slug: 'fisica-na-interface-so-com-gsap',
    titulo: 'Física na interface só com GSAP',
    resumo:
      'Quase todo mundo que quer colocar física num site começa instalando matter.js. No meu portfólio eu fiz o caminho contrário e usei só GSAP.',
    data: '2026-10-25',
    temas: ['front-end'],
    linkedin: li('7520197056444035072'),
    capa: { rotulo: 'front-end · gsap', linhas: ['Física na', 'interface sem', 'matter.js.'], destaque: 2, claro: true },
    corpo: [
      'Quase todo mundo que quer colocar física num site começa instalando matter.js. No meu portfólio eu fiz o caminho contrário e usei só GSAP.',
      'Quando a gente pensa em física na web, a primeira coisa que vem é matter.js ou Three.js. Só que pra interação de interface você quase nunca precisa simular um mundo inteiro. Você precisa que o elemento tenha peso, continue o movimento depois que solta e volte pro lugar de um jeito que pareça natural.',
      'Três coisas resolveram quase tudo.',
      { titulo: '1. Drag com inércia' },
      'Draggable com o InertiaPlugin. Você arrasta, solta, e o elemento continua com a velocidade que tinha, desacelerando até parar. Com bounds e edgeResistance ele bate na borda e volta, em vez de sumir da tela.',
      { titulo: '2. Gravidade' },
      'O Physics2DPlugin recebe velocidade, ângulo e gravidade, e calcula a trajetória sozinho. Uso pra grãos de café caindo e quicando num pires. São poucas linhas e não precisa de loop próprio.',
      { titulo: '3. Skew pela velocidade do scroll' },
      'O título inclina conforme a velocidade com que você rola a página e volta a zero quando você para. A velocidade vem do Lenis e o quickTo faz a suavização.',
      {
        codigo:
          'const skew = gsap.quickTo(".titulo", "skewY", { duration: 0.4, ease: "power3" })\nlenis.on("scroll", (l) => skew(gsap.utils.clamp(-8, 8, l.velocity * 0.3)))',
      },
      'O clamp é o que impede o texto de entortar demais numa rolagem forte.',
      'E quando faz sentido usar matter.js? Quando os objetos precisam colidir entre si. Uma pilha de caixas caindo uma em cima da outra, um jogo, qualquer coisa em que um corpo empurra o outro. O GSAP não calcula colisão entre elementos, ele anima cada um no seu caminho. Pra interface isso basta e sai bem mais leve.',
      'Outro detalhe. Desde a versão 3.13 todos os plugins do GSAP ficaram gratuitos, inclusive Draggable, Inertia, Physics2D e SplitText, que antes eram pagos.',
      'Você já colocou física em alguma interface sua ou ainda acha que é exagero pra um site?',
    ],
  },
  {
    slug: 'pipeline-em-1944',
    titulo: 'Um pipeline em 1944, com cartão de papel',
    resumo:
      'Uma história de Los Alamos que eu não conhecia e que tem tudo a ver com o que a gente faz no dia a dia.',
    data: '2026-10-22',
    temas: ['história'],
    linkedin: li('7519062661125414912'),
    capa: { rotulo: 'história · computação', linhas: ['Um pipeline', 'em 1944,', 'com cartão de papel.'], destaque: 1 },
    corpo: [
      'Tô estudando física de novo e lembrei o quanto é bom observar o mundo e tentar entender como as coisas funcionam. E aí fui parar numa história de Los Alamos que eu não conhecia e que tem tudo a ver com o que a gente faz no dia a dia.',
      'Em 1944, no Projeto Manhattan, ainda não existia computador como a gente conhece. Os cálculos da bomba eram feitos por pessoas, a maioria mulheres, muitas delas esposas dos cientistas, usando calculadoras mecânicas do tamanho de uma máquina de escrever. Cada uma cuidava de uma parte da conta e passava pra próxima.',
      'Aí chegaram as máquinas de cartões perfurados da IBM. O Feynman, com 25 anos na época, fez uma competição entre as pessoas e as máquinas. Ficou praticamente empatado por dois dias. No terceiro, o pessoal cansou e as máquinas não.',
      'Só que as máquinas tinham um problema. Cada uma fazia uma operação só, então enquanto um cálculo estava na de multiplicar, as outras ficavam paradas.',
      'Quem resolveu isso foram os próprios operadores, soldados que trabalhavam nas máquinas em três turnos por dia. Eles separaram cada problema com cartões de uma cor e começaram a rodar dois ou três ao mesmo tempo, cada um numa etapa. Um cálculo que levava uns três meses passou a levar umas três semanas.',
      'Isso é um pipeline. Em 1944, com cartão de papel.',
      'É o mesmo princípio do processador do seu computador, que começa a próxima instrução antes da anterior terminar. E é a mesma ideia de uma esteira de CI/CD, em que cada mudança passa por build, teste e deploy enquanto a próxima já tá na fila.',
      'O que mais me pegou nessa história é que ninguém precisou de tecnologia moderna pra pensar em paralelismo. Precisou de alguém olhando pras máquinas paradas e pensando "dá pra fazer melhor". E quem teve a ideia não foi o gênio famoso, foi quem operava a máquina todo dia.',
      'Muita coisa que a gente usa no desenvolvimento não nasceu na computação. Nasceu de gente resolvendo problema real com o que tinha na mão.',
      'A história tá no livro "Deve Ser Brincadeira, Sr. Feynman!" e no artigo "Trinity by the Numbers", do Nicholas Lewis, de Los Alamos.',
    ],
  },
  {
    slug: 'spec-driven-development',
    titulo: 'Spec-Driven Development na prática',
    resumo:
      'Duas vagas da mesma empresa pediam Spec-Driven Development, GitHub Copilot, Skills e MCPs nos requisitos obrigatórios. Eu já trabalho desse jeito faz uns meses.',
    data: '2026-10-17',
    temas: ['ia', 'carreira'],
    linkedin: li('7517308935398223872'),
    capa: { rotulo: 'ia · desenvolvimento', linhas: ['Primeiro a spec.', 'Depois', 'o agente.'], destaque: 0, claro: true },
    corpo: [
      'Essa semana eu tava olhando vagas de dev Java pleno e uma coisa me chamou atenção. Duas vagas da mesma empresa pediam Spec-Driven Development, GitHub Copilot, Skills e MCPs nos requisitos obrigatórios, do lado de Spring Boot e testes.',
      'Eu já trabalho desse jeito faz uns meses, então resolvi contar o que mudou na prática pra mim.',
      'Antes de pedir qualquer código pro agente, eu escrevo uma especificação. O que a funcionalidade precisa fazer, quais são as regras de negócio, que erros podem acontecer e como eu vou saber que tá pronto. Depois eu monto um plano com as etapas. Só aí o agente começa a implementar, e o meu trabalho vira revisar, testar e corrigir o rumo quando precisa.',
      'O que eu percebi é que a parte difícil continua lá, ela só aparece em outro momento. Se a especificação tá vaga, o agente entrega um código que compila, passa nos testes que ele mesmo escreveu e resolve o problema errado. E quem não entende de arquitetura, banco e regra de negócio nem percebe que isso aconteceu.',
      'Por isso eu não compro muito essa ideia de que IA vai substituir quem sabe desenvolver. Pelo que eu vejo no dia a dia, ela deixa muito mais claro quem entende o que tá construindo.',
      'E pelo visto as empresas já tão olhando pra isso na hora de contratar.',
      'Vocês já trabalham assim ou ainda olham com desconfiança?',
    ],
  },
  {
    slug: 'virtual-threads-pinning',
    titulo: 'Virtual threads e o garçom que não larga a mesa',
    resumo:
      'Sua API está com virtual threads, a CPU está em 10% e mesmo assim tudo travado. Como isso acontece?',
    data: '2026-10-14',
    temas: ['java', 'performance'],
    linkedin: li('7516138752805740545'),
    capa: { rotulo: 'java 21 · java 25', linhas: ['CPU em 10%.', 'API travada.', 'Pinning.'], destaque: 2 },
    corpo: [
      'Sua API está com virtual threads, a CPU está em 10% e mesmo assim tudo travado. Como isso acontece?',
      'Um tempo atrás eu falei aqui que, com virtual threads, o Java finalmente parou de deixar o garçom preso na mesa esperando o cliente comer. Só que tem um detalhe que eu não contei. Em algumas situações o garçom ainda fica preso, e isso tem nome, pinning.',
      'As virtual threads rodam em cima de poucas threads de verdade do sistema, as carrier threads. Por padrão é uma por núcleo, então numa máquina de 8 núcleos são 8 garçons atendendo milhares de pedidos.',
      'O truque é que, quando um pedido fica esperando o banco ou uma API, a JVM tira ele do garçom e o garçom vai atender outra mesa. Quando a resposta chega, o pedido volta pra qualquer garçom livre.',
      'Pinning é quando a JVM não consegue tirar o pedido do garçom. Ele fica grudado. E se esse pedido parar pra esperar o banco, o garçom para junto.',
      'O culpado clássico é o synchronized. Até o Java 23, o cadeado do synchronized ficava registrado no nome da thread do sistema, ou seja, do garçom. Se a JVM tirasse o pedido no meio do bloco, o cadeado ficaria no nome errado, então ela simplesmente não tirava.',
      'Agora faz a conta. São 8 garçons, e bastam 8 requests esperando o banco dentro de um synchronized pra aplicação inteira parar. Os outros milhares de pedidos ficam na fila com a CPU sobrando, exatamente o cenário do começo do post.',
      'E o pior é que o synchronized nem precisa ser seu. Ele está em driver de banco, pool de conexão, biblioteca antiga. E, assim como o N+1, em teste com pouca carga ele não aparece.',
      'No Java 21, a saída é trocar o synchronized por ReentrantLock nos pontos que fazem I/O e caçar o problema com o evento jdk.VirtualThreadPinned no Java Flight Recorder.',
      'Do Java 24 em diante, a JVM passou a registrar o cadeado no nome da virtual thread, então ela consegue tirar o pedido do garçom mesmo dentro do synchronized. Ainda sobra pinning em casos mais raros, como chamadas de código nativo, mas o grosso foi resolvido.',
      'E o Java 25 é a primeira LTS com essa correção. Se você está no 21 e ligou o spring.threads.virtual.enabled achando que era só isso, vale olhar com carinho.',
      'Virtual thread não é mágica. Ela só funciona se o garçom puder largar a mesa.',
    ],
  },
  {
    slug: 'n-mais-1-no-hibernate',
    titulo: '201 queries pra montar uma lista',
    resumo: 'Seu endpoint passou em todos os testes. Aí sobe pra produção e ele faz 201 queries pra montar uma lista.',
    data: '2026-10-13',
    temas: ['java', 'banco de dados', 'performance'],
    linkedin: li('7515898408797241344'),
    capa: { rotulo: 'hibernate · jpa', linhas: ['201 queries', 'pra montar', 'uma lista.'], destaque: 0, claro: true },
    corpo: [
      'Seu endpoint passou em todos os testes. Aí sobe pra produção e ele faz 201 queries pra montar UMA lista kkkkk',
      'Isso tem nome: N+1. E na minha visão é um dos bugs de performance mais comuns em API Java com Hibernate, justamente porque no seu ambiente ele simplesmente não aparece.',
      'Funciona assim: você busca 200 pedidos. Uma query, beleza. Só que pra montar o DTO você faz um pedido.getCliente().getNome() dentro do loop. Como o relacionamento tá LAZY, o Hibernate vai lá no banco buscar o cliente de cada pedido. Um por um!!',
      '1 query da lista + 200 dos clientes = 201.',
      'É tipo ir no mercado com uma lista de 200 itens e voltar pra casa toda vez que pega um kkkk',
      'E por que ninguém percebe? Porque no teste você tem 3 pedidos no banco. Dá 4 queries, passa batido. Em produção cada ida no banco custa uns milissegundos de rede, e aí a conta explode.',
      'Pra descobrir é simples: liga o log de SQL (spring.jpa.show-sql no Spring, quarkus.hibernate-orm.log.sql no Quarkus) e chama o endpoint uma vez só. Se o terminal encher de SELECT igual, achou o culpado.',
      'E pra resolver tem mais de um jeito, cada um com seu preço:',
      'JOIN FETCH na query, que traz tudo numa ida só. Só fica ligado: se for coleção e você paginar, o Hibernate pagina em memória e te avisa no log. Esse warning não tá ali de enfeite!!',
      '@EntityGraph, que é a mesma ideia sem reescrever a query.',
      'Batch size (hibernate.default_batch_fetch_size), que em vez de 200 idas faz poucas, buscando vários IDs de uma vez com IN. Uma linha de config que resolve muita coisa.',
      'Ou projeção direto em DTO: se a tela só precisa de 3 campos, busca só os 3 campos, ué kkkk',
      'Agora, o que NÃO resolve: trocar pra EAGER. Você só muda o problema de lugar, porque agora toda consulta carrega o cliente junto, precisando ou não. E dependendo de como você busca, o N+1 continua lá do mesmo jeito.',
      'Ou seja... o Hibernate não é lento. Ele faz exatamente o que você pediu. O problema é que você pediu 201 vezes.',
    ],
  },
]

/** Todos os temas, na ordem em que mais aparecem. */
export const temas = (() => {
  const conta = new Map<string, number>()
  posts.forEach((p) => p.temas.forEach((t) => conta.set(t, (conta.get(t) ?? 0) + 1)))
  return [...conta.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)
})()

export const minutosDeLeitura = (p: Post) => {
  const palavras = p.corpo
    .map((b) => (typeof b === 'string' ? b : 'titulo' in b ? b.titulo : 'codigo' in b ? b.codigo : b.lista.join(' ')))
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.ceil(palavras / 200))
}

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
export const dataCurta = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return `${d} ${MESES[m - 1]} ${a}`
}
