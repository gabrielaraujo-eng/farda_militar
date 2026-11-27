// Eventos: f=fase (t treino, r rotina, f folga, c carta, m missão, k carreira) | p=só Vida Difícil | n=não aparece na Vida Difícil
// o = [escolha, resultado, efeitos]  (sa saúde, fa fadiga, mo moral, es estresse, pe pelotão, ds disciplina, fm família, di dinheiro)
const EV=[
{id:"agua",f:"t",c:"agua",t:"Madrugada na água",x:"3h da manhã. O pelotão inteiro está dentro de um açude gelado, água até o peito. Os dentes batem sozinhos. Ao seu lado, o recruta Lima está roxo e tremendo, olhando para o chão.",o:[
["Aguentar calado","Passou. O corpo lembra do frio por dias, mas você aprendeu onde fica o seu limite.",{sa:-8,ds:6,fa:15,mo:3}],
["Pedir para sair","O instrutor anota seu nome. Ninguém diz nada, mas você sente os olhares.",{mo:-10,ds:-8,es:8,pe:-5}],
["Segurar o Lima e avisar o instrutor","Vocês dois pagam caro, mas o Lima não esquece. O instrutor mandou os dois sair.",{sa:-10,pe:12,mo:4,fa:10}]]},
{id:"rancho",f:"t",c:"rancho",t:"A comida virou",x:"O almoço de campanha ficou o dia inteiro no sol. O arroz tem cheiro azedo. Você não come desde ontem e o instrutor avisou: quem não comer, não descansa.",o:[
["Comer assim mesmo","Horas depois, a barriga cobra. Você passa a noite no banheiro.",{sa:-12,fa:8}],
["Ficar sem comer","A fome pesa na marcha da tarde.",{fa:14,mo:-6,sa:-3}],
["Trocar a ração com um colega","Você divide o que não estragou. Em campo, isso vira laço.",{pe:9,fa:4,mo:2}]]},
{id:"marcha",f:"t",c:"marcha",t:"Marcha forçada",x:"Vinte e cinco quilômetros com mochila e fuzil, sob sol forte. Suas botas abriram bolhas. Na frente, um soldado cai de joelhos e não levanta mais.",o:[
["Seguir no ritmo","Você chega. Os pés sangram dentro da bota.",{sa:-6,fa:20,ds:5}],
["Carregar a mochila dele por um trecho","O peso quase te derruba, mas o pelotão viu.",{sa:-8,fa:25,pe:14,mo:3}],
["Sair da fila e pedir enfermaria","Você é atendido, e carimbado como fraco.",{sa:2,mo:-8,pe:-6,ds:-5}]]},
{id:"sono",f:"t",c:"guarda",t:"Guarda sem dormir",x:"Terceira noite seguida de sono picotado. Na guarda, às 4h, seus olhos fecham sozinhos. Dormir em serviço é falta grave.",o:[
["Beliscar o braço e aguentar","Você fica acordado, mas amanhã o cansaço aparece.",{fa:18,es:6,ds:3}],
["Cochilar encostado na parede","O sargento de dia passa. Uma prisão de fim de semana, e o respeito vai embora.",{ds:-12,mo:-8,es:10}],
["Pedir ao colega para te cobrir","Ele aceita. Agora você deve um favor.",{pe:5,fa:8,ds:-3}]]},
{id:"coletiva",f:"t",c:"q",t:"Punição coletiva",x:"Um recruta esqueceu o cadeado do armário. O instrutor manda a tropa fazer flexões até a falha, todos juntos. Os braços tremem, e o culpado chora.",o:[
["Fazer em silêncio","A raiva é com o sistema, não com o colega. Você termina sem forças.",{fa:15,sa:-3,ds:4}],
["Xingar o colega","Alívio rápido. Depois, a vergonha.",{pe:-8,es:-3,mo:-3}],
["Incentivar o colega a continuar","Ele termina e agradece depois.",{pe:10,fa:15,mo:3}]]},
{id:"abuso",f:"t",c:"q",t:"Passou do limite",x:"À noite, um instrutor humilha um recruta já no chão, em frente a todos, e manda que ele repita a ofensa a si mesmo. Não é treino. Todo mundo percebe.",o:[
["Registrar a denúncia depois com a ouvidoria","Demora, e há risco. Mas alguém te ouviu e a conduta foi apurada.",{es:12,ds:3,pe:8,mo:4}],
["Ficar quieto","Você se protege. A cena volta à noite.",{es:10,mo:-8}],
["Confortar o recruta depois","Um gesto simples. Ele diz que nunca vai esquecer.",{pe:12,mo:5,es:4}]]},
{id:"mata",f:"t",c:"mata",t:"Quatro dias de chuva na mata",x:"No acampamento, a barraca alagou, o fogão não acende e os insetos não deixam dormir. O coturno nunca mais seca.",o:[
["Improvisar um abrigo para a equipe","Um poncho e muita lama. Todos dormem melhor.",{pe:10,fa:10,ds:4}],
["Guardar o que sobrou e aguentar","Você sobrevive, sozinho.",{fa:15,mo:-5,sa:-4}],
["Reclamar com o monitor","Ele diz que reclamar não cabe em campanha.",{ds:-3,es:6}]]},
{id:"rot",f:"r",rep:1,c:"q",t:"Faxina de sábado",x:"Sábado, 6h. Pátio, banheiro e alojamento. Quem terminar primeiro pode sair, quem for pego sentado limpa de novo.",o:[
["Trabalhar sério","Termina e ninguém reclama.",{fa:8,ds:4}],
["Enrolar","Você ganha tempo, mas o cabo vê.",{ds:-5,fa:-3}],
["Ajudar o mais lento","O grupo sai junto.",{pe:7,fa:7}]]},
{id:"tiro",f:"r",rep:1,c:"tiro",t:"Estande de tiro",x:"Dia de tiro. Alvos a 200 metros e um instrutor parado atrás de você. Seu dedo transpira.",o:[
["Respirar e atirar com calma","Boa pontuação. Respeito discreto.",{ds:5,mo:4,es:-3}],
["Atirar rápido para acabar","Resultado fraco.",{ds:-3,es:3}],
["Pedir para repetir","O instrutor deixa, mas anota.",{mo:2,ds:2,fa:4}]]},
{id:"emprest",f:"r",rep:1,c:"aloj",t:"Empréstimo",x:"Um colega com a mãe doente pede R$ 80 emprestados. Ele jura que paga no dia do soldo.",o:[
["Emprestar","Ele paga só no mês seguinte, mas agradece de verdade.",{di:-80,pe:10,mo:3}],
["Dizer que não tem","A mentira pesa.",{pe:-4,mo:-2}],
["Emprestar metade","Uma solução honesta.",{di:-40,pe:5}]]},
{id:"febre",f:"r",rep:1,c:"aloj",t:"Febre escondida",x:"Um colega esconde que está com febre alta e dores no corpo para não perder a folga. Você percebe que ele está pior.",o:[
["Levá-lo à enfermaria","Ele fica com raiva, mas era dengue. A decisão foi certa.",{pe:6,ds:3,es:3}],
["Dar um remédio e deixar quieto","Ele piora de noite.",{es:12,mo:-6,pe:-3}],
["Avisar o sargento","O sargento resolve, mas você virou X-9 para alguns.",{pe:-5,ds:5}]]},
{id:"ordem",f:"r",rep:1,c:"q",t:"Ordem estranha",x:"Um sargento pede que você assine um relatório de serviço que não foi feito. 'É só formalidade', ele diz.",o:[
["Assinar","Fica tudo certo, e uma sensação ruim.",{ds:-6,es:6,mo:-4}],
["Recusar educadamente","Ele fecha a cara. Mas você dorme em paz.",{ds:4,es:5,pe:-2}],
["Procurar o oficial responsável","Arriscado, e justo.",{ds:6,es:10,mo:2}]]},
{id:"deserta",f:"r",cond:g=>g.mo<50&&g.es>35,c:"guarda",t:"A porta do portão",x:"Três da manhã. Você pensa em sair sem ninguém ver e não voltar. O portão dos fundos está sem fiscal.",o:[
["Sair e não voltar","Você some. Alguns dias depois, a PE te encontra e você assina o termo de deserção.",{fl:{des:1}}],
["Voltar para o alojamento","Você respira fundo. Amanhã ainda vai doer.",{es:5,mo:2}],
["Falar com o sargento de dia","Foi a primeira vez que alguém perguntou como você estava de verdade.",{es:-12,mo:8,pe:4}]]},
{id:"folga",f:"f",n:1,c:"cidade",t:"Folga de fim de semana",x:"Você ganhou a folga. O ônibus sai às 7h.",o:[
["Ir para casa","Abraços, almoço feito pela família. Voltar dói um pouco.",{di:-60,fm:12,mo:10,fa:-15}],
["Estudar na biblioteca","Seu futuro agradece.",{fa:-10,ds:3,mo:3}],
["Dormir o fim de semana","O corpo pede.",{fa:-30,sa:5}]]},
{id:"folgad",f:"f",p:1,c:"aloj",t:"Folga sem lugar pra ir",x:"Quase todo mundo vai para casa. O alojamento fica quase vazio. Você não tem ninguém esperando.",o:[
["Ficar no alojamento","Silêncio demais, até demais.",{fa:-20,mo:-6,es:3}],
["Andar pela cidade","Praça, padaria, ônibus. Você finge pertencer.",{di:-25,mo:4}],
["Fazer um bico no domingo","Dinheiro curto e braço cansado.",{di:90,fa:12,mo:2}]]},
{id:"natal",f:"f",p:1,cond:g=>{const d=new Date(2027,0,15);d.setDate(d.getDate()+g.w*7);return d.getMonth()==11},c:"rancho",t:"Natal no quartel",x:"24 de dezembro. A tropa que ficou monta uma ceia com o que tem. Ninguém aqui é família, mas é o que tem.",o:[
["Participar","Você ri pela primeira vez em semanas.",{mo:10,pe:10,es:-6}],
["Ficar sozinho","A noite demora.",{mo:-8,es:6}],
["Fazer a guarda de bom grado","O comandante agradece. A solidão também.",{ds:6,mo:-3,pe:3}]]},
{id:"carta",f:"c",n:1,c:"carta",t:"Carta de casa",x:"Chegou carta da sua mãe. Ela está doente e o remédio não cabe no orçamento. No fim, diz que está tudo bem.",o:[
["Mandar dinheiro","O soldo diminui, o coração alivia.",{di:-150,fm:10,mo:6}],
["Pedir dispensa para ir vê-la","Você vai por poucos dias. Só ver o rosto dela vale.",{fm:15,mo:6,ds:-4,fa:-8}],
["Fingir que não leu","Você segue em frente com o peso.",{fm:-8,es:8}]]},
{id:"cartad",f:"c",p:1,c:"carta",t:"Uma carta com o seu nome",x:"O furriel entrega um envelope. É do antigo abrigo onde você cresceu, a cuidadora escreveu poucas linhas. Primeira carta que você recebe na vida.",o:[
["Responder na mesma noite","Escrever é difícil. Você manda.",{mo:10,es:-6,fa:5}],
["Guardar sem responder","Está no seu armário, lacrada.",{mo:2,es:3}],
["Ler para um colega","Pela primeira vez alguém sabe quem você é.",{pe:10,mo:8}]]},
{id:"front",f:"m",c:"fronteira",t:"Pelotão Especial de Fronteira",x:"Você é designado para o Alto Rio Negro, perto de São Gabriel da Cachoeira (AM). Três dias de barco até o posto. Sem sinal, sem mercado, e uma comunidade indígena vizinha precisa de atendimento médico.",o:[
["Escoltar a equipe de saúde","Vê um Brasil que quase ninguém vê.",{fa:15,mo:8,pe:6,es:-4,fl:{fr:1}}],
["Ficar no posto e cumprir a rotina","A quietude pesa.",{fa:5,mo:-4,ds:4}],
["Pedir transferência","Pedido negado. Você fica.",{es:8,ds:-3}]]},
{id:"enchente",f:"m",c:"rio",t:"Enchente no Rio Grande do Sul",x:"A cidade está debaixo d'água. O pelotão foi acionado para resgatar famílias em barcos. Há idosos em telhados, crianças com frio, animais nadando.",o:[
["Entrar no barco e resgatar","Doze horas sem parar. Você vê o rosto de cada pessoa salva.",{fa:25,sa:-5,mo:8,pe:6,es:8}],
["Organizar o abrigo","Cobertores, água, listas de nomes. Trabalho invisível e essencial.",{fa:15,pe:8,mo:6,ds:5}],
["Congelar diante do que vê","Seu colega te puxa pelo braço. Depois, ninguém comenta.",{es:15,mo:-8,pe:3}]]},
{id:"glo",f:"m",c:"cidade",t:"GLO no Rio de Janeiro",x:"O Exército foi chamado para apoiar a segurança pública durante um evento. Você faz patrulha ostensiva, com orientações rígidas sobre regras de engajamento.",o:[
["Seguir o protocolo","Turno longo, sem incidentes. Você volta cansado.",{fa:15,ds:6,es:6}],
["Conversar com moradores","Alguns te recebem bem, outros desviam o olhar.",{mo:3,es:4,pe:3}],
["Questionar uma ordem dúbia","Pode ser corajoso ou imprudente.",{ds:-2,es:10,mo:3}]]},
{id:"acolhida",f:"m",c:"fronteira",t:"Operação Acolhida",x:"Em Pacaraima (RR), famílias venezuelanas chegam cansadas e com fome. O Exército ajuda em triagem, abrigo e logística.",o:[
["Ajudar no acolhimento das famílias","Cansativo, humano, difícil de explicar depois.",{fa:18,mo:9,pe:5,es:5}],
["Trabalhar na logística de ração","O trabalho de bastidor segura a operação.",{fa:12,ds:6}],
["Pedir revezamento","Você se prejudica, mas se cuida.",{es:-6,ds:-3,fa:-6}]]},
{id:"curso",f:"k",c:"aloj",t:"Curso de formação",x:"Você tem uma vaga em curso de cabo ou sargento. As provas são duras e as noites são curtas.",o:[
["Estudar todas as noites","Você passa bem, e acaba exausto.",{ds:10,fa:20,mo:4,sa:-3}],
["Estudar o básico","Passa raspando.",{ds:3,fa:8}],
["Deixar para a próxima turma","Você segue, mas o tempo passa.",{ds:-4,mo:-3}]]},
{id:"transf",f:"k",c:"marcha",t:"Transferência",x:"Chegou o aviso: você foi transferido para uma unidade em outro estado. Quinze dias para se mudar, com cidade nova e pessoas novas.",o:[
["Aceitar e ir","Recomeço, outra cidade, outro clima.",{mo:-3,es:6,ds:3,pe:-6}],
["Pedir permuta","Dá certo, a um custo.",{di:-200,es:4}],
["Aproveitar para recomeçar","Novo lugar, novo você.",{mo:5,pe:3,fa:10}]]},
// ---- Expansão ----
{id:"apelido",f:"t",c:"aloj",t:"O apelido",x:"No terceiro dia, o pelotão já te batizou com um apelido que você não escolheu. Todo mundo ri e espera sua reação.",o:[
["Rir junto","Pegou. Agora você é de casa.",{pe:7,mo:3}],
["Reclamar sério","O apelido pega mais ainda.",{pe:-4,es:4}],
["Dar um apelido de volta","A risada é geral, e a briga vira piada.",{pe:6,ds:-2,mo:4}]]},
{id:"noite1",f:"t",c:"aloj",t:"A primeira noite",x:"Luz apagada, cobertor áspero e ronco de trinta homens. A saudade chega quando o corpo finalmente para.",o:[
["Chorar baixinho","Alivia. O colega do beliche finge que não ouviu.",{es:-6,mo:2}],
["Puxar conversa com o do beliche","Falam até o cabo mandar calar. Boa ideia.",{pe:8,mo:5,fa:4}],
["Escrever no caderno","Linhas curtas, sinceras. Você dorme.",{es:-5,mo:3}]]},
{id:"fogueira",f:"t",c:"mata",t:"Fogueira",x:"Na última noite de acampamento, o sargento acende uma fogueira. Ele conta que também chorou no primeiro mês. O pelotão fica em silêncio.",o:[
["Ouvir calado","Pela primeira vez ele parece uma pessoa.",{mo:7,es:-5}],
["Pedir uma música ao grupo","Alguém canta mal, todos riem, o cabo também.",{pe:9,mo:5}],
["Dormir mais cedo","O corpo agradece, a tropa nem nota.",{fa:-10,pe:-2}]]},
{id:"pista",f:"t",c:"marcha",t:"Pista de obstáculos",x:"A corda fica a quatro metros do chão. Suas mãos suam e você nunca gostou de altura. O instrutor não diz nada, só espera.",o:[
["Subir devagar","Você chega ao topo tremendo, com um sorriso bobo.",{ds:5,sa:-3,mo:5,fa:8}],
["Pedir ajuda ao colega da frente","Ele te ensina onde apoiar o pé.",{pe:7,ds:2,fa:5}],
["Desistir da corda","O instrutor anota, sem gritar. Pior.",{ds:-6,mo:-6,es:5}]]},
{id:"armario",f:"t",c:"aloj",t:"Inspeção surpresa",x:"O oficial de dia avisa: inspeção de armário em dez minutos. A sua meia ainda está molhada e tem biscoito escondido numa gaveta.",o:[
["Arrumar tudo correndo","Passou raspando.",{ds:4,fa:6}],
["Esconder o biscoito no bolso","Ele não revista o bolso.",{ds:-2,es:4}],
["Assumir e pedir desculpa","O oficial sorri de leve e deixa passar.",{ds:3,mo:3}]]},
{id:"soldo",f:"r",c:"cidade",t:"Dia do soldo",x:"Caiu o pagamento. Dinheiro curto, desejos de sobra. O colega chama para o cinema e o salgado.",o:[
["Guardar tudo","Disciplina de formiga.",{di:100,ds:3,mo:-2,fl:{poup:1}}],
["Sair com a turma","Bom dia. A carteira reclama depois.",{di:-90,pe:8,mo:7}],
["Ajudar quem está sem nada","Você divide o lanche e o ônibus.",{di:-50,pe:10,mo:3}]]},
{id:"pelada",f:"r",c:"q",t:"Pelada de sábado",x:"Companhia contra companhia, no campinho de terra. O sargento vai de goleiro e ninguém sabe se pode driblar.",o:[
["Jogar para ganhar","Você faz um gol. O sargento perdeu feio.",{mo:7,fa:6,pe:3}],
["Jogar para se divertir","O jogo acaba em risadas.",{mo:6,pe:6,es:-4}],
["Ser árbitro","Ninguém gosta, mas todo mundo precisa.",{ds:3,pe:-2}]]},
{id:"fila",f:"r",c:"rancho",t:"Fila do rancho",x:"A fila está enorme e acabou o suco. Um soldado novo, mais fraco, é empurrado para o final.",o:[
["Chamar ele para a sua frente","Pequeno gesto. Ele nunca esquece.",{pe:8,mo:3}],
["Ficar na sua","Fome é fome.",{}],
["Pedir ordem ao cabo","A fila anda, e o cabo agradece.",{ds:4,pe:3}]]},
{id:"desfile",f:"r",c:"parada",t:"Ensaio de desfile",x:"Duas semanas ensaiando para o desfile de 7 de Setembro, de botina, sob sol forte. Um colega passa mal na formatura.",o:[
["Segurar ele e chamar socorro","A tropa quebra a formação, e foi certo.",{pe:9,ds:2,fa:8,es:4}],
["Manter a posição","Ordem é ordem, mas o peso fica.",{ds:5,es:8,mo:-4}],
["Pedir um intervalo coletivo","O cabo concede. Água para todos.",{pe:6,mo:3,fa:-5}]]},
{id:"novato",f:"r",c:"aloj",cond:g=>g.w>=12&&g.ds>=45,t:"O novato",x:"Chegou uma turma nova. Um recruta de 18 anos não sabe nem montar a cama. Ele te olha como quem lembra de você no começo.",o:[
["Ensinar ele com paciência","Você vira referência. Isso muda a forma como te olham.",{pe:9,ds:3,mo:4,fa:6,fl:{mentor:1}}],
["Mostrar o básico e voltar ao seu","Funciona, e é só isso.",{pe:2}],
["Deixar que ele se vire","Ele se vira, com algum dano.",{pe:-4,mo:-3}]]},
{id:"apoio",f:"r",c:"guarda",cond:g=>g.es>=45,t:"Alguém perguntou",x:"O sargento percebe seu olhar vazio. Diz que o quartel tem psicólogo e capelão, e que ninguém vai te julgar. Você sabe que está no limite.",o:[
["Marcar uma conversa","Você fala por quarenta minutos. Alguém ouviu de verdade. Pedir ajuda não é fraqueza.",{es:-18,mo:8,fl:{ajuda:1}}],
["Dizer que está tudo bem","Ele aceita, com a sobrancelha levantada. Ainda tem tempo de voltar atrás.",{es:4,mo:-3}],
["Procurar um colega para desabafar","Uma conversa informal ajuda, ainda que pouco.",{es:-8,pe:6,mo:3}]]},
{id:"violao",f:"r",c:"aloj",t:"Violão no alojamento",x:"Um soldado do Nordeste traz o violão escondido. Depois do toque de silêncio, a tropa canta baixinho, quase sussurrando.",o:[
["Cantar junto","Duas músicas e a saudade dá uma trégua.",{mo:8,pe:6,fa:3}],
["Ouvir de olhos fechados","A voz dele te leva para outro lugar.",{mo:6,es:-6}],
["Avisar que o sargento vem","Todos guardam rápido. Você salvou a noite.",{pe:6,ds:-2}]]},
{id:"edital",f:"r",c:"aloj",cond:g=>g.w>=18,t:"O edital no mural",x:"No mural do quartel, um edital de concurso público e uma bolsa de curso técnico. Para tentar, precisaria estudar nas noites livres.",o:[
["Estudar toda semana","O cansaço aperta, e o caderno cresce.",{fa:10,ds:4,mo:4,fl:{est:1}}],
["Guardar o papel no armário","Quem sabe depois.",{}],
["Combinar grupo de estudo","Três colegas topam. Estudar junto pesa menos.",{pe:7,fa:6,fl:{est:1}}]]},
{id:"costas",f:"r",c:"aloj",t:"A dor nas costas",x:"A mochila machucou sua coluna. Uma dispensa médica de três dias é possível, mas o pelotão vai fazer a marcha sem você.",o:[
["Pedir a dispensa","Descansa, sente um pouco de culpa.",{sa:8,fa:-15,pe:-3}],
["Esconder e seguir","O corpo cobra mais tarde.",{sa:-8,fa:10,ds:3}],
["Pedir para carregar menos peso","O sargento concorda.",{sa:3,ds:2}]]},
{id:"visita",f:"f",n:1,c:"cidade",t:"A saudade em casa",x:"Na folga, sua mãe fez seu prato favorito e os vizinhos vieram te ver de farda. Voltar ao quartel domingo à noite vai ser mais difícil do que parece.",o:[
["Aproveitar cada minuto","Sorrisos, abraços e fotos.",{fm:10,mo:10,fa:-12,di:-40}],
["Ajudar em casa","Conserta o telhado e o portão.",{fm:8,fa:5,mo:4}],
["Sair com os amigos antigos","Você sente que o mundo mudou sem você.",{mo:5,fm:-3,di:-50}]]},
{id:"bico",f:"f",rep:1,c:"cidade",t:"Bico no domingo",x:"Um conhecido precisa de ajuda para entregar mercadorias. Paga bem, mas o domingo vai embora.",o:[
["Fazer o bico","Dinheiro no bolso e dores nas pernas.",{di:120,fa:10,mo:2,fl:{bico:1}}],
["Descansar o domingo","Sábado e domingo para você.",{fa:-20,sa:3}],
["Ajudar sem cobrar","Não dá para pagar conta com gratidão.",{pe:3,mo:5,fa:5}]]},
{id:"praca",f:"f",p:1,c:"cidade",t:"A mesa da padaria",x:"Dona Cida, que vende pão perto do quartel, vê você sozinho na calçada e te chama para almoçar. Ninguém te chamava para uma mesa havia anos.",o:[
["Aceitar","Arroz, feijão e uma conversa mansa. Ela diz que a porta está aberta.",{mo:10,es:-8,fm:3,di:-10}],
["Agradecer e recusar","Educação e distância, como você aprendeu.",{mo:-3,es:2}],
["Ajudar na padaria em troca","Você lava pratos e come melhor que no rancho.",{mo:6,di:30,fa:6}]]},
{id:"cursinho",f:"f",c:"cidade",t:"Cursinho popular",x:"Num sábado, você descobre um cursinho gratuito perto do terminal. As aulas são à tarde, quando está de folga.",o:[
["Se matricular","Primeiras aulas difíceis, mas você sente vontade.",{fa:8,mo:5,ds:3,fl:{est:1}}],
["Ir só como ouvinte","Não se compromete, mas aprende.",{mo:3,fa:3}],
["Ignorar","Sábado é sábado.",{fa:-10}]]},
{id:"irmao",f:"c",n:1,c:"carta",t:"Carta do irmão",x:"Seu irmão mais novo escreve que quer entrar no Exército também, como você. Pergunta se é bom.",o:[
["Responder com a verdade","Conta o frio, o cansaço e o que vale a pena. Ele agradece.",{fm:8,mo:3,es:-3}],
["Dizer que é maravilhoso","Fica o remorso da meia-verdade.",{fm:3,es:4}],
["Aconselhar a estudar primeiro","Você sabe do que fala.",{fm:6,mo:2,fl:{est:1}}]]},
{id:"pai",f:"c",n:1,c:"carta",t:"Cartão do pai",x:"O pai nunca foi de falar. Chega um cartão com três linhas desajeitadas dizendo que tem orgulho de você.",o:[
["Guardar no capacete","Você lê nas noites ruins.",{mo:10,fm:6,es:-5}],
["Ligar do orelhão","Ele só diz 'tá bom, filho'. Dá certo.",{fm:12,mo:8,di:-5}],
["Mostrar para o pelotão","Vira piada, vira calor.",{pe:7,mo:4}]]},
{id:"convite",f:"c",p:1,c:"carta",t:"Convite de colega",x:"Um colega de pelotão escreve: 'minha mãe quer você no almoço do domingo, não aceito não'. Seria a primeira vez numa casa de família em anos.",o:[
["Ir ao almoço","Você ri, come demais e dorme no sofá. Ninguém exige explicações.",{mo:12,pe:10,es:-8,di:-15}],
["Inventar uma desculpa","Medo de incomodar.",{mo:-4,pe:-3}],
["Levar um bolo","Gesto pequeno, grande impressão.",{mo:10,pe:12,di:-30}]]},
{id:"cobranca",f:"c",n:1,c:"carta",cond:g=>(g.fl.dv||0)>0,t:"Cobrança",x:"Uma carta de cobrança chega ao quartel. Os juros cresceram e você não consegue dormir.",o:[
["Pagar uma parte","Alívio parcial.",{di:-200,es:-6,mo:2}],
["Negociar um acordo","Meia hora no telefone. O desconto sai.",{di:-100,es:-3,ds:3}],
["Ignorar","A dívida cresce.",{es:8,mo:-5}]]},
{id:"carropipa",f:"m",c:"marcha",t:"Operação Carro-Pipa",x:"No sertão de Pernambuco, a seca secou os poços. O caminhão-pipa percorre estradas de terra entregando água a comunidades isoladas.",o:[
["Ajudar a distribuir","Mãos estendidas, olhos agradecidos, sol forte.",{fa:18,mo:8,pe:5,sa:-3}],
["Escoltar o comboio","Poeira e silêncio. Cumpre o papel.",{fa:12,ds:5}],
["Ouvir os moradores","Uma senhora conta como a seca mudou tudo.",{mo:6,es:4,fa:6}]]},
{id:"ribeirinha",f:"m",c:"rio",t:"Saúde na comunidade ribeirinha",x:"No Pará, o barco do Exército leva médicos até comunidades sem posto de saúde. A fila ao pé do rio dobra a esquina.",o:[
["Ajudar a organizar a fila","Cansativo e bonito de ver.",{fa:15,mo:7,pe:5}],
["Conversar com as crianças","Elas querem saber de tudo, até das botas.",{mo:9,es:-6,fa:6}],
["Cuidar da segurança","Trabalho discreto e necessário.",{ds:5,fa:10}]]},
{id:"fogo",f:"m",c:"mata",t:"Incêndio no Pantanal",x:"O fogo avança pelo pantanal. O Exército apoia as brigadas. A fumaça arde na garganta e a mata, antes viva, vira cinza.",o:[
["Fazer aceiro com a equipe","Uma faixa cavada na terra segura a linha de fogo.",{fa:22,sa:-6,pe:8,mo:5}],
["Apoiar com água e comida","Bastidores que seguram quem está na frente.",{fa:12,pe:6,ds:4}],
["Ficar fora do perímetro","Segurança primeiro. Ainda assim, o peso na consciência.",{es:6,mo:-4}]]},
{id:"patrulhafront",f:"m",c:"fronteira",t:"Patrulha de fronteira",x:"Em Tabatinga (AM), você patrulha o rio com o Pelotão de Fronteira. A selva é imensa. Um ribeirinho te ensina a ler o rio, e você sente que o lugar importa.",o:[
["Aprender com o ribeirinho","Você ganha um conhecimento que livro nenhum dá.",{mo:8,ds:4,fa:10,fl:{fr:1}}],
["Cumprir a escala sem mais","Silêncio, calor e tédio.",{fa:8,mo:-3}],
["Escrever para casa todo dia","Cartas que nunca chegam a tempo.",{mo:4,fm:4,es:-4}]]},
{id:"espcex",f:"k",c:"aloj",t:"Edital da EsPCEx",x:"O edital da Escola Preparatória de Cadetes saiu. Seria o caminho para oficial, mas exige estudo e preparo físico. O sargento diz que vê você capaz.",o:[
["Estudar para valer","Noites de matemática e corrida.",{fa:18,ds:6,mo:4,fl:{espcex:1,est:1}}],
["Tentar sem muita pressão","Você se inscreve e vê o que acontece.",{fa:8,fl:{espcex:1}}],
["Deixar passar","Esse trem pode passar de novo.",{ds:-2}]]},
{id:"formatura",f:"k",c:"parada",t:"Formatura de curso",x:"Você concluiu o curso. No pátio, a banda toca e o comandante entrega o certificado. Na plateia, alguém acena para você.",o:[
["Sorrir e receber","Um dia raro de orgulho sem culpa.",{mo:12,ds:5,es:-6}],
["Agradecer ao pelotão","O mérito é coletivo, e eles sentem.",{pe:10,mo:6}],
["Ligar para casa","A voz do outro lado chora.",{fm:8,mo:8}]]},
{id:"instrutor",f:"k",c:"tiro",cond:g=>g.ds>=50,t:"Instrutor de recrutas",x:"Você é escalado para ajudar na instrução dos novos soldados. Entre eles, um rapaz que lembra o seu começo.",o:[
["Ensinar com firmeza e respeito","Você vira o tipo de superior que gostaria de ter tido.",{pe:10,ds:5,fa:10,mo:5,fl:{mentor:1}}],
["Ser duro como foram com você","Resultado rápido. Algumas cicatrizes.",{ds:2,pe:-6,es:8}],
["Passar o mínimo","Cumpre o dever, nada mais.",{fa:3}]]},
{id:"despedida",f:"k",c:"aloj",t:"Despedida de um amigo",x:"Seu melhor amigo do pelotão deu baixa. A cama dele no alojamento está vazia e a bota dele continua ali, esquecida.",o:[
["Levar a bota até a rodoviária","Um abraço apertado e um 'a gente se fala'.",{pe:8,mo:4,fa:6}],
["Combinar de manter contato","Você anota o telefone.",{mo:5,es:-4}],
["Fingir que não é nada","Dói do mesmo jeito.",{mo:-6,es:6}]]},
{id:"exame",f:"k",c:"aloj",t:"Exame de rotina",x:"O médico encontra uma pressão alta e um desgaste no joelho. Nada grave ainda, mas pede cuidado.",o:[
["Seguir o tratamento","Menos esforço, mais sono.",{sa:8,fa:-10,ds:3}],
["Ignorar","O corpo vai cobrar.",{sa:-6,es:4}],
["Mudar a rotina de treino","Corre menos, nada mais.",{sa:4,fa:-5}]]},
{id:"voltar",f:"k",c:"carta",n:1,t:"Pedido de casa",x:"A família escreve: o pai está cansado, a roça precisa de braços. Dizem que entendem se você não puder, mas dá para ouvir o pedido.",o:[
["Prometer visitar mais","Você vai sempre que dá.",{fm:8,fa:8,di:-80}],
["Falar em dar baixa","A ideia fica no ar.",{fm:10,mo:-3,es:6}],
["Explicar que seu lugar é aqui","Eles aceitam, com um nó na garganta.",{fm:-6,ds:3}]]}
];

