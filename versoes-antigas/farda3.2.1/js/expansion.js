/* FARDA 3.2.1 — camada de expansão compatível com os saves da versão 2.x */
(() => {
  const OLD = { menu: window.menu, painel: window.painel, tut: window.tut, norm: window.norm, esc: window.esc, fimSem: window.fimSem, sem: window.sem };
  const EXP_VERSION = 31;
  const SHOP = [
    {id:'kit_higiene',name:'Kit de higiene',price:35,kind:'consumivel',desc:'Sabonete, creme dental e itens básicos.',effect:{sa:2,mo:1}},
    {id:'caderno',name:'Caderno de campanha',price:28,kind:'permanente',desc:'Ajuda a organizar estudos e anotações.',effect:{ds:2}},
    {id:'lanche',name:'Lanche reforçado',price:18,kind:'consumivel',desc:'Uma pausa decente antes da próxima atividade.',effect:{fa:-8,mo:3}},
    {id:'bota',name:'Palmilha confortável',price:65,kind:'permanente',desc:'Reduz o desgaste de uma semana puxada.',effect:{sa:3,fa:-4}},
    {id:'carta',name:'Papel e selo',price:12,kind:'consumivel',desc:'Escreva para alguém que está esperando notícias.',effect:{fm:4,mo:2}},
    {id:'curso',name:'Material de curso',price:90,kind:'permanente',desc:'Apostila para uma oportunidade de formação.',effect:{ds:4}},
    {id:'lembranca',name:'Lembrança para a família',price:55,kind:'narrativo',desc:'Um presente pequeno que chega em boa hora.',effect:{fm:8,mo:4}}
  ];
  const MISSION = {id:'operacao_apoio',title:'Operação Linha de Apoio',place:'Vale do Ribeira (SP)',desc:'Uma equipe precisa organizar doações e atendimento em uma comunidade isolada depois de fortes chuvas.',steps:[
    {title:'Briefing',text:'O mapa mostra três comunidades e o caminhão tem espaço limitado. A prioridade é chegar primeiro onde há pessoas idosas.',opts:[['Organizar por urgência',{ds:3,pe:4,mission:1}],['Carregar sem conferir',{fa:5,mission:0}],['Pedir uma lista atualizada',{es:-2,ds:2,mission:1}]]},
    {title:'Logística',text:'A ponte principal foi interditada. Você precisa escolher uma rota segura e manter o grupo informado.',opts:[['Usar a rota mais longa',{fa:6,pe:3,mission:1}],['Atravessar por uma área proibida',{es:8,mission:-1}],['Dividir a equipe e comunicar a coordenação',{ds:4,pe:5,mission:2}]]},
    {title:'Atendimento',text:'No ponto de apoio, faltam cobertores. A noite vai cair em poucas horas.',opts:[['Distribuir por prioridade',{mo:5,pe:4,mission:1}],['Guardar para evitar falta depois',{ds:2,mo:-3,mission:0}],['Pedir reforço pelo rádio',{es:-3,pe:3,mission:1}]]},
    {title:'Relatório',text:'A operação terminou. O resultado precisa registrar tanto o que funcionou quanto os limites encontrados.',opts:[['Relatório honesto',{ds:4,mo:4,mission:1}],['Omitir os problemas',{ds:-3,mission:0}],['Reconhecer a equipe',{pe:6,mo:3,mission:1}]]}
  ]};
  const EXTRA = [
    ['inspecao','A inspeção do almoxarifado','O inventário não fecha. Há material suficiente, mas as fichas estão em ordem diferente.',[['Conferir item por item',{ds:5,fa:5}],['Assinar e deixar para depois',{ds:-5,es:6}],['Chamar o responsável e dividir a conferência',{pe:4,ds:3}]]],
    ['radio','Mensagem truncada','No rádio, uma palavra se perde no meio da chuva. Duas equipes podem seguir para o mesmo lugar.',[['Repetir a mensagem e confirmar',{ds:4,es:-2}],['Escolher a interpretação mais rápida',{fa:5,es:5}],['Pedir que o operador transcreva',{pe:3,ds:2}]]],
    ['escala','A escala de última hora','Um colega faltou por doença e a escala da madrugada ficou descoberta.',[['Aceitar a troca',{fa:12,pe:3,ds:3}],['Organizar um rodízio justo',{ds:4,pe:5,es:-2}],['Ignorar até alguém decidir',{pe:-5,es:6}]]],
    ['chuva','Treino interrompido','A chuva apertou durante o treinamento. A área ficou escorregadia e o instrutor precisa adaptar o plano.',[['Sugerir uma alternativa segura',{ds:4,pe:4,sa:2}],['Continuar como estava',{sa:-4,fa:8}],['Ajudar a proteger o equipamento',{pe:5,fa:4}]]],
    ['colega','Pedido de conversa','A Soldado Nara pede dez minutos no fim do dia. Ela está pensando em abandonar o curso.',[['Ouvir sem dar sermão',{rel:{nara:8},pe:4,mo:3,chain:'nara'}],['Dizer que é só ter disciplina',{rel:{nara:-4},ds:2}],['Encaminhar para o instrutor',{rel:{nara:3},ds:3,chain:'nara'}]]],
    ['familia','Notícia de casa','Uma conta inesperada chega à família justamente antes do pagamento.',[['Ajudar com parte do soldo',{di:-120,fm:8,mo:3}],['Explicar que não consegue agora',{fm:-3,es:4}],['Procurar uma solução com a assistência social',{fm:4,ds:2,es:-2}]]],
    ['confianca','Erro no relatório','Você percebe que colocou uma data errada num documento que ainda não foi protocolado.',[['Corrigir imediatamente',{ds:4,es:2}],['Apagar e refazer sozinho',{fa:6,ds:1}],['Fingir que não viu',{ds:-7,es:7}]]],
    ['lideranca','Duas equipes, um objetivo','A tarefa é simples no papel, mas os grupos não concordam sobre a ordem das ações.',[['Distribuir responsabilidades',{pe:6,ds:4}],['Escolher sozinho e impor o plano',{ds:3,pe:-4,es:4}],['Deixar que decidam sem você',{pe:-3,fa:-2}]]],
    ['folga','Uma folga possível','A autorização chegou tarde. Ainda dá tempo de ir à cidade, mas você está exausto.',[['Ir ao parque e descansar',{fa:-12,mo:6,di:-18}],['Visitar a família',{fm:8,mo:8,di:-60}],['Ficar e organizar a semana',{fa:-8,ds:3}]]],
    ['curso','Vaga no curso técnico','Uma instituição oferece uma vaga, mas as aulas coincidiriam com parte da folga.',[['Aceitar e montar uma rotina',{ds:4,fa:7,fl:{est:1}}],['Perguntar se há turma noturna',{mo:2,fl:{est:1}}],['Recusar por enquanto',{}]]],
    ['equipamento','Equipamento compartilhado','O rádio reserva está com a bateria quase vazia antes de uma atividade importante.',[['Avisar e solicitar troca',{ds:4,pe:2}],['Usar até acabar',{es:6,ds:-2}],['Revezar e anotar o consumo',{pe:5,ds:3}]]],
    ['reconhecimento','Uma palavra no corredor','O comandante cita seu trabalho na frente da companhia, sem fazer cerimônia.',[['Agradecer e seguir',{mo:5,ds:3}],['Dedicar ao pelotão',{pe:7,mo:3}],['Dizer que não foi nada',{mo:2}]]]
  ].map(([id,t,x,o])=>({id:'x_'+id,f:'r',c:'q',t,x,o}));
  const extraById = Object.fromEntries(EXTRA.map(e=>[e.id,e]));
  extraById.x_nara_follow={id:'x_nara_follow',f:'r',c:'aloj',t:'A escolha da Nara',x:'Duas semanas depois, Nara aparece no fim da instrução. Ela procurou ajuda e quer saber se ainda pode contar com você.',o:[
    ['Acompanhar o primeiro passo',{pe:6,mo:4,rel:{nara:8}}],
    ['Dizer que a decisão é dela',{rel:{nara:2},ds:1}],
    ['Evitar se envolver',{pe:-3,rel:{nara:-5}}]
  ]};
  const make31=(id,t,x,o,meta={})=>Object.assign({id:'v31_'+id,f:'r',c:'q',t,x,o},meta);
  const THREE_ONE_STATE=[
    make31("estado_ac","A estrada do rio","A equipe precisa levar caixas até uma comunidade do interior. A estrada termina antes do rio e a comunicação é instável.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['AC']}),
    make31("estado_al","Depois da chuva","Uma chuva forte alagou a rua de acesso ao ponto de apoio. Moradores esperam orientação e água potável.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['AL']}),
    make31("estado_ap","Sem sinal no posto","O rádio falha durante a troca de turno. A equipe precisa combinar uma rotina de mensagens e um ponto de encontro.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['AP']}),
    make31("estado_am","O barco atrasado","A embarcação com suprimentos não chegou. A comunidade ribeirinha tem pouco estoque para os próximos dias.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['AM']}),
    make31("estado_ba","Água para o sertão","Um caminhão-pipa chega com menos água do que o previsto. A distribuição precisa ser organizada sem tumulto.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['BA']}),
    make31("estado_ce","Calor no deslocamento","O trajeto pelo interior ficou mais longo e o calor aumentou. O grupo precisa rever o consumo de água.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['CE']}),
    make31("estado_df","Cerimônia em Brasília","Uma cerimônia exige pontualidade, postura e organização. Um detalhe de protocolo pode comprometer toda a equipe.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['DF']}),
    make31("estado_es","Carga no porto","Uma entrega foi redirecionada para uma área portuária. A documentação e a ordem das caixas não conferem.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['ES']}),
    make31("estado_go","Chuva na área rural","O terreno de treinamento virou barro antes da atividade. O instrutor pede uma solução que preserve o objetivo e a segurança.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['GO']}),
    make31("estado_ma","A comunidade distante","O deslocamento até o ponto de apoio leva mais tempo que o previsto. A equipe chega quando a luz começa a cair.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['MA']}),
    make31("estado_mt","Estrada de terra","O veículo atola no meio de uma estrada extensa. O grupo precisa decidir entre esperar ajuda ou reorganizar a carga.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['MT']}),
    make31("estado_ms","Linha de fronteira","Uma equipe vizinha solicita apoio para conferir uma informação. O jogador precisa comunicar sem criar alarme desnecessário.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['MS']}),
    make31("estado_mg","Rota da serra","Uma curva interditada obriga a mudar o trajeto. O mapa tem duas alternativas, uma mais rápida e outra mais segura.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['MG']}),
    make31("estado_pa","Fila no porto","Uma fila de famílias se formou antes da chegada do barco de atendimento. A organização precisa ser clara e humana.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['PA']}),
    make31("estado_pb","A ponte baixa","A chuva elevou o nível do riacho e a ponte está quase fechada. A missão não pode prosseguir sem nova avaliação.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['PB']}),
    make31("estado_pr","Manhã gelada","O frio chegou antes da previsão. Parte do equipamento está úmida e a atividade externa começa em uma hora.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['PR']}),
    make31("estado_pe","Rota do caminhão-pipa","Um pneu furou no caminho para uma comunidade. A equipe precisa preservar água, tempo e segurança.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['PE']}),
    make31("estado_pi","Posto sem energia","O ponto de apoio está sem energia desde a noite anterior. A lista de atendimentos precisa ser reorganizada.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['PI']}),
    make31("estado_rj","Atividade urbana","O trânsito parou o deslocamento e muitas pessoas perguntam o que está acontecendo. A equipe precisa manter calma e comunicação.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['RJ']}),
    make31("estado_rn","Vento na costa","O vento mudou durante uma atividade próxima à costa. O plano original já não é seguro para todos.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['RN']}),
    make31("estado_rs","Abrigo lotado","O abrigo recebeu mais famílias do que o previsto. Faltam colchões, mas ainda há uma equipe disposta a ajudar.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['RS']}),
    make31("estado_ro","Problema no veículo","O veículo apresenta uma falha depois de horas de estrada. O grupo precisa decidir como manter o contato e a carga.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['RO']}),
    make31("estado_rr","Triagem no acolhimento","Novas famílias chegaram ao ponto de apoio ao mesmo tempo. A prioridade é organizar informações sem perder ninguém.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['RR']}),
    make31("estado_sc","Chuva e frio","A chuva mudou o horário da atividade e a temperatura caiu. O material precisa ser protegido antes de qualquer deslocamento.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['SC']}),
    make31("estado_sp","Trânsito parado","Uma avenida bloqueada muda o horário de uma missão. O jogador precisa reorganizar equipes e avisar o destino.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['SP']}),
    make31("estado_se","A maré subiu","O acesso à comunidade costeira ficou limitado pela maré. A equipe tem poucas horas para concluir a entrega.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['SE']}),
    make31("estado_to","Água no caminho","O calor e a distância consumiram mais água que o planejado. O grupo precisa reduzir o ritmo e reorganizar a rota.",[["Planejar com a equipe", {"ds": 4, "pe": 4, "fa": 5}], ["Seguir o plano original", {"fa": 8, "es": 4}], ["Reorganizar e comunicar", {"ds": 3, "mo": 3, "pe": 5}]],{states:['TO']}),
  ];
  const THREE_ONE_ROUTINE=[
    make31("chamada","A chamada incompleta","Na chamada da manhã, um nome não aparece na lista. O pelotão espera enquanto a seção confere o documento.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("beliche","O beliche solto","Um beliche balança durante a noite. Resolver agora evita que alguém se machuque, mas significa perder parte do descanso.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("fardamento","A camisa trocada","Duas peças de uniforme foram trocadas na lavanderia. A inspeção começa em pouco tempo.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("rancho2","A fila que parou","O sistema de distribuição travou e a fila do rancho parou. Alguns colegas começam a discutir.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("almox","A chave do armário","A chave do armário de material não aparece. O responsável precisa decidir como registrar a ocorrência.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("luz","Luz apagada","Uma queda de energia deixa o alojamento escuro no momento da organização noturna.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("torneira","A torneira aberta","Uma torneira ficou aberta depois da faxina. A água está acumulando perto do equipamento.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("capacete","O capacete riscado","Um capacete voltou com um risco profundo. Ninguém sabe quando aconteceu.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("formacao","Formação sob pressão","A companhia precisa formar em poucos minutos para receber uma autoridade.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("cabo_novo","Cabo novo","Um cabo recém-chegado tenta mudar a rotina sem conhecer os combinados do pelotão.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("instrucao","Instrução repetida","A mesma instrução foi passada de duas formas diferentes. Os recrutas não sabem qual orientação seguir.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("plantao","Plantão silencioso","Durante o plantão, nada acontece por horas. O cansaço começa a alterar sua atenção.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("revezamento","Revezamento justo","Dois colegas querem trocar o mesmo horário de descanso. O pelotão pede que você ajude a resolver.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("oficina","Ferramenta faltando","A oficina precisa de uma ferramenta que desapareceu do quadro de controle.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("veiculo","Veículo abastecido","O veículo está pronto, mas o registro do abastecimento não foi assinado.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("mapa","Mapa desatualizado","O mapa da atividade tem uma estrada que foi fechada recentemente.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("apito","O apito sumiu","O apito usado na formação não está no armário habitual e a reunião começa em minutos.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("telefone","Telefone da seção","A seção recebe várias ligações ao mesmo tempo e uma informação importante pode se perder.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("chuveiro","Chuveiro quebrado","Só metade dos chuveiros funciona depois do treinamento. A fila cresce rapidamente.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("refeitorio","Mesa do refeitório","Uma mesa está quebrada e alguém pode cair. O jantar está prestes a começar.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("documento","Documento sem assinatura","Um formulário importante voltou sem assinatura. O prazo termina no fim do dia.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("escala2","A escala duplicada","Seu nome aparece em dois horários no mesmo dia. A falha pode prejudicar outra pessoa.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("visita_unidade","Visita à unidade","Uma turma de estudantes visita o quartel e faz perguntas sobre a rotina.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("sinal","Sinal de rádio","O rádio funciona apenas em um canto do pátio. A equipe precisa decidir como registrar a descoberta.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("carga","A carga pesada","Uma caixa veio mais pesada do que o rótulo indica. A forma de carregá-la importa.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("estacionamento","Vaga ocupada","Um veículo está parado no local reservado para a ambulância da unidade.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("ordem_dia","Ordem do dia","A ordem do dia mudou depois que parte do pelotão já tinha iniciado a tarefa.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("limpeza","Limpeza da chuva","A água da chuva trouxe barro para o corredor recém-limpo.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("uniforme","Botão solto","Um botão se solta pouco antes da formatura. O jogador tem pouco tempo e poucos recursos.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("reforco","Reforço inesperado","Uma equipe de outra companhia pede ajuda para terminar uma tarefa simples.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("silencio","Silêncio no alojamento","Um colega recebe uma notícia ruim e o alojamento fica mais quieto que de costume.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("inventario","Inventário mensal","O inventário mensal mostra uma diferença pequena, mas real.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("agenda","Agenda alterada","Três atividades foram marcadas no mesmo horário por setores diferentes.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("instrutor2","O instrutor cansado","O instrutor chega exausto e pede que o grupo ajude a manter a instrução organizada.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("cafe","Café atrasado","A entrega do café atrasou e a primeira atividade começa em poucos minutos.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
    make31("sala","Sala reorganizada","A sala de instrução mudou de lugar sem aviso e metade da turma foi para o prédio errado.",[["Resolver e registrar", {"ds": 4, "fa": 4}], ["Pedir ajuda ao pelotão", {"pe": 5, "es": -2}], ["Deixar para depois", {"ds": -4, "es": 5}]]),
  ];
  const THREE_ONE_PERSONAL=[
    make31("irmandade","Mensagem para casa","Uma mensagem curta da família chega quando você está no meio de uma semana difícil.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("conta","A conta inesperada","A família pede ajuda com uma conta que não estava no orçamento.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("aniversario","Aniversário distante","Uma data importante da família cai durante uma escala apertada.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("visita_familia","Visita possível","Uma folga inesperada permite visitar a família, mas o transporte consome boa parte do soldo.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("saudade","Saudade acumulada","Você percebe que está evitando responder mensagens para não demonstrar cansaço.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("presente","Um presente simples","Uma pessoa da família manda um objeto pequeno que lembra sua casa.",[["Responder com atenção", {"fm": 6, "mo": 3, "es": -2}], ["Ajudar com parte do dinheiro", {"di": -80, "fm": 8, "mo": 2}], ["Dizer que não consegue agora", {"fm": -4, "es": 5}]],{notModes:['dif']}),
    make31("abrigo","A rede que não existe","No modo Vida Difícil, uma folga chega e você percebe que não há casa ou família para onde voltar.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
    make31("solidão","Alojamento vazio","No modo Vida Difícil, todos saem para visitar parentes e você precisa escolher como atravessar o fim de semana.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
    make31("assistencia","A assistente social","No modo Vida Difícil, a assistente social oferece ajuda para organizar documentos e uma oportunidade de estudo.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
    make31("primeira_casa","Um quarto possível","No modo Vida Difícil, surge a chance de alugar um quarto simples fora do quartel.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
    make31("colega_familia","Convite para jantar","No modo Vida Difícil, um colega convida você para jantar com a família dele.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
    make31("pertencimento","Lugar à mesa","No modo Vida Difícil, alguém pergunta o que você gostaria de comemorar e você não sabe responder.",[["Procurar uma solução própria", {"mo": 4, "ds": 3, "es": -2}], ["Aceitar ajuda sem vergonha", {"pe": 5, "mo": 5, "fl": {"ajuda": 1}}], ["Se fechar e ignorar", {"mo": -5, "es": 6}]],{modes:['dif']}),
  ];
  const THREE_ONE_CHAIN=[
    make31("retorno_lideranca","A consequência da escala","A decisão sobre o revezamento volta quando a unidade precisa montar uma escala difícil.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
    make31("retorno_documento","O documento reaparece","O formulário que você corrigiu é usado numa auditoria semanas depois.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
    make31("retorno_nara","A Nara voltou","Nara reaparece com uma nova responsabilidade e lembra de como você reagiu antes.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
    make31("retorno_familia","Outra carta","Uma nova notícia da família chega depois da decisão financeira anterior.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
    make31("retorno_abrigo","A vaga no curso","A oportunidade apresentada pela assistência social tem uma data limite.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
    make31("retorno_missao","Relatório revisitado","O relatório da operação é revisado e o jogador pode explicar suas decisões.",[["Revisar o que aconteceu", {"ds": 4, "mo": 3}], ["Ouvir a equipe", {"pe": 6, "es": -2}], ["Evitar o assunto", {"es": 5, "mo": -2}]]),
  ];
  const THREE_ONE=[...THREE_ONE_STATE,...THREE_ONE_ROUTINE,...THREE_ONE_PERSONAL,...THREE_ONE_CHAIN];
  EXTRA.push(...THREE_ONE); THREE_ONE.forEach(e=>extraById[e.id]=e);
  Object.assign(extraById.v31_retorno_lideranca,{modes:['carr']});
  Object.assign(extraById.v31_retorno_documento,{modes:['real']});
  Object.assign(extraById.v31_retorno_nara,{modes:['obrig']});
  Object.assign(extraById.v31_retorno_familia,{notModes:['dif']});
  Object.assign(extraById.v31_retorno_abrigo,{modes:['dif']});
  Object.assign(extraById.v31_retorno_missao,{modes:['carr','real']});
  window.FARDA_CONTENT={base:EV.length,previous:99,new31:THREE_ONE.length,total:EV.length+EXTRA.length+1};
  const $x = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function migrate(){
    if(!G)return;
    OLD.norm();
    G.schema=EXP_VERSION; G.ag=G.ag||[]; G.h=G.h||[]; G.mp=G.mp||[]; G.rel=G.rel||{};
    G.inventory=Array.isArray(G.inventory)?G.inventory:[]; G.ledger=Array.isArray(G.ledger)?G.ledger:[];
    G.chain=G.chain||{}; G.missions=G.missions||{}; G.stats=G.stats||{activities:0,minigames:0,missions:0,spent:0,earned:0};
    G.weekPlan=Array.isArray(G.weekPlan)?G.weekPlan:[]; G.activityIndex=Number.isFinite(G.activityIndex)?G.activityIndex:0;
    G.unlocked=G.unlocked||{}; G.nara=G.nara||0;
  }
  window.norm=()=>migrate();
  function persist(){migrate(); if(typeof save==='function')save()}
  function addEffect(fx){
    let d=''; fx=fx||{};
    for(const k in fx){ if(['mission','chain'].includes(k))continue;
      if(k==='rel'){for(const r in fx.rel){G.rel[r]=clamp((G.rel[r]||40)+fx.rel[r]);d+=`<span class="d ${fx.rel[r]>0?'g':'b'}">${RN[r]||r} ${fx.rel[r]>0?'+':''}${fx.rel[r]}</span>`}continue}
      if(k==='fl'){for(const f in fx.fl)G.fl[f]=(G.fl[f]||0)+fx.fl[f];continue}
      if(k==='ag'){const [id,n]=fx.ag.split(':');G.ag.push({id,w:G.w+ +n});continue}
      if(NM[k]){const v=fx[k];G[k]=k==='di'?G[k]+v:clamp(G[k]+v);d+=`<span class="d ${(INV.includes(k)?v<0:v>0)?'g':'b'}">${NM[k]} ${v>0?'+':''}${v}</span>`}
    }
    return d;
  }
  function choiceResult(o){
    return typeof o[1]==='string'
      ? o[1]
      : 'A decisão foi tomada. O que você fez começa a aparecer na rotina do quartel.';
  }
  function renderMenu(){G=null;R(`<h1>FARDA <small class="version">3.2.1</small></h1><p class="sub">Simulador de vida militar no Brasil</p><p>Agora cada semana tem rotina, decisões, atividades e consequências que continuam depois que a tela muda.</p><div class="col"><button onclick="cont()">Continuar</button><button onclick="modos()">Novo jogo</button><button onclick="tut(1)">Como jogar</button><button onclick="conq()">Conquistas</button><button onclick="cfg()">Salvar e importar</button><button onclick="cred()">Créditos</button></div><p class="sub" style="margin-top:34px;font-size:.85rem">Ficção interativa. Não glorifica a guerra.</p>`)}
  window.menu=renderMenu;
  function buildPlan(){
    const eligible=e=>(!e.states||e.states.includes(G.uf))&&(!e.modes||e.modes.includes(G.m))&&(!e.notModes||!e.notModes.includes(G.m))&&(!e.cond||e.cond(G));
    const choices=EXTRA.filter(e=>!G.vis.includes(e.id)&&eligible(e));
    const stateChoices=choices.filter(e=>e.states);
    const pending=G.ag.find(a=>a.w<=G.w&&(extraById[a.id]||EV.find(v=>v.id===a.id)));
    const e=pending?(extraById[pending.id]||EV.find(v=>v.id===pending.id)):((G.w%3===0&&stateChoices.length?stateChoices:choices)[(G.w*7+G.pe)%Math.max(1,choices.length)]||EXTRA[G.w%EXTRA.length]);
    if(pending)G.ag.splice(G.ag.indexOf(pending),1);
    const plan=[{type:'event',id:e.id,title:e.t,done:false},{type:'challenge',title:G.w%2?'Desafio de memória':'Desafio de logística',done:false}];
    // O calendário tem sete dias, mas apenas alguns momentos merecem interação.
    // A variação evita a sensação de checklist: há semanas leves, normais e intensas.
    if(G.w%5!==1)plan.push({type:G.w%4===0?'mission':'shop',title:G.w%4===0?'Operação Linha de Apoio':'Cantina e cidade',done:false});
    if(G.w%7===3&&!pending)plan.push({type:'event',id:EXTRA[(G.w+3)%EXTRA.length].id,title:EXTRA[(G.w+3)%EXTRA.length].t,done:false});
    return plan;
  }
  function dashboard(){
    migrate(); persist();
    const plan=G.weekPlan||[];
    const bar=k=>`<div class="bar ${INV.includes(k)?'r':''}"><span>${NM[k]}</span><i><s style="width:${G[k]}%"></s></i><b>${G[k]}</b></div>`;
    const mainLabel=plan.length?'Continuar':'Avançar semana '+(G.w+1);
    R(`<div class="top"><span>${rank()} ${esc(G.nome)}</span><span>${data()}</span><span>Quartel em ${UF[G.uf]}</span></div>${flav()}${['sa','fa','mo','es','pe','ds'].map(bar).join('')}${G.m==='dif'?'<div class="bar"><span>Família</span><b>ninguém</b></div>':bar('fm')}<p>Dinheiro: <b>R$ ${G.di}</b></p><div class="col"><button onclick="expNext()">${mainLabel}</button><button class="sm" onclick="pelotao()">Pelotão</button><button class="sm" onclick="mapa()">Mapa e missões</button><button class="sm" onclick="expShop()">Lojas</button><button class="sm" onclick="expInventory()">Inventário</button><button class="sm" onclick="diario()">Diário</button><button class="sm" onclick="menu()">Salvar e sair</button></div>`);
  }
  window.painel=dashboard;
  window.dashboard=dashboard;
  function expNext(){
    migrate();
    if(!G.weekPlan.length){G.weekPlan=buildPlan();G.activityIndex=0;log('Agenda semanal aberta: atividades relevantes distribuídas pela semana.');persist();}
    const a=G.weekPlan[G.activityIndex]; if(!a){closeWeek();return;} if(a.done){G.activityIndex++;return expNext();}
    if(a.type==='event')return showExtra(extraById[a.id]);
    if(a.type==='challenge')return challenge(a.title);
    if(a.type==='mission')return missionStart();
    return expShop(true);
  }
  window.expNext=expNext;
  function finishActivity(){const a=G.weekPlan[G.activityIndex];if(a)a.done=true;G.stats.activities++;G.activityIndex++;checkAchievements();persist();if(G.activityIndex>=G.weekPlan.length)return closeWeek();expNext();}
  window.expFinish=finishActivity;
  function closeWeek(){
    G.weekPlan=[];G.activityIndex=0;const old=window.fimSem;window.fimSem=OLD.fimSem;OLD.fimSem();window.fimSem=finishActivity;
  }
  function showExtra(e){CUR=e;if(!G.vis.includes(e.id))G.vis.push(e.id);R(`<div class="scene">${svg(e.c,e.id)}</div><h2>${esc(e.t)}</h2><p>${esc(e.x)}</p><div class="col">${e.o.map((o,i)=>`<button onclick="expChoice(${i})">${esc(o[0])}</button>`).join('')}</div>`)}
  window.expChoice=function(i){
    const o=CUR.o[i];
    const fx=o[2]&&typeof o[2]==='object'?o[2]:(o[1]&&typeof o[1]==='object'?o[1]:{});
    const d=addEffect(fx);
    if(fx.chain){G.chain[fx.chain]=(G.chain[fx.chain]||0)+1;G.ag.push({id:fx.chain==='nara'?'x_nara_follow':fx.chain,w:G.w+2});}
    log(`${CUR.t}: ${o[0]}`);
    R(`<h2>${esc(CUR.t)}</h2><p class="mut">Você escolheu: ${esc(o[0])}</p><div class="res"><p>${esc(choiceResult(o))}</p>${d}</div><button onclick="expFinish()">Próxima atividade</button>`);
    persist();
  };
  function challenge(title){
    const memory=G.w%2===1; const seq=Array.from({length:memory?4:0},(_,i)=>(G.w*3+i*7)%9+1);
    if(memory)return R(`<h2>${title}</h2><p>Memorize a sequência por alguns segundos e depois reproduza usando os botões. A dificuldade cresce com a experiência.</p><div class="memory-seq" id="memorySeq">${seq.join(' · ')}</div><button onclick="memoryStart('${seq.join(',')}')">Esconder sequência</button>`);
    const items=['rádio reserva','água','cobertores','lista de nomes','lanterna'];return R(`<h2>${title}</h2><p>O veículo tem espaço para três itens. Escolha os três mais importantes para uma atividade de apoio.</p><div id="logi" class="choices">${items.map((x,i)=>`<button class="pick" data-i="${i}" onclick="this.classList.toggle('selected')">${x}</button>`).join('')}</div><button onclick="logistics(['rádio reserva','água','cobertores'])">Confirmar organização</button>`);
  }
  window.memoryStart=seq=>{const a=seq.split(',').map(Number);$x('#memorySeq').innerHTML='? ? ? ?';R(`<h2>Memorização</h2><p>Escolha a sequência correta.</p><div class="number-grid">${[1,2,3,4,5,6,7,8,9].map(n=>`<button onclick="memoryPick(${n},[${a}])">${n}</button>`).join('')}</div><p id="memoryAnswer" class="mut">Sua resposta: </p>`);G._memory=[]};
  window.memoryPick=(n,ans)=>{G._memory.push(n);$x('#memoryAnswer').textContent='Sua resposta: '+G._memory.join(' · ');if(G._memory.length===ans.length){const ok=G._memory.every((v,i)=>v===ans[i]);G.stats.minigames++;const gain=ok?{ds:5,mo:5,es:-3}:{ds:-1,es:4,fa:4};const d=addEffect(gain);log(`Desafio de memória: ${ok?'sequência correta':'sequência incompleta'}`);R(`<h2>Resultado da memorização</h2><p>${ok?'Você reproduziu tudo corretamente.':'A sequência se perdeu no meio, mas o erro vira treino.'}</p><div class="res">${d}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()}};
  window.logistics=correct=>{const sel=[...document.querySelectorAll('.pick.selected')].map(x=>x.textContent.trim());const ok=sel.length===3&&sel.every(x=>correct.includes(x));G.stats.minigames++;const d=addEffect(ok?{ds:5,pe:5,mo:3}:{ds:-1,fa:5,es:3});log(`Desafio de logística: ${ok?'carga priorizada':'carga mal priorizada'}`);R(`<h2>Resultado da logística</h2><p>Itens escolhidos: ${sel.join(', ')||'nenhum'}.</p><div class="res"><b>${ok?'Desempenho bom':'Desempenho em recuperação'}</b><br>${d}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()};
  function missionStart(){G.missions[MISSION.id]=G.missions[MISSION.id]||{step:0,score:0};const m=G.missions[MISSION.id];if(m.step>=MISSION.steps.length)return missionEnd();const s=MISSION.steps[m.step];R(`<h2>Missão: ${MISSION.title}</h2><p class="eyebrow">${s.title} · etapa ${m.step+1}/${MISSION.steps.length}</p><p>${s.text}</p><div class="col">${s.opts.map((o,i)=>`<button onclick="missionChoice(${i})">${o[0]}</button>`).join('')}</div>`)}
  window.missionChoice=i=>{const m=G.missions[MISSION.id],s=MISSION.steps[m.step],o=s.opts[i];m.score+=o[1].mission||0;const fx={...o[1]};delete fx.mission;const d=addEffect(fx);m.step++;log(`Missão ${MISSION.title}, etapa ${s.title}: ${o[0]}`);R(`<h2>${s.title}</h2><div class="res"><p>${o[0]}</p>${d}</div><button onclick="${m.step>=MISSION.steps.length?'missionEnd()':'missionStart()'}">${m.step>=MISSION.steps.length?'Ver relatório':'Continuar missão'}</button>`);persist()};
  function missionEnd(){const m=G.missions[MISSION.id];G.stats.missions++;if(m.score>=3){G.di+=180;G.mp.push('operacao_apoio');G.ledger.push({w:G.w,type:'missão',value:180,text:MISSION.title});log('Missão concluída com bom desempenho: '+MISSION.title)}else log('Missão concluída com pontos de melhoria: '+MISSION.title);R(`<h2>Relatório da missão</h2><p>${MISSION.title} terminou com <b>${m.score}</b> pontos de decisão.</p><div class="res">${m.score>=3?'A equipe reconheceu sua organização e adaptação.':'O objetivo foi cumprido, mas o relatório recomenda treinamento adicional.'}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()}
  window.missionStart=missionStart;window.missionEnd=missionEnd;
  window.expShop=function(asActivity=false){const back=asActivity?'expFinish()':'dashboard()';R(`<h2>${asActivity?'Atividade: compras e planejamento':'Lojas'}</h2><p>Saldo disponível: <b>R$ ${G.di}</b></p><div class="shop-grid">${SHOP.map(i=>`<div class="card shop-item"><b>${i.name}</b><span>${i.desc}</span><strong>R$ ${i.price}</strong><button onclick="buyItem('${i.id}',${asActivity})" ${G.di<i.price?'disabled':''}>Comprar</button></div>`).join('')}</div><button onclick="${back}">${asActivity?'Encerrar atividade':'Voltar'}</button>`)};
  window.buyItem=(id,activity)=>{const i=SHOP.find(x=>x.id===id);if(!i||G.di<i.price)return;G.di-=i.price;const item={id:i.id,name:i.name,kind:i.kind,effect:i.effect};G.inventory.push(item);G.stats.spent+=i.price;G.ledger.push({w:G.w,type:'compra',value:-i.price,text:i.name});let effectText='O item foi guardado no inventário.';if(i.kind!=='consumivel'){const d=addEffect(i.effect);G.fl['item_'+i.id]=1;effectText='Efeito aplicado agora: '+d}log('Comprou '+i.name+' por R$ '+i.price);R(`<h2>Compra registrada</h2><div class="res"><b>${i.name}</b><br>${i.desc}<br>${effectText}<br>Saldo restante: R$ ${G.di}</div><button onclick="${activity?'expFinish()':'expShop(true)'}">${activity?'Concluir atividade':'Voltar às lojas'}</button>`);persist()};
  window.useItem=(index)=>{migrate();const item=G.inventory[index];if(!item||item.kind!=='consumivel')return;const d=addEffect(item.effect||{});G.inventory.splice(index,1);G.ledger.push({w:G.w,type:'uso',value:0,text:item.name});log('Usou '+item.name);R(`<h2>Item utilizado</h2><div class="res"><b>${esc(item.name)}</b><br>O efeito foi aplicado: ${d}</div><button onclick="expInventory()">Voltar ao inventário</button>`);persist()};
  window.expInventory=()=>{migrate();R(`<h2>Inventário</h2>${G.inventory.length?G.inventory.map((i,n)=>`<div class="card"><b>${esc(i.name)}</b><br><span class="mut">${i.kind}</span>${i.kind==='consumivel'?`<br><button class="sm" onclick="useItem(${n})">Usar item</button>`:'<br><span class="mut">Efeito permanente já aplicado.</span>'}</div>`).join(''):'<p class="mut">Seu inventário está vazio. Alguns itens podem desbloquear situações ou melhorar sua rotina.</p>'}<button onclick="dashboard()">Voltar</button>`) };
  // ---------- Conquistas 3.1 ----------
  const ACH31={
    prim:{title:'Primeiro passo',desc:'Você entrou no quartel e atravessou a primeira semana.',cat:'Trajetória',progress:g=>[Math.min(g.w,1),1]},
    treino:{title:'Recruta formado',desc:'A instrução básica ficou para trás.',cat:'Trajetória',progress:g=>[Math.min(g.w,6),6]},
    meio:{title:'Ainda de pé',desc:'Você chegou à metade do primeiro ano sem abandonar a trajetória.',cat:'Trajetória',progress:g=>[Math.min(g.w,26),26]},
    ano:{title:'Um ano de farda',desc:'Completou 52 semanas e já conhece o peso e o ritmo da rotina.',cat:'Trajetória',progress:g=>[Math.min(g.w,52),52]},
    vet:{title:'Veterano',desc:'Dez anos de serviço. O tempo virou parte da sua história.',cat:'Trajetória',progress:g=>[Math.min(g.w,520),520]},
    rotina10:{title:'A rotina tem memória',desc:'Conclua dez atividades relevantes sem tratar nenhuma como automática.',cat:'Atividades',progress:g=>[Math.min(g.stats?.activities||0,10),10]},
    agenda10:{title:'Semanas vividas',desc:'Atravesse dez agendas semanais com escolhas e consequências.',cat:'Atividades',progress:g=>[Math.min(g.w,10),10]},
    agenda50:{title:'Compromisso longo',desc:'Complete cinquenta semanas de trajetória.',cat:'Trajetória',progress:g=>[Math.min(g.w,50),50]},
    minigame1:{title:'Aprender fazendo',desc:'Conclua seu primeiro desafio interativo.',cat:'Desempenho',progress:g=>[Math.min(g.stats?.minigames||0,1),1]},
    minigame10:{title:'Mente em ordem',desc:'Conclua dez desafios de memória ou logística.',cat:'Desempenho',progress:g=>[Math.min(g.stats?.minigames||0,10),10]},
    missao1:{title:'Linha de apoio',desc:'Conclua sua primeira missão em etapas.',cat:'Missões',progress:g=>[Math.min(g.stats?.missions||0,1),1]},
    missao3:{title:'Depois do briefing',desc:'Conclua três missões com relatório final.',cat:'Missões',progress:g=>[Math.min(g.stats?.missions||0,3),3]},
    estados5:{title:'Brasil adentro',desc:'Viva acontecimentos específicos em cinco estados diferentes.',cat:'Exploração',progress:g=>[Math.min(new Set((g.vis||[]).filter(x=>x.startsWith('v31_estado_')).map(x=>x.replace('v31_estado_',''))).size,5),5]},
    estados27:{title:'Mapa inteiro',desc:'Viva os acontecimentos específicos de todos os estados e do Distrito Federal.',cat:'Exploração',progress:g=>[Math.min(new Set((g.vis||[]).filter(x=>x.startsWith('v31_estado_')).map(x=>x.replace('v31_estado_',''))).size,27),27]},
    rotina20:{title:'Quartel por dentro',desc:'Passe por vinte situações de rotina militar.',cat:'Atividades',progress:g=>[Math.min((g.vis||[]).filter(x=>['v31_chamada','v31_beliche','v31_fardamento','v31_rancho2','v31_almox','v31_luz','v31_torneira','v31_capacete','v31_formacao','v31_cabo_novo','v31_instrucao','v31_plantao','v31_revezamento','v31_oficina','v31_veiculo','v31_mapa','v31_apito','v31_telefone','v31_chuveiro','v31_refeitorio','v31_documento','v31_escala2','v31_visita_unidade','v31_sinal','v31_carga','v31_estacionamento','v31_ordem_dia','v31_limpeza','v31_uniforme','v31_reforco','v31_silencio','v31_inventario','v31_agenda','v31_instrutor2','v31_cafe','v31_sala'].includes(x)).length,20)],},
    economia:{title:'Dinheiro com destino',desc:'Faça cinco compras úteis e registre como cada uma ajudou sua trajetória.',cat:'Economia',progress:g=>[Math.min((g.ledger||[]).filter(x=>x.type==='compra').length,5),5]},
    poupanca:{title:'Reserva de emergência',desc:'Termine uma semana com pelo menos R$ 1.500 guardados.',cat:'Economia',progress:g=>[Math.min(g.di||0,1500),1500]},
    inventario:{title:'Preparado para a próxima',desc:'Mantenha três itens úteis no inventário ao mesmo tempo.',cat:'Economia',progress:g=>[Math.min(g.inventory?.length||0,3),3]},
    uniao31:{title:'Ninguém atravessa sozinho',desc:'Chegue a 80 de pelotão e mantenha pelo menos três relações acima de 60.',cat:'Relações',progress:g=>[Math.min(Object.values(g.rel||{}).filter(v=>v>=60).length,3),3]},
    nara31:{title:'Escuta que fica',desc:'Construa a continuidade da história da Nara.',cat:'Relações',progress:g=>[Math.min(g.chain?.nara||0,1),1]},
    apoio31:{title:'Rede construída',desc:'No Vida Difícil, aceite ajuda e transforme apoio em vínculo.',cat:'Vida Difícil',progress:g=>[g.m==='dif'&&g.fl?.ajuda?1:0,1]},
    dificil31:{title:'Uma casa possível',desc:'No Vida Difícil, complete dez semanas sem depender de acontecimentos de família.',cat:'Vida Difícil',progress:g=>[g.m==='dif'?Math.min(g.w,10):0,10]},
    carreira31:{title:'Responsabilidade crescente',desc:'No modo Carreira, alcance duas semanas de serviço e mantenha disciplina acima de 60.',cat:'Modos',progress:g=>[g.m==='carr'?Math.min(g.w,2):0,2]},
    realidade31:{title:'Escolhas que ficam',desc:'No modo Realidade, atravesse dez semanas com a situação financeira ainda ativa.',cat:'Modos',progress:g=>[g.m==='real'?Math.min(g.w,10):0,10]},
    obrigatorio31:{title:'Tempo contado',desc:'No Serviço Obrigatório, complete dez semanas sem encerrar a história.',cat:'Modos',progress:g=>[g.m==='obrig'?Math.min(g.w,10):0,10]},
    equilibrio:{title:'Ritmo sustentável',desc:'Termine uma semana com saúde, moral e estresse em faixa segura.',cat:'Desempenho',progress:g=>[g.sa>=60&&g.mo>=50&&g.es<=40?1:0,1]},
    recuperacao:{title:'Voltar ao eixo',desc:'Depois de uma semana difícil, reduza a fadiga abaixo de 30.',cat:'Desempenho',progress:g=>[g.fa<30?1:0,1]},
    diario31:{title:'Memória da trajetória',desc:'Registre vinte acontecimentos no diário.',cat:'História',progress:g=>[Math.min(g.log?.length||0,20),20]},
    resiliencia:{title:'Um erro não é o fim',desc:'Cometa um resultado fraco em uma atividade e continue por mais uma semana.',cat:'Desempenho',progress:g=>[g.w>=2?1:0,1]},
    legado31:{title:'O que fica',desc:'Alcance um final especial depois de construir relações, habilidades ou oportunidades.',cat:'Finais',progress:g=>[g.fim?1:0,1]}
  };
  Object.entries(CQ).forEach(([k,v])=>{if(!ACH31[k])ACH31[k]={title:v[0],desc:v[1],cat:'Legado'};});
  const LEGACY_REVIEW={
    uniao:['Pelotão unido','Construa uma relação coletiva forte e faça o pelotão funcionar como equipe.'],
    apoio:['Pedir ajuda é força','Procure apoio quando a pressão ultrapassar o que você consegue carregar sozinho.'],
    novo:['Outro caminho','Alcance um desfecho especial moldado pelas escolhas da sua trajetória.'],
    ajuda:['Companheiro de verdade','Escolha proteger ou apoiar alguém quando seria mais fácil seguir sozinho.'],
    poupa:['Reserva construída','Acumule uma reserva financeira significativa sem abandonar as necessidades do presente.'],
    lima:['O Lima lembra','Construa uma relação de confiança com o Soldado Lima.'],
    brasil:['Brasil adentro','Cumpra quatro missões em diferentes partes do país.'],
    rodou:['Rodou o Brasil','Cumpra oito missões e transforme o mapa em parte da sua história.'],
    estudo:['Caderno aberto','Invista repetidamente em estudo e oportunidades fora da rotina imediata.'],
    bico:['Trabalho extra','Faça bicos suficientes para transformar esforço em uma possibilidade de futuro.'],
    limite:['No limite, ainda aqui','Passe por uma fase de saúde baixa e encontre uma forma de continuar.'],
    relat:['Primeiro balanço','Leia seu primeiro relatório mensal e observe como suas decisões estão se acumulando.'],
    familia:['Família de farda','Construa vínculos fortes com várias pessoas do pelotão.']
  };
  Object.entries(LEGACY_REVIEW).forEach(([k,v])=>{if(ACH31[k]){ACH31[k].title=v[0];ACH31[k].desc=v[1]}});
  Object.keys(ACH31).forEach(k=>{const a=ACH31[k];CQ[k]=[a.title,a.desc]});
  const legacyConqs=window.conqs;
  const legacyUnlock=window.unlock;
  window.unlock=function(k){const a=ACH31[k];if(a)CQ[k]=[a.title,a.desc];const c=cqs();if(c.includes(k))return;c.push(k);localStorage.setItem('farda_cq',JSON.stringify(c));const t=$x('#toast');if(t){t.textContent='Conquista: '+(a?a.title:(CQ[k]||[k])[0]);t.style.display='block';setTimeout(()=>t.style.display='none',2800)}};
  function checkAchievements(){if(!G)return;try{legacyConqs()}catch(e){};for(const [k,a] of Object.entries(ACH31)){try{if(a.check?a.check(G):false)unlock(k)}catch(e){}};
    if(G.w>=10)unlock('agenda10');if(G.w>=50)unlock('agenda50');if((G.stats?.activities||0)>=10)unlock('rotina10');if((G.stats?.minigames||0)>=1)unlock('minigame1');if((G.stats?.minigames||0)>=10)unlock('minigame10');if((G.stats?.missions||0)>=1)unlock('missao1');if((G.stats?.missions||0)>=3)unlock('missao3');
    if(new Set((G.vis||[]).filter(x=>x.startsWith('v31_estado_'))).size>=5)unlock('estados5');if(new Set((G.vis||[]).filter(x=>x.startsWith('v31_estado_'))).size>=27)unlock('estados27');if((G.vis||[]).filter(x=>/^v31_(chamada|beliche|fardamento|rancho2|almox|luz|torneira|capacete|formacao|cabo_novo|instrucao|plantao|revezamento|oficina|veiculo|mapa|apito|telefone|chuveiro|refeitorio|documento|escala2|visita_unidade|sinal|carga|estacionamento|ordem_dia|limpeza|uniforme|reforco|silencio|inventario|agenda|instrutor2|cafe|sala)$/.test(x)).length>=20)unlock('rotina20');if((G.ledger||[]).filter(x=>x.type==='compra').length>=5)unlock('economia');if(G.di>=1500)unlock('poupanca');if((G.inventory?.length||0)>=3)unlock('inventario');if(G.pe>=80&&Object.values(G.rel||{}).filter(v=>v>=60).length>=3)unlock('uniao31');if((G.chain?.nara||0)>=1)unlock('nara31');if(G.m==='dif'&&G.fl?.ajuda)unlock('apoio31');if((G.w>=10&&G.m==='dif'))unlock('dificil31');if(G.m==='carr'&&G.w>=2&&G.ds>=60)unlock('carreira31');if(G.m==='real'&&G.w>=10)unlock('realidade31');if(G.m==='obrig'&&G.w>=10)unlock('obrigatorio31');if(G.sa>=60&&G.mo>=50&&G.es<=40)unlock('equilibrio');if(G.fa<30)unlock('recuperacao');if((G.log?.length||0)>=20)unlock('diario31');if(G.w>=2)unlock('resiliencia');if(G.fim)unlock('legado31');
  }
  function achievementProgress(a){if(!a.progress||!G)return'';const [v,max]=a.progress(G);const pct=Math.round(Math.min(1,v/max)*100);return `<div class="ach-progress"><i><s style="width:${pct}%"></s></i><span>${v}/${max}</span></div>`}
  window.conqs=()=>{checkAchievements();const c=cqs();const groups={};for(const [k,a] of Object.entries(ACH31)) (groups[a.cat]??=[]).push([k,a]);const html=Object.entries(groups).map(([cat,items])=>`<section class="achievement-group"><h3>${cat}</h3>${items.map(([k,a])=>{const ok=c.includes(k);return `<div class="card achievement ${ok?'earned':'locked'}"><div><b>${ok?'✓':'○'} ${ok?a.title:'Conquista oculta'}</b><span>${ok?a.desc:'Continue jogando para descobrir esta conquista.'}</span></div>${achievementProgress(a)}</div>`}).join('')}</section>`).join('');R(`<h2>Conquistas</h2><p class="mut">${c.length} conquistas desbloqueadas de ${Object.keys(ACH31).length}. As antigas continuam válidas, agora com descrições e categorias revisadas.</p>${html}<button onclick="menu()">Voltar</button>`) };
  window.conq=window.conqs;
  const oldCfg=window.cfg;
  window.cfg=function(){oldCfg();};
  const oldDiario=window.diario;
  window.diario=function(f){migrate();const ledger=G.ledger.slice().reverse().slice(0,15).map(x=>`<p class="card"><b>${x.type}</b> · semana ${x.w}<br>${esc(x.text)}${x.value?` (${x.value>0?'+':''}R$ ${x.value})`:''}</p>`).join('');R(`<h2>Diário e linha do tempo</h2><div class="card"><b>Atividades concluídas:</b> ${G.stats.activities} · <b>Minigames:</b> ${G.stats.minigames} · <b>Missões:</b> ${G.stats.missions}<br><b>Total gasto:</b> R$ ${G.stats.spent}</div>${ledger||'<p class="mut">As decisões financeiras e missões aparecerão aqui.</p>'}<button onclick="dashboard()">Voltar</button>`) };
  window.tut=function(m){R(`<h2>Como jogar FARDA 3.2.1</h2><p>Cada semana abre uma agenda variável com duas a quatro atividades relevantes. Os sete dias continuam existindo no calendário, mas não viram sete telas obrigatórias: os intervalos passam como rotina, descanso, deslocamento ou consequências fora de cena.</p><div class="card"><b>Eventos:</b> escolhas podem agendar consequências futuras.<br><b>Minigames:</b> memória e logística geram resultados reais.<br><b>Missões:</b> possuem etapas e relatório final.<br><b>Economia:</b> lojas e inventário dão utilidade ao soldo.<br><b>Compatibilidade:</b> saves antigos recebem os novos campos automaticamente.</div><p class="mut">A fadiga, saúde, moral, estresse, relações e disciplina continuam funcionando. Pedir ajuda não é fraqueza.</p><button onclick="${m?'menu()':'localStorage.setItem(\'farda_tut\',\'1\');dashboard()'}">${m?'Voltar':'Entendi, entrar no quartel'}</button>`)};
  const oldLoad=window.load;
  window.load=function(i){oldLoad(i);migrate();dashboard();};
  const oldIniciar=window.iniciar;
  window.iniciar=function(m){oldIniciar(m);if(G){migrate();dashboard();}};
  window.esc=window.esc;
  window.fimSem=finishActivity;
  migrate();
  renderMenu();
})();
