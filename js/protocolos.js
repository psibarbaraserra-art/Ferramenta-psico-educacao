/* Psique Rastreios — protocolos de investigação por tema.
   Estrutura em 4 etapas: entrevista clínica, rastreio, investigação aprofundada e encaminhamento.
   Os instrumentos da etapa 2 que estão no app vêm do mapa TEMAS (js/app.js).
   Instrumentos "externos" são apenas referências: não estão no app e exigem verificar licença e formação. */
(function(){
const P = window.PSI = window.PSI || {scales:{}};
const EXT = 'Instrumento externo: não está no app. Verifique as condições de uso e a formação exigida antes de aplicar.';
P.protocolos = {

'Depressão e humor': {
  objetivo:'Investigar sintomas depressivos, sua intensidade e duração, e diferenciar depressão unipolar de quadros bipolares, distimia e reações de ajustamento.',
  entrevista:[
    {bloco:'Início e curso', perguntas:['Desde quando você se sente assim? Houve algum acontecimento marcante nesse período?','Esse estado é contínuo ou vem em fases? Quanto tempo duram as fases?','Já se sentiu assim em outros momentos da vida?']},
    {bloco:'Sintomas centrais', perguntas:['O que deixou de lhe dar prazer?','Como estão o sono, o apetite e a energia?','Como você se vê hoje? Tem se criticado muito ou se sentido culpado(a)?','Consegue se concentrar e tomar decisões no dia a dia?']},
    {bloco:'Mania e hipomania (diferencial)', perguntas:['Já teve períodos de muita energia, pouca necessidade de sono e ideias aceleradas, diferentes do seu normal?','Nesses períodos, as pessoas perceberam que você estava diferente?']},
    {bloco:'Risco', perguntas:['Tem pensado que a vida não vale a pena ou em se machucar?','Já tentou tirar a própria vida? Tem algum plano agora?']}
  ],
  externos:[
    {nome:'BDI-II (Inventário de Depressão de Beck)', nota:'Teste psicológico com parecer favorável no SATEPSI. Aquisição junto à editora.'},
    {nome:'MDQ (Mood Disorder Questionnaire) e HCL-32 (Hypomania Checklist)', nota:'Rastreio de mania e hipomania para o diferencial com bipolaridade. ' + EXT}
  ],
  aprofundada:['Linha do tempo dos episódios: idade de início, duração, gatilhos e remissões.','Histórico familiar de depressão, bipolaridade e suicídio.','Uso de álcool, substâncias e medicamentos (incluindo antidepressivos e reações a eles).','Condições médicas que podem causar sintomas depressivos (tireoide, anemia, entre outras).','Prejuízo funcional no trabalho, nos estudos, nas relações e no autocuidado.'],
  diferencial:[
    {quadro:'Transtorno bipolar', pista:'Episódios prévios de euforia ou irritação com redução da necessidade de sono e aceleração, durando dias.'},
    {quadro:'Depressão persistente (distimia)', pista:'Humor deprimido na maior parte dos dias por 2 anos ou mais, com menor intensidade.'},
    {quadro:'Luto', pista:'Tristeza ligada à perda, em ondas, com autoestima geralmente preservada.'},
    {quadro:'Transtorno de ajustamento', pista:'Sintomas que surgem em até 3 meses após um estressor identificável, sem preencher critérios de episódio depressivo.'},
    {quadro:'Causas médicas ou substâncias', pista:'Início associado a doença clínica, medicação ou uso de substâncias.'}
  ],
  encaminhamento:{quando:['Sintomas moderados a graves ou com prejuízo funcional importante.','Suspeita de bipolaridade (episódios de mania ou hipomania).','Qualquer sinal de risco de suicídio.'], para:['Psiquiatria','Clínica médica (descartar causas orgânicas)','Serviço de emergência em caso de risco agudo (SAMU 192, pronto-socorro)']}
},

'Ansiedade': {
  objetivo:'Identificar o tipo de ansiedade predominante (generalizada, social, fobias, separação, saúde, desempenho), sua intensidade e o prejuízo que causa.',
  entrevista:[
    {bloco:'Natureza da ansiedade', perguntas:['O que mais preocupa você no dia a dia?','A ansiedade aparece em situações específicas ou está presente quase o tempo todo?','O que você sente no corpo quando fica ansioso(a)?']},
    {bloco:'Evitação e segurança', perguntas:['Há situações, lugares ou pessoas que você evita por causa da ansiedade?','O que você faz para se sentir mais seguro(a) (checar, pedir garantias, levar alguém junto)?']},
    {bloco:'Curso e impacto', perguntas:['Há quanto tempo isso acontece?','O que a ansiedade já impediu você de fazer?','Como estão o sono e a concentração?']},
    {bloco:'Fatores associados', perguntas:['Consome café, energéticos, álcool ou outras substâncias para lidar com a ansiedade?','Existe histórico de ansiedade na família?']}
  ],
  externos:[
    {nome:'BAI (Inventário de Ansiedade de Beck)', nota:'Teste psicológico com parecer favorável no SATEPSI. Aquisição junto à editora.'},
    {nome:'SPIN ou LSAS (ansiedade social)', nota:EXT}
  ],
  aprofundada:['Identificar o foco da preocupação e as situações temidas, para definir o tipo de ansiedade.','Duração dos sintomas (na ansiedade generalizada, 6 meses ou mais).','Comorbidade com depressão, pânico, uso de substâncias e TDAH.','Condições médicas que imitam ansiedade (hipertireoidismo, arritmias, efeito de medicamentos).','Prejuízo funcional e comportamentos de evitação.'],
  diferencial:[
    {quadro:'Transtorno de pânico', pista:'Crises súbitas de medo intenso com pico em minutos e medo de novas crises.'},
    {quadro:'TOC', pista:'Pensamentos intrusivos vividos como estranhos, seguidos de rituais para neutralizá-los.'},
    {quadro:'Depressão', pista:'Predomínio de anedonia e desânimo; a ruminação é mais sobre o passado do que sobre o futuro.'},
    {quadro:'TDAH', pista:'Inquietação e dificuldade de concentração presentes desde a infância, independentes de preocupação.'},
    {quadro:'TEPT', pista:'Ansiedade ligada a lembranças de um evento traumático, com revivência e evitação.'}
  ],
  encaminhamento:{quando:['Sintomas moderados a graves ou com prejuízo importante.','Crises frequentes ou evitação que limita a vida.','Suspeita de causa médica.'], para:['Psiquiatria','Clínica médica','Psicoterapia (TCC tem boa evidência para os quadros ansiosos)']}
},

'Pânico': {
  objetivo:'Confirmar a ocorrência de crises de pânico, sua frequência e a presença de medo antecipatório e evitação (agorafobia).',
  entrevista:[
    {bloco:'As crises', perguntas:['Descreva a última crise: onde estava, o que sentiu, quanto tempo durou?','As crises surgem do nada ou em situações específicas?','Com que frequência acontecem?']},
    {bloco:'Antecipação e evitação', perguntas:['Você fica com medo de ter uma nova crise?','Deixou de ir a lugares (transporte, mercado, multidão) por medo de passar mal?','Precisa de companhia para sair?']},
    {bloco:'Saúde', perguntas:['Já procurou pronto-socorro durante uma crise? O que foi encontrado?','Usa café, energéticos, estimulantes ou outras substâncias?']}
  ],
  externos:[{nome:'PDSS (Panic Disorder Severity Scale)', nota:EXT}],
  aprofundada:['Descartar causas médicas (cardíacas, tireoide, hipoglicemia) e efeito de substâncias.','Investigar agorafobia e o grau de restrição da vida.','Comorbidade com depressão, outras ansiedades e uso de álcool.'],
  diferencial:[
    {quadro:'Causas cardíacas ou endócrinas', pista:'Sintomas físicos sem medo intenso associado ou com alterações em exames.'},
    {quadro:'Fobia específica ou ansiedade social', pista:'Crises que só acontecem diante do objeto ou da situação temida.'},
    {quadro:'Uso ou abstinência de substâncias', pista:'Crises relacionadas ao consumo de cafeína, estimulantes ou à retirada de álcool e calmantes.'}
  ],
  encaminhamento:{quando:['Crises frequentes ou com evitação importante.','Primeiro episódio sem avaliação médica prévia.'], para:['Clínica médica ou cardiologia (descartar causa orgânica)','Psiquiatria','Psicoterapia (TCC)']}
},

'Risco de suicídio': {
  objetivo:'Identificar ideação, plano, intenção e fatores de risco e de proteção, para definir o nível de risco e as medidas de segurança.',
  entrevista:[
    {bloco:'Ideação', perguntas:['Você tem pensado que seria melhor não estar vivo(a)?','Já pensou em tirar a própria vida? Com que frequência e intensidade?']},
    {bloco:'Plano e intenção', perguntas:['Pensou em como faria? Tem acesso a esse meio?','O que impediu você até agora?','Pretende fazer algo nos próximos dias?']},
    {bloco:'Histórico', perguntas:['Já tentou antes? Como foi?','Alguém da família ou próximo tirou a própria vida?']},
    {bloco:'Proteção', perguntas:['O que ou quem ajuda você a seguir em frente?','Com quem você pode contar em um momento de crise?']}
  ],
  externos:[{nome:'C-SSRS (Escala Columbia de Avaliação da Gravidade do Suicídio)', nota:EXT + ' Requer treinamento.'}],
  aprofundada:['Fatores de risco: tentativas prévias, transtornos mentais, uso de substâncias, perdas recentes, isolamento, acesso a meios letais.','Fatores de proteção: vínculos, projetos, crenças, acompanhamento em curso.','Elaborar um plano de segurança com sinais de alerta, estratégias, contatos e restrição de meios.'],
  diferencial:[
    {quadro:'Autolesão sem intenção suicida', pista:'Comportamento usado para aliviar emoções, sem desejo de morrer (mas ainda assim um fator de risco).'},
    {quadro:'Pensamentos de morte passivos', pista:'Desejo de não acordar, sem plano ou intenção; requer acompanhamento.'}
  ],
  encaminhamento:{quando:['Ideação com plano, intenção ou acesso a meios.','Tentativa recente.','Risco agudo (pensando em se matar agora).'], para:['Serviço de emergência (SAMU 192, pronto-socorro) no risco agudo','Psiquiatria com prioridade','CVV 188 como apoio adicional, nunca como substituto da avaliação']}
},

'Estresse e burnout': {
  objetivo:'Identificar as fontes de estresse, o grau de esgotamento e diferenciar burnout de depressão, ansiedade e condições clínicas.',
  entrevista:[
    {bloco:'Contexto', perguntas:['Como é sua rotina de trabalho (carga, horas, pausas, apoio)?','Quais situações mais drenam sua energia?','Há outras fontes de estresse, como família, finanças ou saúde?']},
    {bloco:'Sinais de esgotamento', perguntas:['Você se sente exausto(a) mesmo depois de descansar?','Tem se sentido distante ou cínico(a) em relação ao trabalho ou às pessoas que atende?','Sente que seu trabalho perdeu o sentido ou que você não dá conta?']},
    {bloco:'Corpo e recuperação', perguntas:['Como estão o sono, as dores e a saúde em geral?','O que você faz para se recuperar? Tem conseguido fazer?']}
  ],
  externos:[{nome:'MBI (Maslach Burnout Inventory)', nota:'Instrumento com licença paga. ' + EXT},{nome:'CBI (Copenhagen Burnout Inventory)', nota:EXT}],
  aprofundada:['Relação temporal entre os sintomas e o trabalho (melhora nas férias?).','Rastrear depressão e ansiedade, que frequentemente se sobrepõem ao burnout.','Condições médicas associadas (distúrbios do sono, hipertensão, alterações hormonais).','Fatores organizacionais: assédio, metas abusivas, falta de autonomia.'],
  diferencial:[
    {quadro:'Depressão', pista:'Anedonia e desânimo que se estendem a todas as áreas da vida, não só ao trabalho.'},
    {quadro:'Ansiedade generalizada', pista:'Preocupação excessiva com vários temas, não apenas com o trabalho.'},
    {quadro:'Causas clínicas', pista:'Fadiga com alterações em exames (anemia, tireoide, apneia do sono).'}
  ],
  encaminhamento:{quando:['Esgotamento intenso com prejuízo funcional.','Sintomas depressivos ou ansiosos associados.','Necessidade de afastamento ou de ajustes no trabalho.'], para:['Psiquiatria','Medicina do trabalho','Clínica médica']}
},

'Trauma e TEPT': {
  objetivo:'Identificar exposição a eventos traumáticos e sintomas de estresse pós-traumático, simples ou complexo, com atenção à segurança atual.',
  entrevista:[
    {bloco:'Exposição', perguntas:['Você viveu ou presenciou algo muito assustador, violento ou ameaçador?','Quando foi? Ainda está exposto(a) a essa situação?']},
    {bloco:'Sintomas', perguntas:['Lembranças, imagens ou pesadelos do que aconteceu invadem sua mente?','Você evita lugares, pessoas ou assuntos que lembram o ocorrido?','Fica em alerta, se assusta com facilidade ou tem dificuldade de dormir?','Como mudou a forma como você vê a si mesmo(a), os outros e o mundo?']},
    {bloco:'Segurança e recursos', perguntas:['Você está em segurança hoje?','Com quem pode contar?']}
  ],
  externos:[{nome:'CAPS-5 (Clinician-Administered PTSD Scale)', nota:'Entrevista clínica de referência do National Center for PTSD. ' + EXT},{nome:'LEC-5 (Life Events Checklist)', nota:EXT}],
  aprofundada:['Tipo de trauma (único ou repetido, interpessoal, na infância) e tempo decorrido.','Sintomas de TEPT complexo: desregulação emocional, autoconceito negativo e dificuldade de vínculo.','Dissociação, uso de substâncias, depressão e risco de suicídio.','Situação de violência atual e necessidade de rede de proteção.'],
  diferencial:[
    {quadro:'Transtorno de estresse agudo', pista:'Sintomas que duram de 3 dias a 1 mês após o evento.'},
    {quadro:'Transtorno de ajustamento', pista:'Resposta a um estressor que não preenche os critérios de trauma.'},
    {quadro:'Transtorno de personalidade borderline', pista:'Instabilidade persistente desde a adolescência; pode coexistir com trauma complexo.'},
    {quadro:'Depressão ou ansiedade', pista:'Sem revivência nem evitação ligadas a um evento específico.'}
  ],
  encaminhamento:{quando:['Sintomas que persistem por mais de um mês com prejuízo.','Violência em curso.','Dissociação intensa ou risco de suicídio.'], para:['Psicoterapia focada no trauma (TCC focada no trauma, EMDR)','Psiquiatria','Rede de proteção (CRAM, CREAS, Delegacia da Mulher) em caso de violência']}
},

'Luto': {
  objetivo:'Compreender o processo de luto, diferenciar o luto esperado do luto prolongado ou traumático e identificar riscos.',
  entrevista:[
    {bloco:'A perda', perguntas:['Quem você perdeu e como foi essa perda?','Há quanto tempo aconteceu?','A morte foi esperada ou repentina?']},
    {bloco:'Vivência atual', perguntas:['Como tem sido a saudade no dia a dia?','Você consegue retomar atividades e relações?','Há culpa, raiva ou sensação de que a vida perdeu o sentido?']},
    {bloco:'Risco e apoio', perguntas:['Já pensou em morrer para estar com essa pessoa?','Quem tem apoiado você?']}
  ],
  externos:[{nome:'PG-13-R (Prolonged Grief)', nota:EXT}],
  aprofundada:['Tempo desde a perda (luto prolongado: 12 meses ou mais em adultos, pela CID-11 e pelo DSM-5-TR).','Circunstâncias traumáticas da morte.','Depressão, uso de substâncias e risco de suicídio.','Rede de apoio e rituais de despedida.'],
  diferencial:[
    {quadro:'Depressão', pista:'Desânimo generalizado e autoestima rebaixada, não apenas ligados à perda.'},
    {quadro:'TEPT', pista:'Revivência das circunstâncias da morte, com medo e evitação.'}
  ],
  encaminhamento:{quando:['Luto prolongado com prejuízo importante.','Sintomas traumáticos.','Risco de suicídio.'], para:['Psicoterapia especializada em luto','Psiquiatria','Grupos de apoio a enlutados']}
},

'TDAH e funções executivas': {
  objetivo:'Investigar desatenção, hiperatividade e impulsividade desde a infância, em mais de um contexto, e diferenciar de outras causas de dificuldade de atenção.',
  entrevista:[
    {bloco:'Infância (critério essencial)', perguntas:['Como você era na escola? Professores comentavam sobre distração ou agitação?','Esses comportamentos já estavam presentes antes dos 12 anos?','Há boletins, relatórios escolares ou relatos de familiares sobre essa fase?']},
    {bloco:'Funcionamento atual', perguntas:['Em quais situações a dificuldade de atenção mais aparece?','Como você lida com prazos, organização e tarefas longas?','Costuma agir por impulso (gastos, falas, decisões)?']},
    {bloco:'Contextos e impacto', perguntas:['As dificuldades aparecem em casa, no trabalho e nas relações?','O que elas já causaram (perdas de emprego, reprovações, conflitos, acidentes)?']},
    {bloco:'Fatores associados', perguntas:['Como estão o sono e o humor?','Usa café, energéticos ou outras substâncias para conseguir se concentrar?']}
  ],
  externos:[{nome:'ASRS-18 completo (partes A e B)', nota:'Aguardando confirmação de licença para uso no app.'},{nome:'Avaliação neuropsicológica', nota:'Testes de atenção e funções executivas com parecer favorável no SATEPSI, aplicados por profissional habilitado.'},{nome:'Relato de terceiros (pais, cônjuge, professores)', nota:'Fundamental para confirmar a presença dos sintomas em mais de um contexto.'}],
  aprofundada:['Confirmar o início antes dos 12 anos e a presença em pelo menos dois contextos.','Avaliar ansiedade, depressão, transtornos do sono e uso de substâncias, que também afetam a atenção.','Investigar dificuldades de aprendizagem e TEA.','Medir o prejuízo funcional atual.'],
  diferencial:[
    {quadro:'Ansiedade', pista:'Desatenção causada por preocupação; melhora quando a ansiedade diminui.'},
    {quadro:'Depressão', pista:'Dificuldade de concentração surgida junto com o desânimo, não desde a infância.'},
    {quadro:'Transtorno bipolar', pista:'Agitação e impulsividade em episódios, não contínuas.'},
    {quadro:'Privação de sono', pista:'Sintomas que melhoram com sono adequado.'},
    {quadro:'TEA', pista:'Dificuldades sociais e interesses restritos predominam; pode coexistir com TDAH.'}
  ],
  encaminhamento:{quando:['Sintomas desde a infância com prejuízo atual.','Necessidade de confirmação diagnóstica e de avaliação de tratamento medicamentoso.'], para:['Psiquiatria (ou neuropediatria e psiquiatria infantil para crianças)','Avaliação neuropsicológica']}
},

'Autismo (TEA)': {
  objetivo:'Investigar diferenças na comunicação e interação social e padrões restritos e repetitivos desde o início do desenvolvimento, inclusive em adultos com camuflagem social.',
  entrevista:[
    {bloco:'Desenvolvimento', perguntas:['Como foi o desenvolvimento da fala e da interação na primeira infância?','Havia brincadeiras repetitivas, interesses muito específicos ou dificuldade com mudanças?','Existem vídeos, fotos ou relatos de familiares dessa fase?']},
    {bloco:'Comunicação e interação', perguntas:['Como é para você iniciar e manter conversas?','Tem dificuldade de entender ironias, indiretas ou expressões faciais?','Como são suas amizades e relacionamentos?']},
    {bloco:'Padrões e sensorialidade', perguntas:['Você tem rotinas que precisa seguir? Como reage quando mudam?','Há sons, luzes, texturas ou cheiros que incomodam muito?','Quais são seus interesses mais intensos?']},
    {bloco:'Camuflagem', perguntas:['Você costuma imitar ou ensaiar comportamentos para se encaixar?','Socializar deixa você muito cansado(a) depois?']}
  ],
  externos:[{nome:'M-CHAT-R/F (crianças de 16 a 30 meses)', nota:'Uso mediante licença dos autores para formatos digitais. ' + EXT},{nome:'AQ-10 (adultos, adolescentes e crianças)', nota:'Uso comercial mediante licença (Autism Research Centre, Cambridge). ' + EXT},{nome:'ADOS-2 e ADI-R', nota:'Instrumentos de referência para avaliação diagnóstica. Exigem formação específica e aquisição.'}],
  aprofundada:['História do desenvolvimento com familiares.','Avaliação multiprofissional (psicologia, fonoaudiologia, terapia ocupacional, neuropediatria ou psiquiatria).','Comorbidades: TDAH, ansiedade, depressão, deficiência intelectual, epilepsia.','Perfil sensorial e necessidades de suporte.'],
  diferencial:[
    {quadro:'Ansiedade social', pista:'Deseja interagir e sabe como, mas evita por medo de avaliação; sem padrões restritos.'},
    {quadro:'TDAH', pista:'Dificuldades sociais secundárias à impulsividade; sem interesses restritos nem rigidez.'},
    {quadro:'Transtorno de linguagem', pista:'Dificuldade de linguagem sem prejuízo da reciprocidade social.'},
    {quadro:'Deficiência intelectual', pista:'Habilidades sociais compatíveis com o nível de desenvolvimento geral.'}
  ],
  encaminhamento:{quando:['Indicadores consistentes de TEA, sobretudo com início precoce.','Em crianças, sempre que houver sinais de risco ao desenvolvimento (a estimulação precoce faz diferença).'], para:['Neuropediatria ou psiquiatria infantil (crianças)','Psiquiatria (adultos)','Equipe multiprofissional (fonoaudiologia, terapia ocupacional, neuropsicologia)']}
},

'Saúde materna e puerpério': {
  objetivo:'Rastrear sofrimento emocional na gestação e no puerpério, diferenciando o baby blues da depressão e da ansiedade perinatais, com atenção ao vínculo e ao risco.',
  entrevista:[
    {bloco:'Contexto', perguntas:['Como foi a gestação e o parto?','Como está a rede de apoio em casa?','Como estão o sono e a alimentação?']},
    {bloco:'Humor e ansiedade', perguntas:['Como você tem se sentido desde o nascimento (ou durante a gestação)?','Há quanto tempo se sente assim? Começou nos primeiros dias após o parto?','Tem preocupações ou pensamentos assustadores sobre o bebê?']},
    {bloco:'Vínculo', perguntas:['Como você se sente ao cuidar do bebê?','Sente-se conectada com ele?']},
    {bloco:'Risco', perguntas:['Já teve pensamentos de se machucar ou de que seria melhor não estar aqui?','Já teve pensamentos de machucar o bebê? Ouve vozes ou percebe coisas estranhas?']}
  ],
  externos:[{nome:'EPDS (Escala de Depressão Pós-parto de Edimburgo)', nota:'Aguardando confirmação de licença para uso no app.'}],
  aprofundada:['Histórico de depressão, bipolaridade ou ansiedade (aumentam o risco perinatal).','Duração dos sintomas: o baby blues costuma passar em até 2 semanas.','Sinais de psicose puerperal (confusão, alucinações, ideias estranhas): emergência.','Condições clínicas (tireoide pós-parto, anemia).'],
  diferencial:[
    {quadro:'Baby blues', pista:'Choro fácil e labilidade nos primeiros dias, com melhora espontânea em até 2 semanas.'},
    {quadro:'Depressão perinatal', pista:'Sintomas por mais de 2 semanas, com prejuízo no autocuidado ou no cuidado do bebê.'},
    {quadro:'TOC perinatal', pista:'Pensamentos intrusivos de causar dano ao bebê, vividos com horror e seguidos de evitação ou checagem.'},
    {quadro:'Psicose puerperal', pista:'Alucinações, delírios ou confusão: emergência psiquiátrica.'}
  ],
  encaminhamento:{quando:['Sintomas por mais de 2 semanas ou com prejuízo.','Pensamentos de autolesão.','Qualquer sinal de psicose (emergência).'], para:['Psiquiatria (de preferência perinatal)','Equipe de obstetrícia e pediatria','Serviço de emergência no risco agudo ou na suspeita de psicose']}
},

'Personalidade e regulação emocional': {
  objetivo:'Investigar padrões persistentes de funcionamento emocional e relacional e diferenciar traços de personalidade de transtornos do humor e de respostas a trauma.',
  entrevista:[
    {bloco:'História emocional', perguntas:['Desde quando você percebe alterações intensas no seu humor?','Essas alterações surgem sem motivo aparente ou depois de conflitos?','Quanto tempo costuma durar cada alteração?']},
    {bloco:'Relacionamentos e identidade', perguntas:['Você sente muito medo de ser abandonado(a) ou rejeitado(a)?','Costuma passar de uma admiração intensa por alguém para uma decepção muito grande?','A percepção que você tem de si mesmo(a) muda com frequência?','Sente um vazio persistente?']},
    {bloco:'Impulsividade e risco', perguntas:['Já teve comportamentos impulsivos dos quais se arrependeu?','Já apresentou autolesão ou pensamentos de suicídio?']},
    {bloco:'Mania e hipomania (diferencial)', perguntas:['Já teve períodos de muito mais energia, com menos necessidade de sono, falando rápido e com pensamentos acelerados?','Esses períodos duraram dias e outras pessoas perceberam?']}
  ],
  externos:[{nome:'MSI-BPD (McLean Screening Instrument for BPD)', nota:'Rastreio de traços borderline. ' + EXT},{nome:'MDQ e HCL-32', nota:'Rastreio de mania e hipomania para o diferencial com bipolaridade. ' + EXT},{nome:'SCID-5-PD (entrevista clínica estruturada)', nota:'Exige formação e aquisição.'}],
  aprofundada:['Padrão persistente desde a adolescência ou o início da vida adulta, em vários contextos.','História longitudinal: episódios de humor, idade de início, tratamentos, internações.','Trauma, especialmente na infância.','Uso de álcool e substâncias; uso de antidepressivos e estimulantes.','Comorbidades e prejuízo funcional.'],
  diferencial:[
    {quadro:'Transtorno bipolar', pista:'Episódios de humor que duram dias, com redução da necessidade de sono; fora deles, o funcionamento tende a ser mais estável.'},
    {quadro:'TEPT complexo', pista:'Desregulação emocional e dificuldade de vínculo ligadas a trauma repetido.'},
    {quadro:'TDAH', pista:'Impulsividade desde a infância, sem instabilidade da identidade nem medo de abandono centrais.'},
    {quadro:'Depressão', pista:'Humor deprimido mantido, e não oscilações reativas a conflitos interpessoais.'}
  ],
  encaminhamento:{quando:['Suspeita de bipolaridade ou episódios de mania e hipomania.','Autolesão ou risco de suicídio.','Prejuízo importante em vários contextos.'], para:['Psiquiatria','Psicoterapia especializada (por exemplo, DBT para desregulação emocional)']}
},

'Relacionamentos e autoestima': {
  objetivo:'Compreender padrões relacionais (dependência, ciúme, limites, comunicação), a autoestima e sinais de relacionamento abusivo.',
  entrevista:[
    {bloco:'Padrões relacionais', perguntas:['Como costumam ser seus relacionamentos afetivos e de amizade?','Você percebe padrões que se repetem?','Como você reage a conflitos e a críticas?']},
    {bloco:'Autoestima', perguntas:['Como você se vê?','O quanto a opinião dos outros afeta como você se sente?']},
    {bloco:'Segurança', perguntas:['Você sente medo da pessoa com quem se relaciona?','Ela controla seu dinheiro, celular, roupas ou amizades?','Já houve agressões, ameaças ou relações sexuais forçadas?']}
  ],
  externos:[],
  aprofundada:['História familiar e de vínculos na infância.','Rastrear depressão, ansiedade e traços de personalidade.','Avaliar violência e a necessidade de plano de segurança.'],
  diferencial:[
    {quadro:'Transtorno de personalidade dependente ou borderline', pista:'Padrão persistente e generalizado, desde o início da vida adulta.'},
    {quadro:'Relacionamento abusivo', pista:'O comportamento controlador parte do(a) parceiro(a); o foco é proteção, não "padrão do paciente".'},
    {quadro:'Depressão', pista:'Baixa autoestima surgida junto com outros sintomas depressivos.'}
  ],
  encaminhamento:{quando:['Situação de violência.','Sintomas depressivos ou ansiosos associados.'], para:['Psicoterapia individual ou de casal (nunca terapia de casal em situação de violência)','Rede de proteção (Ligue 180, CRAM, CREAS)','Psiquiatria, se houver comorbidades']}
},

'Álcool e substâncias': {
  objetivo:'Avaliar o padrão de uso, os prejuízos e os sinais de dependência, incluindo riscos de abstinência.',
  entrevista:[
    {bloco:'Padrão de uso', perguntas:['O que você usa, quanto e com que frequência?','Quando começou? Como o uso mudou com o tempo?','Em quais situações você usa mais?']},
    {bloco:'Controle e prejuízos', perguntas:['Já tentou diminuir ou parar? Conseguiu?','O uso já trouxe problemas no trabalho, na família, na saúde ou com a justiça?','Já usou em situações de risco, como ao dirigir?']},
    {bloco:'Dependência', perguntas:['Precisa usar mais para ter o mesmo efeito?','Sente mal-estar (tremores, suor, ansiedade, insônia) quando fica sem usar?']}
  ],
  externos:[{nome:'AUDIT (OMS)', nota:'Aguardando confirmação de licença para uso no app.'},{nome:'ASSIST (OMS)', nota:EXT}],
  aprofundada:['Risco de abstinência grave (álcool e calmantes podem causar convulsões).','Comorbidades: depressão, ansiedade, TDAH, trauma.','Risco de suicídio, que aumenta com o uso de substâncias.','Rede de apoio e motivação para mudança.'],
  diferencial:[
    {quadro:'Uso de risco ou abusivo', pista:'Prejuízos sem perda de controle nem sinais de dependência.'},
    {quadro:'Dependência', pista:'Perda de controle, tolerância e abstinência.'},
    {quadro:'Transtornos induzidos por substâncias', pista:'Sintomas de humor, ansiedade ou psicose que surgem com o uso ou a abstinência.'}
  ],
  encaminhamento:{quando:['Sinais de dependência ou risco de abstinência.','Prejuízos importantes ou uso em situações de risco.'], para:['CAPS AD','Psiquiatria com experiência em dependência química','Avaliação médica antes de interromper o uso pesado de álcool ou calmantes']}
},

'Alimentação': {
  objetivo:'Investigar comportamentos alimentares, imagem corporal e comportamentos compensatórios, com atenção ao risco clínico.',
  entrevista:[
    {bloco:'Relação com a comida', perguntas:['Como é sua alimentação em um dia comum?','Há episódios em que você come muito e sente perda de controle?','Você restringe alimentos ou fica longos períodos sem comer?']},
    {bloco:'Imagem corporal', perguntas:['Como você se sente em relação ao seu corpo e ao seu peso?','O quanto o peso influencia como você se vê?']},
    {bloco:'Compensação e saúde', perguntas:['Já provocou vômito ou usou laxantes, diuréticos ou remédios para emagrecer?','Faz exercícios para compensar o que comeu?','Houve perda de peso importante ou alteração na menstruação?']}
  ],
  externos:[{nome:'SCOFF', nota:'Aguardando confirmação de licença para uso no app.'},{nome:'EDE-Q (Eating Disorder Examination Questionnaire)', nota:EXT}],
  aprofundada:['Peso atual, perda de peso e sinais clínicos (tontura, desmaio, alterações cardíacas).','Comorbidades: depressão, ansiedade, TOC, trauma.','Risco de suicídio.','Avaliação médica e nutricional.'],
  diferencial:[
    {quadro:'Anorexia nervosa', pista:'Restrição com peso significativamente baixo, medo de ganhar peso e distorção da imagem.'},
    {quadro:'Bulimia nervosa', pista:'Compulsão seguida de compensação, com peso geralmente na faixa normal.'},
    {quadro:'Transtorno de compulsão alimentar', pista:'Episódios de compulsão sem compensação regular.'},
    {quadro:'TARE (transtorno alimentar restritivo evitativo)', pista:'Restrição por aversão sensorial ou medo de engasgar, sem preocupação com o peso.'}
  ],
  encaminhamento:{quando:['Comportamentos compensatórios (vômitos, laxantes).','Perda de peso importante ou alterações clínicas.'], para:['Equipe multiprofissional em transtornos alimentares','Clínica médica (avaliação de risco clínico)','Nutrição','Psiquiatria']}
},

'TOC': {
  objetivo:'Identificar obsessões e compulsões, o tempo consumido, o grau de crítica e diferenciar de traços obsessivos de personalidade e de ansiedade.',
  entrevista:[
    {bloco:'Obsessões', perguntas:['Há pensamentos, imagens ou impulsos que invadem sua mente e causam angústia?','Você os reconhece como exagerados ou sem sentido?']},
    {bloco:'Compulsões', perguntas:['O que você faz para aliviar esses pensamentos (lavar, checar, contar, organizar, rezar mentalmente)?','Quanto tempo por dia isso ocupa?','O que acontece se você não fizer?']},
    {bloco:'Impacto', perguntas:['O que você deixa de fazer por causa disso?','As pessoas próximas participam ou se adaptam aos rituais?']}
  ],
  externos:[{nome:'Y-BOCS (Yale-Brown Obsessive Compulsive Scale)', nota:'Escala aplicada pelo clínico. ' + EXT}],
  aprofundada:['Tempo consumido (mais de 1 hora por dia é indicativo) e prejuízo.','Nível de crítica (insight).','Comorbidades: depressão, ansiedade, tiques, transtornos alimentares.'],
  diferencial:[
    {quadro:'Transtorno de personalidade obsessivo-compulsiva', pista:'Perfeccionismo e rigidez vistos como corretos pela pessoa, sem obsessões intrusivas.'},
    {quadro:'Ansiedade generalizada', pista:'Preocupações com problemas reais do dia a dia, sem rituais.'},
    {quadro:'TOC perinatal', pista:'Pensamentos intrusivos de causar dano ao bebê, vividos com horror.'}
  ],
  encaminhamento:{quando:['Sintomas que ocupam mais de 1 hora por dia ou causam prejuízo importante.'], para:['Psicoterapia com exposição e prevenção de resposta (TCC)','Psiquiatria']}
},

'Sono': {
  objetivo:'Caracterizar a queixa de sono (insônia, sonolência, sinais de apneia) e sua relação com o humor, a ansiedade e os hábitos.',
  entrevista:[
    {bloco:'Padrão de sono', perguntas:['A que horas você deita e acorda? Quanto tempo demora para dormir?','Acorda durante a noite? Consegue voltar a dormir?','Acorda descansado(a)?']},
    {bloco:'Hábitos', perguntas:['Usa telas, café, álcool ou remédios perto da hora de dormir?','Tem horários regulares, inclusive nos fins de semana?']},
    {bloco:'Sinais de alerta', perguntas:['Alguém já disse que você ronca alto ou para de respirar dormindo?','Sente muito sono durante o dia, a ponto de cochilar dirigindo?']}
  ],
  externos:[{nome:'ISI, PSQI e Escala de Epworth', nota:'Instrumentos com licença. ' + EXT},{nome:'Diário do sono', nota:'Registro diário de horários e qualidade do sono, de uso livre. Pode ser pedido ao paciente por 1 a 2 semanas.'}],
  aprofundada:['Frequência e duração (insônia crônica: 3 noites por semana por 3 meses ou mais).','Relação com depressão, ansiedade, dor e uso de substâncias.','Sinais de apneia ou de outros distúrbios do sono.'],
  diferencial:[
    {quadro:'Insônia associada a ansiedade ou depressão', pista:'Dificuldade de sono que acompanha outros sintomas do humor.'},
    {quadro:'Apneia do sono', pista:'Ronco, pausas respiratórias e sonolência diurna.'},
    {quadro:'Transtorno bipolar', pista:'Redução da necessidade de sono sem cansaço, em períodos de euforia.'}
  ],
  encaminhamento:{quando:['Suspeita de apneia ou sonolência diurna perigosa.','Insônia crônica que não melhora com higiene do sono.'], para:['Medicina do sono','Psiquiatria','Psicoterapia (TCC para insônia)']}
},

'Somatização e saúde': {
  objetivo:'Compreender sintomas físicos persistentes e a preocupação com a saúde, sempre em conjunto com a avaliação médica.',
  entrevista:[
    {bloco:'Sintomas', perguntas:['Quais sintomas físicos mais incomodam você?','Desde quando? O que já foi investigado?']},
    {bloco:'Preocupação com a saúde', perguntas:['O quanto você se preocupa em ter uma doença grave?','Os exames normais tranquilizam você? Por quanto tempo?','Pesquisa sintomas na internet ou procura médicos com frequência?']},
    {bloco:'Contexto emocional', perguntas:['Os sintomas pioram em períodos de estresse?','Como estão o humor e a ansiedade?']}
  ],
  externos:[],
  aprofundada:['Integração com o médico de referência: evitar exames repetidos sem indicação.','Rastrear depressão, ansiedade e trauma.','Impacto funcional e na vida social.'],
  diferencial:[
    {quadro:'Doença clínica ainda não diagnosticada', pista:'Sintomas novos, progressivos ou com sinais de alerta: manter a investigação médica.'},
    {quadro:'Transtorno de ansiedade de doença', pista:'Preocupação intensa com doença, com poucos sintomas físicos.'},
    {quadro:'Transtorno de sintomas somáticos', pista:'Sintomas físicos que causam sofrimento importante e ocupam muito tempo e energia.'},
    {quadro:'Depressão ou ansiedade', pista:'Sintomas físicos como parte de um quadro de humor ou ansiedade.'}
  ],
  encaminhamento:{quando:['Sintomas sem avaliação médica ou com sinais de alerta.','Sofrimento importante e uso excessivo de serviços de saúde.'], para:['Clínica médica de referência','Psiquiatria','Psicoterapia']}
}
};
})();