// Cenas: uma composição própria por situação. [fundo, "peça,x,y,escala,cor,rotação;..."]
const SC={
agua:["n","m,330,35;p,90,100;p,150,100;p,210,100;p,270,100;p,320,100,1,#c9a54a;w,112"],
rancho:["s","tb,200,130,2.6;p,80;p,320;sk,200,100;br,150,118"],
marcha:["c","mt,200,130;sn,340,35;p,60;p,110;p,160;p,210;p,260,130,1,#c9a54a"],
sono:["n","m,320,35;gtw,200;ln,200,90;p,200,130,1.2"],
coletiva:["i","p,60,130,1,,90;p,120,130,1,,90;p,180,130,1,,90;p,240;p,310,130,1.2,#c9a54a"],
abuso:["i","ln,90,70;p,90,130,1.3;p,300,130,1,#c9a54a,80"],
mata:["g","t,40;t,100;t,330;tn,200;p,265;rn"],
rot:["d","bu,120;bu,290;bx,150;p,90;p,250"],
tiro:["d","mt,200,130;tg,330,130,1.2;p,100,130,1.2"],
emprest:["i","bd,90;p,180;p,230,130,1,#c9a54a;en,330,120"],
febre:["i","bd,100;bd,300;p,200,130,1,#c9a54a,80;cr,300,95"],
ordem:["i","bk,300;en,300,100;p,130,130,1.2;p,220,130,1.2,#c9a54a"],
deserta:["n","m,60,40;gtw,300;ln,300,90;p,120,130,1.1"],
folga:["d","h,60;bs,250;p,140,130,1,#c9a54a;sn,340,30"],
folgad:["a","bu,120;bu,290;ln,330,80;p,200,130,1,#c9a54a"],
natal:["i","tb,200,130,2.4;ln,200,70;ln,120,80;ln,280,80;p,100;p,150;p,250;p,300"],
carta:["i","bk,200,130,2;en,200,100,1.4;ln,200,60"],
cartad:["i","bd,300;en,200,105,1.6;p,120,130,1.3,#c9a54a"],
front:["g","t,40;t,110;t,350;w,120;bt,200,126,1.5;p,200,92,.8"],
enchente:["r","bu,100,100;bu,300,100;rn;w,110;bt,200,120,1.5;p,200,88,.8"],
acolhida:["d","sn,340,35;tn,90;tn,150;tn,210;p,270,130,1,#c9a54a;p,320;bx,120,130,.9"],
glo:["a","bu,120;bu,290;tr,230;p,90;p,150;p,300"],
curso:["i","bk,100;bk,300;ln,200,70;p,200"],
transf:["d","mt,200,130;bs,230;bx,120;p,330"],
apelido:["i","bd,90;ln,220,70;p,170;p,220;p,270,130,1,#c9a54a"],
noite1:["n","m,330,30;bd,100;bd,300;p,200,130,1,#c9a54a,80"],
fogueira:["n","m,330,35;t,40;t,350;f,200,130,1.5;p,130;p,270;p,310"],
pista:["d","sn,340,35;rp,150,130,1.4;p,150,70,.9;bx,260"],
armario:["i","bd,90;bx,250;p,150,130,1.2;p,320,130,1.2,#c9a54a"],
soldo:["d","bu,120;bu,290;en,260,120;p,120,130,1,#c9a54a"],
pelada:["d","sn,340,35;gp,60;gp,340,130,-1;p,130;p,200;p,240,130,1,#c9a54a;bl,200"],
fila:["s","tb,300,130,1.6;p,70;p,120;p,170;p,220,130,1,#c9a54a"],
desfile:["d","sn,350,30;fl,320;p,60;p,110;p,160;p,210;p,260"],
novato:["i","bd,100;bd,300;p,190,130,1.2;p,240,130,.8,#c9a54a"],
apoio:["i","ln,260,70;cr,330,130;p,130,130,1.2;p,200,130,1,#c9a54a"],
violao:["n","bd,70;bd,330;ln,200,70;gt,205,130;p,180;p,235"],
edital:["i","ln,200,70;bk,200,130,1.6;en,330,100;p,110"],
costas:["i","bd,300;cr,100,130,1.3;p,200,130,1.2,#c9a54a"],
visita:["a","h,300,130,1.5;ht,300,60;p,130,130,1.1,#c9a54a"],
bico:["d","tr,230;bx,120;bx,150;p,310"],
praca:["a","h,80;tb,280,130,1.8;br,260,115;p,200,130,1.1,#c9a54a;p,320"],
cursinho:["d","sn,340,30;bu,120;bk,250,130,1.6;p,200,130,1,#c9a54a"],
irmao:["i","bk,100;en,200,110,1.6;ht,200,60;p,310,130,1,#c9a54a"],
pai:["a","h,90,130,1.4;en,250,110,1.8;ht,250,60;p,330"],
convite:["a","h,300,130,1.5;br,60,118;p,170;p,220,130,1,#c9a54a"],
cobranca:["i","bk,200,130,1.8;en,200,95,1.6;p,110,130,1.1,#c9a54a"],
carropipa:["c","sn,340,35;mt,100,130;tr,200,130,1.4;p,300,130,1,#c9a54a;p,340"],
ribeirinha:["g","t,40;t,360;p,100;p,300;w,120;bt,190,126,1.8;cr,190,85"],
fogo:["f","t,50;t,120;t,300;t,350;f,90,130,1.5;f,320,130,1.8;sk,200,70;sk,260,90;p,200,130,1.1,#c9a54a"],
patrulhafront:["a","t,40;t,360;w,120;bt,200,126,1.6;p,180,90,.8;p,230,90,.8"],
espcex:["i","ln,200,60;fl,330;bk,200,130,1.8;p,110,130,1.1,#c9a54a"],
formatura:["a","fl,330;p,60;p,110;p,160;p,210,130,1,#c9a54a;p,260"],
instrutor:["d","tg,340,130;p,130,130,1.3,#c9a54a;p,230;p,270;p,310"],
despedida:["a","bs,260,130,1.2;bx,200;p,110,130,1,#c9a54a;p,160"],
exame:["i","bd,300;cr,100,130,1.4;p,160,130,1.2;p,200,130,1.2,#c9a54a"],
voltar:["a","h,300,130,1.5;en,120,110,1.6;p,200,130,1.1,#c9a54a"]
};
