export default {
  slug: 'espanhol',
  name: 'Espanhol',
  nativeName: 'Español',
  title: 'Espanhol para ganhar possibilidades',
  audio: 'spanish',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia de pronúncia e armadilhas para brasileiros',
    intro: 'A semelhança entre português e espanhol acelera a leitura, mas gera o "portunhol" automático se você não calibrar vogais, consoantes e falsos amigos logo no início.',
    points: [
      {
        label: 'Vogais sempre fechadas e puras',
        example: 'casa / verde / solo / vida / uso',
        tip: 'No espanhol não existem vogais abertas como é e ó, nem vogais nasais antes de m ou n. Em "verde" e "solo", o e e o o permanecem sempre fechados e curtos, e o o final nunca vira u.'
      },
      {
        label: 'O som forte do j e do g antes de e/i',
        example: 'trabajo / gente / proyecto / viaje',
        tip: 'O j e o g antes de e ou i têm som gutural forte, parecido com o rr de "carro" no Rio de Janeiro, nunca com o j de "janela" no português.'
      },
      {
        label: 'R simples, rr vibrante e r final',
        example: 'pero / perro / trabajar / puerta',
        tip: 'O r simples vibra apenas uma vez com a ponta da língua. O rr vibra várias vezes. No final da palavra, como em "trabajar", o r é pronunciado com nitidez.'
      },
      {
        label: 'B e V têm o mesmo som suave',
        example: 'bueno / vida / trabajar / llave',
        tip: 'Em espanhol não há diferença fonética entre b e v: ambos soam como um b suave, quase deixando o ar escapar entre os lábios.'
      },
      {
        label: 'S, z e c antes de e/i',
        example: 'gracias / oficina / zapato / cinco',
        tip: 'Na América Latina (seseo), z e c antes de e ou i soam como o s de "sapo". Na Espanha, soam como o th inglês de "think". O importante é manter consistência.'
      },
      {
        label: 'Falsos amigos críticos no dia a dia',
        example: 'oficina (escritório), exquisito (delicioso), embarazada (grávida)',
        tip: 'Nunca confie na aparência: "apellido" é sobrenome, "taller" é oficina mecânica ou workshop, "largo" é comprido, "ancho" é largo e "propina" é gorjeta.'
      },
      {
        label: 'Artigos e contrações obrigatórias',
        example: 'al trabajo / del proyecto / lo bueno',
        tip: 'Existem apenas duas contrações em espanhol: a + el = al, e de + el = del. Não existe "na", "no", "da", "do" ou "num" como no português; diga "en la", "en el", "de la".'
      },
      {
        label: 'Pontuação espelhada em perguntas e exclamações',
        example: '¿Cómo estás? / ¡Qué buena noticia!',
        tip: 'Em textos escritos, toda pergunta abre com ¿ e toda exclamação abre com ¡. Isso ajuda a preparar a entonação desde a primeira palavra da frase.'
      }
    ]
  },
  dialogues: [
    {
      title: 'Apresentação e networking profissional',
      context: 'Dois profissionais conversando em um encontro de tecnologia e design em Bogotá.',
      lines: [
        { speaker: 'Camila', target: '¡Hola! Soy Camila, lidero el equipo de producto en una fintech aquí en Bogotá.', pt: 'Oi! Sou Camila, lidero a equipe de produto em uma fintech aqui em Bogotá.' },
        { speaker: 'Lucas', target: 'Mucho gusto, Camila. Me llamo Lucas y trabajo como diseñador de interfaces desde Brasil.', pt: 'Muito prazer, Camila. Me chamo Lucas e trabalho como designer de interfaces do Brasil.' },
        { speaker: 'Camila', target: '¿Y actualmente colaboras con clientes en toda Latinoamérica?', pt: 'E atualmente você colabora com clientes em toda a América Latina?' },
        { speaker: 'Lucas', target: 'Sí, principalmente con startups de México y Colombia que necesitan mejorar sus aplicaciones.', pt: 'Sim, principalmente com startups do México e da Colômbia que precisam melhorar seus aplicativos.' },
        { speaker: 'Camila', target: 'Justo estamos buscando apoyo externo para rediseñar el flujo de registro.', pt: 'Justamente estamos buscando apoio externo para redesenhar o fluxo de cadastro.' },
        { speaker: 'Lucas', target: 'Qué buena coincidencia. ¿Te parece si intercambiamos LinkedIn y te envío mi portafolio?', pt: 'Que boa coincidência. Tudo bem se trocarmos LinkedIn e eu te enviar meu portfólio?' },
        { speaker: 'Camila', target: 'Perfecto, así agendamos una llamada corta la próxima semana.', pt: 'Perfeito, assim agendamos uma chamada curta na próxima semana.' }
      ]
    },
    {
      title: 'Café, restaurante e compras',
      context: 'Pedido de almoço executivo em um café no centro de Madri.',
      lines: [
        { speaker: 'Cliente', target: 'Buenas tardes, ¿tienen menú del día disponible todavía?', pt: 'Boa tarde, vocês ainda têm menu do dia disponível?' },
        { speaker: 'Mesero', target: 'Sí, claro. Hoy incluye crema de calabaza, pollo al horno y bebida.', pt: 'Sim, claro. Hoje inclui creme de abóbora, frango assado e bebida.' },
        { speaker: 'Cliente', target: 'Excelente. ¿Me podría cambiar el pollo por una opción vegetariana?', pt: 'Excelente. Poderia trocar o frango por uma opção vegetariana?' },
        { speaker: 'Mesero', target: 'Sin problema, tenemos lasaña de verduras o ensalada tibia de quinoa.', pt: 'Sem problema, temos lasanha de legumes ou salada morna de quinoa.' },
        { speaker: 'Cliente', target: 'Me llevo la lasaña y un agua sin gas, por favor. ¿Aceptan tarjeta sin contacto?', pt: 'Vou querer a lasanha e uma água sem gás, por favor. Aceitam cartão por aproximação?' },
        { speaker: 'Mesero', target: 'Sí, aceptamos tarjeta y pago desde el móvil. Enseguida le traigo su pedido.', pt: 'Sim, aceitamos cartão e pagamento pelo celular. Já trago o seu pedido.' },
        { speaker: 'Cliente', target: 'Muchas gracias, y si puede, tráigame la cuenta junto con el café.', pt: 'Muito obrigado, e se puder, traga a conta junto com o café.' }
      ]
    },
    {
      title: 'Entrevista de trabalho remoto para cliente internacional',
      context: 'Conversa inicial por vídeo com uma gestora baseada na Cidade do México.',
      lines: [
        { speaker: 'Entrevistadora', target: 'Gracias por conectarte a tiempo, Rafael. Cuéntame brevemente tu experiencia con proyectos remotos.', pt: 'Obrigada por entrar no horário, Rafael. Conte-me brevemente sua experiência com projetos remotos.' },
        { speaker: 'Rafael', target: 'Llevo cuatro años trabajando de forma remota con equipos distribuidos en varios husos horarios.', pt: 'Estou há quatro anos trabalhando remotamente com equipes distribuídas em vários fusos horários.' },
        { speaker: 'Entrevistadora', target: '¿Cómo te organizas para que no se pierdan detalles en la comunicación escrita?', pt: 'Como você se organiza para que não se percam detalhes na comunicação escrita?' },
        { speaker: 'Rafael', target: 'Documento cada decisión al cerrar una reunión y confirmo los plazos y responsables en el canal del proyecto.', pt: 'Documento cada decisão ao encerrar uma reunião e confirmo os prazos e responsáveis no canal do projeto.' },
        { speaker: 'Entrevistadora', target: '¿Cuál es tu disponibilidad semanal y tu tarifa por proyecto?', pt: 'Qual é a sua disponibilidade semanal e o seu valor por projeto?' },
        { speaker: 'Rafael', target: 'Puedo dedicar veinte horas por semana desde el próximo lunes y envío propuestas cerradas según el alcance.', pt: 'Posso dedicar vinte horas por semana a partir da próxima segunda e envio propostas fechadas conforme o escopo.' },
        { speaker: 'Entrevistadora', target: 'Me suena muy claro. Hoy mismo te comparto el documento técnico para que lo revises.', pt: 'Parece muito claro para mim. Hoje mesmo compartilho o documento técnico para você revisar.' }
      ]
    },
    {
      title: 'Resolvendo um imprevisto ou pedindo esclarecimento',
      context: 'Chamada de alinhamento quando um arquivo chega incompleto antes da entrega.',
      lines: [
        { speaker: 'Mariana', target: 'Disculpa que te interrumpa, Diego, pero detecté un inconveniente con los datos de abril.', pt: 'Desculpe te interromper, Diego, mas detectei um inconveniente com os dados de abril.' },
        { speaker: 'Diego', target: 'Dime qué pasó, ¿falta alguna columna en la hoja de cálculo?', pt: 'Me diga o que houve, está faltando alguma coluna na planilha?' },
        { speaker: 'Mariana', target: 'Así es, los valores de facturación aparecen vacíos y no quiero publicar el informe con errores.', pt: 'Isso mesmo, os valores de faturamento aparecem vazios e não quero publicar o relatório com erros.' },
        { speaker: 'Diego', target: 'No me había dado cuenta. Déjame revisar la exportación en mi sistema ahora mismo.', pt: 'Eu não tinha percebido. Deixe-me revisar a exportação no meu sistema agora mesmo.' },
        { speaker: 'Mariana', target: 'Si prefieres, te comparto pantalla para que veas exactamente qué celdas fallaron.', pt: 'Se preferir, compartilho a tela para você ver exatamente quais células falharam.' },
        { speaker: 'Diego', target: 'Buena idea. Ahí veo el fallo: se aplicó un filtro por error antes de guardar el archivo.', pt: 'Boa ideia. Aí vejo a falha: um filtro foi aplicado por engano antes de salvar o arquivo.' },
        { speaker: 'Mariana', target: 'Perfecto, reenvíame la versión corregida antes de las cuatro y la subimos sin retraso.', pt: 'Perfeito, reenvie a versão corrigida antes das quatro e subimos sem atraso.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional com envio de proposta',
      target: 'Asunto: Propuesta de trabajo para [Nombre del proyecto]\n\nHola, [Nombre]:\n\nGracias por la conversación de hoy. Tal como acordamos, adjunto la propuesta con el alcance detallado, el cronograma de entregas y la inversión total para [objetivo principal].\n\nEl trabajo se divide en dos etapas: diagnóstico inicial durante la primera semana e implementación completa durante las tres semanas siguientes. Incluye una revisión final y documentación lista para tu equipo.\n\nSi el plan te resulta adecuado, solo respóndeme este correo para confirmar la fecha de inicio y el envío de la factura.\n\nUn saludo cordial,\n[Tu nombre]',
      pt: 'Assunto: Proposta de trabalho para [Nome do projeto]\n\nOlá, [Nome]:\n\nObrigado pela conversa de hoje. Conforme combinamos, anexo a proposta com o escopo detalhado, o cronograma de entregas e o investimento total para [objetivo principal].\n\nO trabalho se divide em duas etapas: diagnóstico inicial na primeira semana e implementação completa nas três semanas seguintes. Inclui uma revisão final e documentação pronta para a sua equipe.\n\nSe o plano parecer adequado para você, basta responder este e-mail para confirmar a data de início e o envio da fatura.\n\nUm abraço cordial,\n[Seu nome]'
    },
    {
      title: 'Mensagem curta para cliente ou recrutador',
      target: 'Hola, [Nombre]. ¿Cómo estás? Vi que tu equipo está buscando apoyo para [área o necesidad]. Trabajo hace [X] años ayudando a empresas de habla hispana y portuguesa a [resultado concreto]. Te dejo mi portafolio aquí: [enlace]. Si tiene sentido para ustedes, puedo sumarme a una llamada de quince minutos esta semana.',
      pt: 'Oi, [Nome]. Tudo bem? Vi que sua equipe está buscando apoio para [área ou necessidade]. Trabalho há [X] anos ajudando empresas de língua espanhola e portuguesa a [resultado concreto]. Deixo meu portfólio aqui: [link]. Se fizer sentido para vocês, posso participar de uma chamada de quinze minutos esta semana.'
    },
    {
      title: 'Apresentação pessoal para perfil ou entrevista',
      target: 'Soy [Tu nombre], especialista en [tu área] con experiencia ayudando a equipos remotos a cumplir metas sin fricciones. Me enfoco en soluciones claras, buena documentación y entregas puntuales. Hablo portugués nativo, español fluido e inglés operativo, lo que me permite conectar mercados distintos con agilidad. Actualmente estoy abierto a proyectos estratégicos y colaboraciones a largo plazo.',
      pt: 'Sou [Seu nome], especialista em [sua área] com experiência ajudando equipes remotas a bater metas sem atritos. Foco em soluções claras, boa documentação e entregas pontuais. Falo português nativo, espanhol fluente e inglês operacional, o que me permite conectar mercados distintos com agilidade. Atualmente estou aberto a projetos estratégicos e colaborações de longo prazo.'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Cumprimentos formais e informais',
      focus: 'Em espanhol, "buenos días" vai até o meio-dia, "buenas tardes" até anoitecer e "buenas noches" serve tanto para chegar quanto para despedir-se à noite.',
      examples: [
        { target: '¡Hola! ¿Cómo estás hoy?', pt: 'Oi! Como você está hoje?' },
        { target: 'Buenos días, señora Herrera, pase adelante.', pt: 'Bom dia, senhora Herrera, pode entrar.' },
        { target: 'Buenas tardes, ¿en qué puedo ayudarle?', pt: 'Boa tarde, em que posso ajudar?' },
        { target: '¿Qué tal todo por allá?', pt: 'Como vão as coisas por aí?' },
        { target: 'Buenas noches, que descanses muy bien.', pt: 'Boa noite, descanse muito bem.' }
      ],
      exercise: 'Grave cinco saudações em voz alta alternando o registro informal (tú) e o formal (usted).'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Dizer seu nome, sobrenome e origem',
      focus: 'Cuidado com o falso amigo "apellido", que significa sobrenome, e nunca diga "me chamo" com c: use "me llamo" com som de lh ou dj suave.',
      examples: [
        { target: 'Me llamo Fernanda y mi apellido es Costa.', pt: 'Me chamo Fernanda e meu sobrenome é Costa.' },
        { target: 'Soy de Curitiba, una ciudad del sur de Brasil.', pt: 'Sou de Curitiba, uma cidade do sul do Brasil.' },
        { target: 'Vivo en São Paulo desde hace cinco años.', pt: 'Moro em São Paulo há cinco anos.' },
        { target: 'Mucho gusto en conocerte personalmente.', pt: 'Muito prazer em te conhecer pessoalmente.' },
        { target: '¿De qué país vienes tú?', pt: 'De que país você vem?' }
      ],
      exercise: 'Escreva uma apresentação de três linhas dizendo nome, sobrenome, cidade de origem e onde mora.'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo ser: identidade e profissão',
      focus: 'Use "ser" para traços permanentes, nacionalidade e profissão. Não coloque artigo antes da profissão: diga "soy ingeniero", não "soy un ingeniero".',
      examples: [
        { target: 'Soy analista de datos en una empresa regional.', pt: 'Sou analista de dados em uma empresa regional.' },
        { target: 'Ellos son socios desde la universidad.', pt: 'Eles são sócios desde a universidade.' },
        { target: 'Mi hermana es médica y trabaja en urgencias.', pt: 'Minha irmã é médica e trabalha na emergência.' },
        { target: 'Ustedes son muy amables con los visitantes.', pt: 'Vocês são muito gentis com os visitantes.' },
        { target: 'Esta reunión es clave para el trimestre.', pt: 'Esta reunião é essencial para o trimestre.' }
      ],
      exercise: 'Monte três frases descrevendo a sua profissão e a de duas pessoas próximas sem usar artigos.'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo estar: estado e localização',
      focus: 'Diferente do português, "estar" é obrigatório para localizar qualquer coisa fixa ou móvel no espaço (ex.: "el banco está en la esquina").',
      examples: [
        { target: 'Estoy un poco cansado después del viaje.', pt: 'Estou um pouco cansado depois da viagem.' },
        { target: 'La estación de metro está a dos cuadras.', pt: 'A estação de metrô fica a dois quarteirões.' },
        { target: 'Mi pasaporte está dentro de la mochila azul.', pt: 'Meu passaporte está dentro da mochila azul.' },
        { target: '¿Están listos para empezar la presentación?', pt: 'Vocês estão prontos para começar a apresentação?' },
        { target: 'El contrato ya está firmado por ambas partes.', pt: 'O contrato já está assinado por ambas as partes.' }
      ],
      exercise: 'Diga em voz alta onde ficam três lugares do seu bairro usando sempre "está".'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Números, idades e telefones',
      focus: 'Em espanhol a idade se expressa com "tener" (ter) e os números de telefone costumam ser ditos em pares ou um a um para evitar confusão.',
      examples: [
        { target: 'Tengo veintiocho años y empecé a programar a los veinte.', pt: 'Tenho vinte e oito anos e comecei a programar aos vinte.' },
        { target: 'Mi número termina en cuarenta y cinco, cero nueve.', pt: 'Meu número termina em quarenta e cinco, zero nove.' },
        { target: 'Necesitamos dieciséis copias para el grupo de mañana.', pt: 'Precisamos de dezesseis cópias para o grupo de amanhã.' },
        { target: 'El vuelo sale de la puerta treinta y dos.', pt: 'O voo sai do portão trinta e dois.' },
        { target: 'Hay exactamente cien participantes registrados.', pt: 'Há exatamente cem participantes inscritos.' }
      ],
      exercise: 'Soletrar em espanhol sua idade, o número da sua casa e um telefone fictício em voz alta.'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Alfabeto e soletração de nomes',
      focus: 'Atenção à pronúncia das letras v ("uve" ou "ve corta"), y ("i griega" ou "ye"), ñ ("eñe") e j ("jota") ao ditar e-mails ou endereços.',
      examples: [
        { target: '¿Puede deletrear su nombre, por favor?', pt: 'Pode soletrar o seu nome, por favor?' },
        { target: 'Se escribe con be larga, no con uve.', pt: 'Escreve-se com b, não com v.' },
        { target: 'Mi correo lleva guion bajo antes del dominio.', pt: 'Meu e-mail leva underline antes do domínio.' },
        { target: 'La palabra lleva eñe, igual que mañana.', pt: 'A palavra leva ñ, igual a "mañana".' },
        { target: 'Arroba se dice así en cualquier dirección digital.', pt: 'Arroba se diz assim em qualquer endereço digital.' }
      ],
      exercise: 'Soletrar seu e-mail completo em espanhol, incluindo ponto, hífen ou arroba.'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Fórmulas de cortesia e pedidos simples',
      focus: 'Para soar educado em vez de seco, prefira "¿me puede...?" ou "quisiera..." em lugar do imperativo direto.',
      examples: [
        { target: 'Disculpe, ¿puedo hacerle una consulta rápida?', pt: 'Com licença, posso lhe fazer uma pergunta rápida?' },
        { target: 'Gracias por su paciencia y ayuda constante.', pt: 'Obrigado pela sua paciência e ajuda constante.' },
        { target: 'Con permiso, voy a pasar por aquí.', pt: 'Com licença, vou passar por aqui.' },
        { target: 'No te preocupes, no pasa nada.', pt: 'Não se preocupe, não tem problema.' },
        { target: 'De nada, fue un placer colaborar contigo.', pt: 'De nada, foi um prazer colaborar com você.' }
      ],
      exercise: 'Reescreva três pedidos bruscos usando "disculpe", "por favor" e "¿podría...?".'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Pedir para repetir e falar mais devagar',
      focus: 'Essas frases garantem controle real em ligações quando o nativo fala rápido ou usa gírias regionais.',
      examples: [
        { target: '¿Podría hablar un poco más despacio, por favor?', pt: 'Poderia falar um pouco mais devagar, por favor?' },
        { target: 'Perdón, no alcancé a escuchar la última frase.', pt: 'Perdão, não consegui ouvir a última frase.' },
        { target: '¿Qué significa exactamente esa expresión local?', pt: 'O que significa exatamente essa expressão local?' },
        { target: '¿Me lo puede repetir con otras palabras?', pt: 'Pode repetir com outras palavras?' },
        { target: 'Ahora sí entendí todo con claridad.', pt: 'Agora sim entendi tudo com clareza.' }
      ],
      exercise: 'Pratique pedir esclarecimento usando três formulações diferentes sem dizer apenas "¿qué?".'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Diferença entre tú, usted e ustedes',
      focus: 'Use "tú" com colegas próximos e jovens, "usted" com desconhecidos mais velhos ou em ambientes formais. Na América Latina usa-se "ustedes" para qualquer plural.',
      examples: [
        { target: 'Tú conoces muy bien este mercado.', pt: 'Você conhece muito bem este mercado.' },
        { target: 'Usted tiene razón en pedir más tiempo.', pt: 'O senhor tem razão em pedir mais tempo.' },
        { target: 'Ustedes pueden sentarse en la sala dos.', pt: 'Vocês podem se sentar na sala dois.' },
        { target: '¿Te importa si te tuteo durante la charla?', pt: 'Você se importa se eu te tratar por "tú" durante a conversa?' },
        { target: 'Dígame usted cuál opción prefiere.', pt: 'Diga-me o senhor qual opção prefere.' }
      ],
      exercise: 'Transforme duas frases de "tú" para "usted" ajustando o verbo e os pronomes.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Artigos, gênero e contrações al/del',
      focus: 'Palavras terminadas em -aje são masculinas (el viaje, el mensaje), enquanto -umbre são femininas (la costumbre). Não existem "no" ou "na" em espanhol.',
      examples: [
        { target: 'El mensaje que recibí es muy alentador.', pt: 'A mensagem que recebi é muito animadora.' },
        { target: 'El viaje hacia Madrid duró diez horas.', pt: 'A viagem para Madri durou dez horas.' },
        { target: 'Voy al banco antes de entrar en la oficina.', pt: 'Vou ao banco antes de entrar no escritório.' },
        { target: 'El director del departamento llegará temprano.', pt: 'O diretor do departamento chegará cedo.' },
        { target: 'Tengo la costumbre de caminar cada mañana.', pt: 'Tenho o costume de caminhar toda manhã.' }
      ],
      exercise: 'Crie cinco frases usando "el viaje", "el mensaje", "al", "del" e "en la".'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Horas exatas, meias e minutos',
      focus: 'Use "es la una" no singular e "son las..." a partir das duas. Para minutos que faltam, é comum usar "menos" ou "para las".',
      examples: [
        { target: 'Es la una y media de la tarde.', pt: 'É uma e meia da tarde.' },
        { target: 'La clase empieza a las ocho menos cuarto.', pt: 'A aula começa às sete e quarenta e cinco.' },
        { target: 'Nos vemos a las tres en punto en recepción.', pt: 'Nos vemos às três em ponto na recepção.' },
        { target: 'Faltan diez minutos para las seis.', pt: 'Faltam dez minutos para as seis.' },
        { target: '¿A qué hora cierran las tiendas los sábados?', pt: 'A que horas fecham as lojas aos sábados?' }
      ],
      exercise: 'Leia em voz alta cinco horários diferentes da sua rotina diária usando "y cuarto" e "menos diez".'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana e agenda semanal',
      focus: 'Os dias da semana são masculinos e não usam a preposição "en" antes deles: diga "el lunes" (na segunda) ou "los lunes" (às segundas).',
      examples: [
        { target: 'El lunes tengo una reunión con el equipo financiero.', pt: 'Na segunda-feira tenho uma reunião com a equipe financeira.' },
        { target: 'Los miércoles entreno en el gimnasio por la noche.', pt: 'Às quartas treino na academia à noite.' },
        { target: 'El viernes por la tarde cierro los pendientes.', pt: 'Na sexta à tarde fecho as pendências.' },
        { target: '¿Puedes venir el jueves en lugar del martes?', pt: 'Você pode vir na quinta em vez da terça?' },
        { target: 'El fin de semana prefiero desconectarme del correo.', pt: 'No fim de semana prefiro me desconectar do e-mail.' }
      ],
      exercise: 'Monte sua agenda de segunda a sexta com uma atividade real por dia sem usar "en".'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses, datas e estações do ano',
      focus: 'Em espanhol os meses e as estações se escrevem com letra minúscula. As datas usam "el [número] de [mes]" (exceto "primero" para dia 1 em alguns países).',
      examples: [
        { target: 'El evento anual será el quince de octubre.', pt: 'O evento anual será no dia quinze de outubro.' },
        { target: 'En julio hace bastante frío en el sur.', pt: 'Em julho faz bastante frio no sul.' },
        { target: 'La primavera trae días más largos y luminosos.', pt: 'A primavera traz dias mais longos e iluminados.' },
        { target: 'Mi contrato vence el treinta de noviembre.', pt: 'Meu contrato vence no dia trinta de novembro.' },
        { target: 'Empezamos el segundo ciclo en marzo próximo.', pt: 'Começamos o segundo ciclo em março próximo.' }
      ],
      exercise: 'Escreva cinco datas marcantes do ano por extenso em espanhol.'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Verbos reflexivos da rotina matinal',
      focus: 'Ações que você faz consigo mesmo levam pronome antes do verbo conjugado: "me despierto", "me levanto", "me ducho". Cuidado: "acordarse" significa lembrar-se, não acordar.',
      examples: [
        { target: 'Me despierto a las seis y media sin alarma.', pt: 'Acordo às seis e meia sem despertador.' },
        { target: 'Me levanto rápido para preparar el café.', pt: 'Levanto rápido para preparar o café.' },
        { target: 'Siempre me ducho antes de salir de casa.', pt: 'Sempre tomo banho antes de sair de casa.' },
        { target: 'Ella se viste con ropa cómoda para trabajar.', pt: 'Ela se veste com roupa confortável para trabalhar.' },
        { target: 'No me acuerdo de la contraseña del portal.', pt: 'Não me lembro da senha do portal.' }
      ],
      exercise: 'Descreva seus primeiros cinco passos ao acordar usando verbos reflexivos.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Advérbios de frequência no cotidiano',
      focus: 'Combine "siempre", "casi nunca", "a menudo", "de vez en cuando" e "todos los días" para detalhar hábitos reais sem repetir "mucho".',
      examples: [
        { target: 'A menudo escucho podcasts mientras cocino.', pt: 'Frequentemente ouço podcasts enquanto cozinho.' },
        { target: 'Casi nunca veo televisión durante la semana.', pt: 'Quase nunca vejo televisão durante a semana.' },
        { target: 'De vez en cuando trabajamos desde una cafetería.', pt: 'De vez em quando trabalhamos de uma cafeteria.' },
        { target: 'Leo noticias internacionales todas las mañanas.', pt: 'Leio notícias internacionais todas as manhãs.' },
        { target: 'Siempre reviso el calendario antes de aceptar citas.', pt: 'Sempre reviso a agenda antes de aceitar compromissos.' }
      ],
      exercise: 'Escreva uma frase com cada um dos cinco advérbios de frequência sobre sua rotina.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Falar de planos próximos com ir a',
      focus: 'A construção "ir + a + infinitivo" é a maneira mais natural de expressar planos futuros na fala diária, exatamente como "vou fazer".',
      examples: [
        { target: 'Voy a estudiar treinta minutos antes de dormir.', pt: 'Vou estudar trinta minutos antes de dormir.' },
        { target: 'Vamos a lanzar la nueva versión el próximo mes.', pt: 'Vamos lançar a nova versão no próximo mês.' },
        { target: '¿Qué vas a hacer después del almuerzo?', pt: 'O que você vai fazer depois do almoço?' },
        { target: 'Ellos van a mudarse a otro barrio en enero.', pt: 'Eles vão se mudar para outro bairro em janeiro.' },
        { target: 'Hoy no voy a responder correos fuera de horario.', pt: 'Hoje não vou responder e-mails fora do horário.' }
      ],
      exercise: 'Liste quatro planos concretos para a próxima semana usando "voy a" e "vamos a".'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcar, confirmar e remarcar compromissos',
      focus: 'O verbo "quedar" (combinar encontro) e "posponer" ou "reprogramar" são indispensáveis para organizar agenda sem ambiguidades.',
      examples: [
        { target: '¿Te queda bien si nos reunimos mañana por la mañana?', pt: 'Fica bom para você se nos reunirmos amanhã de manhã?' },
        { target: 'Confirmo nuestra cita para el martes a las cuatro.', pt: 'Confirmo nosso compromisso para terça às quatro.' },
        { target: 'Necesito posponer el encuentro para la otra semana.', pt: 'Preciso adiar o encontro para a outra semana.' },
        { target: '¿Podemos adelantar la llamada media hora?', pt: 'Podemos adiantar a chamada meia hora?' },
        { target: 'Ya te envié la invitación al correo corporativo.', pt: 'Já te enviei o convite para o e-mail corporativo.' }
      ],
      exercise: 'Escreva uma mensagem curta pedindo para remarcar uma reunião de quinta para sexta.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Duração: hace, desde hace e llevar',
      focus: 'Em vez de repetir "hace tres años que...", use também "llevo + tiempo + gerundio", construção muito idiomática e frequente.',
      examples: [
        { target: 'Estudio español desde hace ocho meses.', pt: 'Estudo espanhol há oito meses.' },
        { target: 'Llevo dos horas intentando resolver este fallo.', pt: 'Estou há duas horas tentando resolver esta falha.' },
        { target: 'Hace una semana que terminamos la mudanza.', pt: 'Faz uma semana que terminamos a mudança.' },
        { target: '¿Cuánto tiempo llevas viviendo en esta ciudad?', pt: 'Há quanto tempo você mora nesta cidade?' },
        { target: 'El viaje dura aproximadamente cuatro horas.', pt: 'A viagem dura aproximadamente quatro horas.' }
      ],
      exercise: 'Diga há quanto tempo você pratica três atividades usando "desde hace" e "llevo".'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Clima, temperatura e tempo livre',
      focus: 'Para o clima usa-se principalmente "hacer" (hace frío, hace calor) ou "estar" (está nublado, está lloviendo). Nunca diga "tiene frío" para falar do clima.',
      examples: [
        { target: 'Hoy hace mucho viento cerca de la playa.', pt: 'Hoje venta muito perto da praia.' },
        { target: 'Está lloviendo fuerte, mejor lleva paraguas.', pt: 'Está chovendo forte, melhor levar guarda-chuva.' },
        { target: 'Pronostican treinta grados para este sábado.', pt: 'Preveem trinta graus para este sábado.' },
        { target: 'El cielo está despejado y el aire se siente fresco.', pt: 'O céu está limpo e o ar parece fresco.' },
        { target: 'Si mejora el tiempo, saldremos a correr al parque.', pt: 'Se o tempo melhorar, sairemos para correr no parque.' }
      ],
      exercise: 'Descreva o clima de hoje e o clima típico da sua cidade em quatro frases.'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Feriados, atrasos e desculpas rápidas',
      focus: 'Memorize expressões como "llego tarde", "con retraso" e "se me hizo tarde", que soam muito mais naturais que traduções literais.',
      examples: [
        { target: 'Perdón por la demora, había muchísimo tráfico.', pt: 'Perdão pela demora, havia muitíssimo trânsito.' },
        { target: 'El tren llegó con quince minutos de retraso.', pt: 'O trem chegou com quinze minutos de atraso.' },
        { target: 'Se me hizo tarde porque se cortó la luz.', pt: 'Acabei me atrasando porque acabou a luz.' },
        { target: 'El próximo lunes es festivo nacional aquí.', pt: 'Na próxima segunda é feriado nacional aqui.' },
        { target: 'Aviso con tiempo cuando no puedo asistir.', pt: 'Aviso com antecedência quando não posso comparecer.' }
      ],
      exercise: 'Crie duas mensagens breves avisando um atraso de dez minutos de forma educada.'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e mobiliário essencial',
      focus: 'Vocabulário doméstico muda sutilmente: "salón" ou "sala", "cocina", "habitación" ou "recámara" (quarto), "comedor" (sala de jantar) e "baño".',
      examples: [
        { target: 'La cocina es luminosa y da al patio trasero.', pt: 'A cozinha é iluminada e dá para o quintal.' },
        { target: 'Necesitamos un escritorio más amplio en el estudio.', pt: 'Precisamos de uma escrivaninha mais ampla no escritório.' },
        { target: 'Las llaves suelen quedarse sobre la mesa del comedor.', pt: 'As chaves costumam ficar sobre a mesa da sala de jantar.' },
        { target: 'Mi habitación tiene armario empotrado y balcón.', pt: 'Meu quarto tem guarda-roupa embutido e varanda.' },
        { target: 'El sofá gris ya llegó pero falta armar la estantería.', pt: 'O sofá cinza já chegou, mas falta montar a estante.' }
      ],
      exercise: 'Descreva seu cômodo favorito da casa citando pelo menos quatro móveis ou objetos.'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas e divisão de rotina',
      focus: 'Use "fregar los platos" ou "lavar los platos", "tender la ropa" (estender), "pasar la aspiradora" e "sacar la basura" (tirar o lixo).',
      examples: [
        { target: 'Me toca sacar la basura antes de las nueve.', pt: 'É minha vez de tirar o lixo antes das nove.' },
        { target: 'Ya puse a lavar la ropa de color esta mañana.', pt: 'Já coloquei as roupas coloridas para lavar hoje de manhã.' },
        { target: 'Después de cenar siempre recogemos la cocina juntos.', pt: 'Depois de jantar sempre arrumamos a cozinha juntos.' },
        { target: 'Tengo que pasar la aspiradora en la alfombra.', pt: 'Tenho que passar o aspirador no tapete.' },
        { target: '¿Puedes regar las plantas del balcón hoy?', pt: 'Você pode regar as plantas da varanda hoje?' }
      ],
      exercise: 'Monte uma lista semanal de cinco tarefas domésticas distribuídas entre os dias.'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família nuclear, parentes e estado civil',
      focus: 'Observe termos frequentes: "padres" (pais), "hijos" (filhos), "suegros" (sogros), "cuñado" (cunhado) e "pareja" (companheiro/parceiro).',
      examples: [
        { target: 'Mis padres viven cerca y nos visitan los domingos.', pt: 'Meus pais moram perto e nos visitam aos domingos.' },
        { target: 'Tengo dos hermanos menores y una sobrina muy lista.', pt: 'Tenho dois irmãos mais novos e uma sobrinha muito esperta.' },
        { target: 'Mi pareja y yo adoptamos un perro el año pasado.', pt: 'Meu parceiro e eu adotamos um cachorro no ano passado.' },
        { target: 'Los suegros de Ana celebran sus bodas de plata.', pt: 'Os sogros da Ana celebram suas bodas de prata.' },
        { target: 'Estoy soltero pero muy unido a toda mi familia.', pt: 'Estou solteiro, mas muito unido a toda a minha família.' }
      ],
      exercise: 'Apresente quatro pessoas da sua família dizendo parentesco, cidade e profissão.'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrever personalidade e aparência',
      focus: 'Não confunda "alto" com "largo" (comprido) nem "simpático" com "gracioso" (engraçado). Combine "ser" para traços e "tener" para olhos e cabelo.',
      examples: [
        { target: 'Tiene el pelo rizado, corto y ojos castaños.', pt: 'Tem o cabelo cacheado, curto e olhos castanhos.' },
        { target: 'Es una persona paciente, honesta y muy observadora.', pt: 'É uma pessoa paciente, honesta e muito observadora.' },
        { target: 'Mi jefe suele ser directo pero siempre respetuoso.', pt: 'Meu chefe costuma ser direto, mas sempre respeitoso.' },
        { target: 'Su hermano es bastante gracioso cuando cuenta anécdotas.', pt: 'O irmão dele é bastante engraçado quando conta causos.' },
        { target: 'Lleva gafas oscuras y una chaqueta de cuero marrón.', pt: 'Usa óculos escuros e uma jaqueta de couro marrom.' }
      ],
      exercise: 'Descreva um amigo próximo usando três adjetivos de personalidade e dois traços físicos.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Verbo gustar e preferências pessoais',
      focus: 'O verbo "gustar" concorda com aquilo que agrada: "me gusta el café" (singular), "me gustan los libros" (plural). Nunca diga "yo gusto de".',
      examples: [
        { target: 'Me gusta caminar por el barrio al atardecer.', pt: 'Gosto de caminhar pelo bairro ao entardecer.' },
        { target: 'Nos gustan las películas documentales de historia.', pt: 'Gostamos de filmes documentários de história.' },
        { target: '¿A ti te interesa aprender cocina peruana?', pt: 'Você tem interesse em aprender culinária peruana?' },
        { target: 'A Laura le encanta escuchar música acústica.', pt: 'A Laura adora ouvir música acústica.' },
        { target: 'No me agradan los lugares demasiado ruidosos.', pt: 'Não gosto de lugares barulhentos demais.' }
      ],
      exercise: 'Escreva cinco frases com "me gusta", "me gustan", "me encanta", "me interesa" e "no me agrada".'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convidar, aceitar e recusar com tato',
      focus: 'Em espanhol, "quedar en" ou "te invito" soam calorosos; para recusar sem fechar portas, combine "lo siento" com uma alternativa.',
      examples: [
        { target: '¿Te apetece venir a cenar el sábado a mi casa?', pt: 'Você anima de vir jantar no sábado na minha casa?' },
        { target: 'Me encantaría, ¿llevo el postre o alguna bebida?', pt: 'Eu adoraria, levo a sobremesa ou alguma bebida?' },
        { target: 'Gracias por invitarme, pero tengo un compromiso previo.', pt: 'Obrigado pelo convite, mas tenho um compromisso antes.' },
        { target: 'Lo dejamos para la próxima semana si te viene bien.', pt: 'Deixamos para a próxima semana se ficar bom para você.' },
        { target: 'Te aviso mañana temprano para confirmar los detalles.', pt: 'Te aviso amanhã cedo para confirmar os detalhes.' }
      ],
      exercise: 'Simule um convite e duas respostas diferentes: uma aceitando e outra recusando educadamente.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Moradia, aluguel e vizinhança',
      focus: 'Diferencie "alquiler" ou "renta" (aluguel), "piso/departamento" (apartamento), "fianza/depósito" (caução) e "gastos comunes" (condomínio).',
      examples: [
        { target: 'Busco un apartamento luminoso con dos dormitorios.', pt: 'Procuro um apartamento iluminado com dois quartos.' },
        { target: 'El alquiler incluye agua y los gastos del edificio.', pt: 'O aluguel inclui água e o condomínio do prédio.' },
        { target: 'El casero pidió dos meses de depósito como garantía.', pt: 'O proprietário pediu dois meses de caução como garantia.' },
        { target: 'Los vecinos de arriba son tranquilos y colaboradores.', pt: 'Os vizinhos de cima são tranquilos e colaborativos.' },
        { target: 'La calefacción no funcionaba bien durante el invierno.', pt: 'O aquecedor não funcionava bem durante o inverno.' }
      ],
      exercise: 'Escreva quatro perguntas que você faria ao visitar um apartamento para alugar.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Manutenção e pequenos problemas em casa',
      focus: 'Aprenda a reportar defeitos reais usando "se rompió", "hay una fuga", "no enciende" e "el fontanero/plomero".',
      examples: [
        { target: 'Hay una fuga de agua debajo del fregadero.', pt: 'Há um vazamento de água embaixo da pia da cozinha.' },
        { target: 'La lavadora hace un ruido extraño al centrifugar.', pt: 'A máquina de lavar faz um barulho estranho ao centrifugar.' },
        { target: 'Se quemó la bombilla del pasillo principal.', pt: 'A lâmpada do corredor principal queimou.' },
        { target: 'Necesitamos llamar al electricista antes del viernes.', pt: 'Precisamos chamar o eletricista antes de sexta.' },
        { target: 'La cerradura de la entrada se atasca con frecuencia.', pt: 'A fechadura da entrada emperra com frequência.' }
      ],
      exercise: 'Redija uma mensagem para o proprietário avisando sobre um vazamento e pedindo reparo.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Expressar emoções e reações sinceras',
      focus: 'Dê adeus ao "estoy bien" genérico: use "aliviado", "ilusionado", "agobiado", "orgulloso" e "decepcionado".',
      examples: [
        { target: 'Estoy muy orgulloso del avance que conseguiste.', pt: 'Estou muito orgulhoso do avanço que você conseguiu.' },
        { target: 'Me siento aliviado tras cerrar ese asunto pendiente.', pt: 'Sinto-me aliviado após encerrar esse assunto pendente.' },
        { target: 'Estaba un poco agobiado con tantos plazos juntos.', pt: 'Eu estava um pouco sobrecarregado com tantos prazos juntos.' },
        { target: 'Qué alegría saber que tu familia está recuperada.', pt: 'Que alegria saber que sua família está recuperada.' },
        { target: 'Me decepcionó que nadie avisara sobre el cambio.', pt: 'Fiquei decepcionado que ninguém avisou sobre a mudança.' }
      ],
      exercise: 'Conte uma situação recente usando três estados emocionais distintos.'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Agradecer, parabenizar e desejar o melhor',
      focus: 'Expressões como "enhorabuena", "felicidades", "que te mejores" e "mucho éxito" variam conforme o contexto afetivo ou profissional.',
      examples: [
        { target: '¡Felicidades por tu nuevo puesto en la empresa!', pt: 'Parabéns pelo seu novo cargo na empresa!' },
        { target: 'Te deseo mucho éxito en esta nueva etapa.', pt: 'Desejo muito sucesso nessa nova etapa.' },
        { target: 'Que te mejores pronto y puedas descansar.', pt: 'Que você melhore logo e possa descansar.' },
        { target: 'Agradezco de corazón tu apoyo en todo momento.', pt: 'Agradeço de coração o seu apoio em todo momento.' },
        { target: '¡Enhorabuena por terminar el proyecto a tiempo!', pt: 'Parabéns por concluir o projeto no prazo!' }
      ],
      exercise: 'Escreva três mensagens curtas: um parabéns, um desejo de melhora e um agradecimento.'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pedir no restaurante sem hesitar',
      focus: 'Falsos amigos da mesa: "cubiertos" são talheres, "propina" é gorjeta, "vaso" é copo e "cena" é jantar.',
      examples: [
        { target: 'Una mesa para tres personas cerca de la ventana, por favor.', pt: 'Uma mesa para três pessoas perto da janela, por favor.' },
        { target: '¿Qué plato de la casa nos recomienda hoy?', pt: 'Qual prato da casa você nos recomenda hoje?' },
        { target: 'De entrada queremos pan con tomate y aceitunas.', pt: 'De entrada queremos pão com tomate e azeitonas.' },
        { target: '¿Me trae otro vaso de agua y unos cubiertos limpios?', pt: 'Pode me trazer outro copo de água e talheres limpos?' },
        { target: 'La comida estuvo exquisita, dejamos una buena propina.', pt: 'A comida estava deliciosa, deixamos uma boa gorjeta.' }
      ],
      exercise: 'Monte o roteiro completo de um pedido com entrada, prato principal, bebida e conta.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Restrições alimentares e alergias',
      focus: 'Saber dizer "soy alérgico a", "sin gluten" e "sin lactosa" evita transtornos em viagens e jantares corporativos.',
      examples: [
        { target: 'Soy celíaco, ¿este plato contiene harina de trigo?', pt: 'Sou celíaco, este prato contém farinha de trigo?' },
        { target: 'Prefiero pedir sin mariscos por una alergia grave.', pt: 'Prefiro pedir sem frutos do mar por causa de uma alergia grave.' },
        { target: '¿Tienen leche vegetal para el café con leche?', pt: 'Vocês têm leite vegetal para o café com leite?' },
        { target: 'La salsa no debería llevar nada picante, por favor.', pt: 'O molho não deveria levar nada picante, por favor.' },
        { target: 'Agradezco que me indiquen los ingredientes exactos.', pt: 'Agradeço que me indiquem os ingredientes exatos.' }
      ],
      exercise: 'Crie duas frases explicando restrições alimentares de forma educada para um garçom.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Supermercado, hortifruti e quantidades',
      focus: 'Aprenda unidades práticas: "un kilo de", "medio litro", "una docena de huevos", "una lata" e "una bolsa" (sacola).',
      examples: [
        { target: 'Necesito medio kilo de fresas y cuatro manzanas.', pt: 'Preciso de meio quilo de morangos e quatro maçãs.' },
        { target: 'Lleve una docena de huevos y dos litros de leche.', pt: 'Leve uma dúzia de ovos e dois litros de leite.' },
        { target: '¿En qué pasillo encuentro el aceite de oliva?', pt: 'Em qual corredor encontro o azeite de oliva?' },
        { target: 'Prefiero pagar con bolsa reutilizable que traje de casa.', pt: 'Prefiro pagar usando a sacola reutilizável que trouxe de casa.' },
        { target: 'Fíjate en la fecha de vencimiento antes de comprar.', pt: 'Repare na data de validade antes de comprar.' }
      ],
      exercise: 'Escreva uma lista de compras com oito itens indicando quantidade ou embalagem.'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Comprar roupa, calçado e tamanhos',
      focus: 'Diferencie "talla" (tamanho de roupa), "número" (calçado) e "probador" (provador). "Largo" quer dizer comprido, não largo.',
      examples: [
        { target: '¿Tiene esta camisa en talla mediana y color azul?', pt: 'Você tem esta camisa no tamanho médio e cor azul?' },
        { target: 'Me gustaría probarme estos pantalones en el probador.', pt: 'Gostaria de experimentar esta calça no provador.' },
        { target: 'Me queda un poco larga de las mangas.', pt: 'Ficou um pouco comprida nas mangas.' },
        { target: 'Estos zapatos son cómodos pero muy estrechos adelante.', pt: 'Estes sapatos são confortáveis, mas muito estreitos na frente.' },
        { target: '¿Cuál es el plazo para cambios o devoluciones?', pt: 'Qual é o prazo para trocas ou devoluções?' }
      ],
      exercise: 'Descreva uma compra de roupa explicando cor, tamanho e ajuste.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, descontos e comparação de valor',
      focus: 'Use "caro/barato", "en oferta", "merece la pena" e "demasiado". Atenção: nunca diga "está más caro de que" — use "más caro que".',
      examples: [
        { target: '¿Cuánto cuesta este modelo con el descuento incluido?', pt: 'Quanto custa este modelo com o desconto incluído?' },
        { target: 'La segunda opción es más económica que la primera.', pt: 'A segunda opção é mais econômica que a primeira.' },
        { target: 'Este abrigo está en oferta hasta el domingo.', pt: 'Este casaco está em promoção até domingo.' },
        { target: 'No merece la pena pagar tanto por el envío urgente.', pt: 'Não vale a pena pagar tanto pelo frete urgente.' },
        { target: 'Me parece un precio justo para la calidad ofrecida.', pt: 'Me parece um preço justo pela qualidade oferecida.' }
      ],
      exercise: 'Compare dois produtos ou planos usando "más... que", "menos... que" e "merece la pena".'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Meios de pagamento e faturas',
      focus: 'Conheça termos práticos: "efectivo" (dinheiro vivo), "tarjeta de débito/crédito", "recibo", "factura" (nota fiscal) e "cambio" (troco).',
      examples: [
        { target: '¿Aceptan transferencia o solo pago en efectivo?', pt: 'Vocês aceitam transferência ou só pagamento em dinheiro?' },
        { target: 'Aquí tiene un billete de cincuenta, me guarda el cambio.', pt: 'Aqui está uma nota de cinquenta, fique com o troco.' },
        { target: 'Necesito factura con el número fiscal de la empresa.', pt: 'Preciso de nota fiscal com o número fiscal da empresa.' },
        { target: 'El terminal rechazó la tarjeta, voy a intentar otra.', pt: 'A maquininha recusou o cartão, vou tentar outro.' },
        { target: '¿Pueden enviarme el comprobante por correo electrónico?', pt: 'Podem me enviar o comprovante por e-mail?' }
      ],
      exercise: 'Pratique pedir a conta e solicitar nota fiscal em nome da sua empresa.'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Trocas, devoluções e reclamações',
      focus: 'Mantenha tom firme e objetivo com "producto defectuoso", "reembolso", "garantía" e "no corresponde a la descripción".',
      examples: [
        { target: 'Compré estos auriculares ayer pero uno no suena.', pt: 'Comprei estes fones ontem, mas um não sai som.' },
        { target: 'Conservo el ticket original y el empaque completo.', pt: 'Guardei o cupom original e a embalagem completa.' },
        { target: 'Prefiero un reembolso al mismo método de pago.', pt: 'Prefiro um reembolso no mesmo método de pagamento.' },
        { target: 'El artículo llegó dañado durante el transporte.', pt: 'O item chegou danificado durante o transporte.' },
        { target: 'Quisiera abrir una solicitud formal de garantía.', pt: 'Gostaria de abrir uma solicitação formal de garantia.' }
      ],
      exercise: 'Escreva um parágrafo reclamando de um pedido que veio com defeito e pedindo troca.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras online e rastreamento de entregas',
      focus: 'Termos recorrentes em e-commerce: "carrito", "envío gratuito", "código de seguimiento" e "paquete en reparto".',
      examples: [
        { target: 'Agregué los tres productos al carrito pero el cupón falla.', pt: 'Adicionei os três produtos ao carrinho, mas o cupom falha.' },
        { target: '¿El envío gratuito aplica también a ciudades del interior?', pt: 'O frete grátis vale também para cidades do interior?' },
        { target: 'El código de seguimiento indica que sale hoy a reparto.', pt: 'O código de rastreio indica que sai hoje para entrega.' },
        { target: 'Si no estoy en casa, déjenlo en portería por favor.', pt: 'Se eu não estiver em casa, deixe na portaria, por favor.' },
        { target: 'Revisé la reseña de otros compradores antes de decidir.', pt: 'Revisei a avaliação de outros compradores antes de decidir.' }
      ],
      exercise: 'Redija uma mensagem para o suporte perguntando o status de um pacote atrasado.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, câmbio e conta internacional',
      focus: 'Distinga "tipo de cambio" (cotação), "comisión" (taxa), "saldo", "ahorros" (poupança) e "cajero automático".',
      examples: [
        { target: 'Necesito saber cuál es el tipo de cambio actual.', pt: 'Preciso saber qual é a cotação atual.' },
        { target: 'El cajero automático cobró una comisión muy alta.', pt: 'O caixa eletrônico cobrou uma taxa muito alta.' },
        { target: 'Prefiero transferir dólares mediante una cuenta global.', pt: 'Prefiro transferir dólares por meio de uma conta global.' },
        { target: 'Verifiqué mi saldo y aún no se acredita el pago.', pt: 'Verifiquei meu saldo e o pagamento ainda não caiu.' },
        { target: 'Conviene separar los ahorros en otra cuenta distinta.', pt: 'Convém separar a poupança em outra conta diferente.' }
      ],
      exercise: 'Explique em três frases como você prefere receber ou pagar em moeda estrangeira.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Orçamento mensal e educação financeira',
      focus: 'Use "presupuesto" (orçamento), "gastos fijos", "ingresos", "invertir" e "deuda" para falar de finanças pessoais com precisão.',
      examples: [
        { target: 'Cada mes reviso mis ingresos y gastos fijos.', pt: 'Todo mês reviso minhas receitas e despesas fixas.' },
        { target: 'Anoté todos los pagos en un presupuesto sencillo.', pt: 'Anotei todos os pagamentos em um orçamento simples.' },
        { target: 'Evito endeudarme con intereses elevados de tarjeta.', pt: 'Evito me endividar com juros altos de cartão.' },
        { target: 'Nuestro objetivo es ahorrar el veinte por ciento mensual.', pt: 'Nosso objetivo é economizar vinte por cento ao mês.' },
        { target: 'Antes de invertir, armé un fondo para emergencias.', pt: 'Antes de investir, montei uma reserva de emergência.' }
      ],
      exercise: 'Resumo financeiro pessoal: escreva quatro frases sobre metas de gasto e economia.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedir e dar direções na rua',
      focus: 'Use "sigue recto", "gira a la derecha", "cruza la avenida" e "en la esquina". "Cuadra" é quarteirão na América Latina; "manzana" na Espanha.',
      examples: [
        { target: 'Siga recto dos cuadras y gire a la izquierda.', pt: 'Siga reto dois quarteirões e vire à esquerda.' },
        { target: 'La farmacia está justo frente al semáforo principal.', pt: 'A farmácia fica bem em frente ao semáforo principal.' },
        { target: 'Cruce la plaza y tome la calle peatonal del fondo.', pt: 'Atravesse a praça e pegue a rua de pedestres ao fundo.' },
        { target: '¿Queda lejos para ir caminando desde aquí?', pt: 'Fica longe para ir caminhando daqui?' },
        { target: 'En la esquina verá un edificio moderno de cristal.', pt: 'Na esquina você verá um prédio moderno de vidro.' }
      ],
      exercise: 'Explique o caminho da sua casa até a padaria ou estação mais próxima em quatro frases.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Metrô, ônibus e bilhetes',
      focus: 'Diferencie "parada" (ponto), "estación", "andén" (plataforma), "transbordo" (baldeação) e "ida y vuelta".',
      examples: [
        { target: '¿En qué estación debo hacer transbordo a la línea verde?', pt: 'Em qual estação devo fazer baldeação para a linha verde?' },
        { target: 'Compre un billete de ida y vuelta para ahorrar tiempo.', pt: 'Compre um bilhete de ida e volta para economizar tempo.' },
        { target: 'El último autobús sale del terminal a las once.', pt: 'O último ônibus sai do terminal às onze.' },
        { target: 'Esperamos diez minutos en el andén equivocado.', pt: 'Esperamos dez minutos na plataforma errada.' },
        { target: 'Puede recargar la tarjeta en la máquina automática.', pt: 'Pode recarregar o cartão na máquina automática.' }
      ],
      exercise: 'Simule perguntar a um fiscal qual linha pegar e onde descer.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Táxi, carro por aplicativo e trânsito',
      focus: 'Aprenda a orientar motoristas com "déjeme aquí", "tome la autopista" e "hay un atasco / embotellamiento".',
      examples: [
        { target: '¿Me puede dejar junto a la entrada lateral del hotel?', pt: 'Pode me deixar junto à entrada lateral do hotel?' },
        { target: 'Hay un atasco enorme cerca del puente norte.', pt: 'Há um congestionamento enorme perto da ponte norte.' },
        { target: 'El conductor confirmó el destino por la aplicación.', pt: 'O motorista confirmou o destino pelo aplicativo.' },
        { target: 'Prefiero ir por la autopista aunque tenga peaje.', pt: 'Prefiro ir pela rodovia mesmo que tenha pedágio.' },
        { target: '¿El taxi lleva taxímetro o es tarifa fija al aeropuerto?', pt: 'O táxi tem taxímetro ou é tarifa fixa para o aeroporto?' }
      ],
      exercise: 'Crie três frases rápidas para falar com um motorista ao embarcar e ao chegar.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Aeroporto, check-in e bagagem',
      focus: 'Memorize "tarjeta de embarque", "equipaje de mano", "facturar la maleta" (despachar) e "puerta de embarque".',
      examples: [
        { target: 'Quiero facturar una maleta de veinte kilos.', pt: 'Quero despachar uma mala de vinte quilos.' },
        { target: 'Mi equipaje de mano cabe perfectamente en el compartimiento.', pt: 'Minha bagagem de mão cabe perfeitamente no compartimento.' },
        { target: '¿A qué hora comienza el embarque del vuelo doscientos?', pt: 'A que horas começa o embarque do voo duzentos?' },
        { target: 'Lleve el pasaporte y la tarjeta de embarque listos.', pt: 'Leve o passaporte e o cartão de embarque prontos.' },
        { target: 'El panel cambió nuestra salida a la puerta catorce.', pt: 'O painel mudou nossa saída para o portão catorze.' }
      ],
      exercise: 'Monte um pequeno diálogo no balcão de check-in pedindo assento na janela.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Imigração e alfândega com tranquilidade',
      focus: 'Responda com frases curtas e diretas: motivo da viagem, tempo de estadia, endereço do hotel e passagem de retorno.',
      examples: [
        { target: 'Viajo por turismo y asistiré a una conferencia laboral.', pt: 'Viajo a turismo e participarei de uma conferência profissional.' },
        { target: 'Me quedaré exactamente diez días en el país.', pt: 'Vou ficar exatamente dez dias no país.' },
        { target: 'Aquí tengo la reserva del hotel y el boleto de vuelta.', pt: 'Aqui tenho a reserva do hotel e a passagem de volta.' },
        { target: 'No traigo productos restringidos ni exceso de efectivo.', pt: 'Não trago produtos restritos nem excesso de dinheiro em espécie.' },
        { target: 'Es la primera vez que visito esta región.', pt: 'É a primeira vez que visito esta região.' }
      ],
      exercise: 'Pratique responder às quatro perguntas clássicas de imigração em voz alta.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Check-in e serviços no hotel',
      focus: 'Use "reserva a nombre de", "desayuno incluido", "clave del wifi" e "consigna" (guarda-volumes) para ganhar autonomia.',
      examples: [
        { target: 'Tengo una reserva confirmada a nombre de Diego Silva.', pt: 'Tenho uma reserva confirmada em nome de Diego Silva.' },
        { target: '¿El desayuno está incluido en la tarifa diaria?', pt: 'O café da manhã está incluído na diária?' },
        { target: '¿Podrían guardarme la maleta hasta las seis de la tarde?', pt: 'Poderiam guardar minha mala até as seis da tarde?' },
        { target: 'El aire acondicionado de la habitación no enfría bien.', pt: 'O ar-condicionado do quarto não gela bem.' },
        { target: '¿A qué hora debemos entregar la llave al hacer salida?', pt: 'A que horas devemos entregar a chave ao fazer checkout?' }
      ],
      exercise: 'Escreva três perguntas para fazer na recepção ao chegar a um hotel.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Alugar carro e dirigir no exterior',
      focus: 'Termos úteis: "licencia de conducir", "seguro a todo riesgo", "depósito lleno" e "devolución del vehículo".',
      examples: [
        { target: 'Necesito un coche compacto con transmisión automática.', pt: 'Preciso de um carro compacto com câmbio automático.' },
        { target: 'Incluyan el seguro contra terceros y asistencia en ruta.', pt: 'Incluam o seguro contra terceiros e assistência na estrada.' },
        { target: 'Debemos devolver el vehículo con el tanque lleno.', pt: 'Devemos devolver o veículo com o tanque cheio.' },
        { target: 'Revisé la carrocería y tomé fotos antes de salir.', pt: 'Revisei a lataria e tirei fotos antes de sair.' },
        { target: '¿Dónde queda la gasolinera más cercana al aeropuerto?', pt: 'Onde fica o posto de gasolina mais próximo do aeroporto?' }
      ],
      exercise: 'Liste três cuidados obrigatórios antes de retirar um carro alugado, em espanhol.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Atrações turísticas e passeios guiados',
      focus: 'Peça dicas reais fugindo do básico com "entradas", "horario de visita", "recorrido a pie" e "barrio histórico".',
      examples: [
        { target: '¿Recomienda comprar las entradas en línea con antelación?', pt: 'Você recomenda comprar os ingressos online com antecedência?' },
        { target: 'El recorrido a pie por el casco antiguo dura dos horas.', pt: 'O passeio a pé pelo centro histórico dura duas horas.' },
        { target: 'Los lunes el museo permanece cerrado por mantenimiento.', pt: 'Às segundas o museu permanece fechado para manutenção.' },
        { target: 'Buscamos un mirador tranquilo para ver el atardecer.', pt: 'Procuramos um mirante tranquilo para ver o pôr do sol.' },
        { target: 'La guía local explicó la arquitectura de forma amena.', pt: 'A guia local explicou a arquitetura de forma envolvente.' }
      ],
      exercise: 'Monte um mini-roteiro de um dia em uma cidade que você deseja conhecer.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Bagagem extraviada e atraso de voo',
      focus: 'Situações de pressão exigem vocabulário preciso: "vuelo cancelado", "conexión perdida", "mostrador de atención" e "equipaje demorado".',
      examples: [
        { target: 'Mi maleta no apareció en la cinta transportadora.', pt: 'Minha mala não apareceu na esteira.' },
        { target: 'Perdí la conexión porque el primer vuelo salió tarde.', pt: 'Perdi a conexão porque o primeiro voo saiu tarde.' },
        { target: '¿La aerolínea cubre el alojamiento hasta mañana?', pt: 'A companhia aérea cobre a hospedagem até amanhã?' },
        { target: 'Necesito una constancia escrita del retraso para mi seguro.', pt: 'Preciso de uma declaração escrita do atraso para o meu seguro.' },
        { target: 'Ya completé el formulario de reclamo con mi etiqueta.', pt: 'Já preenchi o formulário de reclamação com minha etiqueta.' }
      ],
      exercise: 'Redija uma solicitação clara ao balcão da companhia aérea sobre uma mala atrasada.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Dicas de segurança e mobilidade urbana',
      focus: 'Saber perguntar sobre zonas seguras à noite, transporte confiável e cuidados básicos traz confiança em qualquer país.',
      examples: [
        { target: '¿Es recomendable volver caminando por esta zona de noche?', pt: 'É recomendável voltar caminhando por esta área à noite?' },
        { target: 'Guarda los documentos importantes en una copia digital.', pt: 'Guarde os documentos importantes em uma cópia digital.' },
        { target: 'En horas pico conviene salir con media hora de margen.', pt: 'No horário de pico convém sair com meia hora de folga.' },
        { target: 'Utiliza solo aplicaciones oficiales al pedir transporte.', pt: 'Use apenas aplicativos oficiais ao pedir transporte.' },
        { target: 'La ciclovía cruza toda la avenida principal.', pt: 'A ciclovia cruza toda a avenida principal.' }
      ],
      exercise: 'Escreva três orientações úteis para um viajante brasileiro que chega à cidade.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e descrever dor',
      focus: 'O verbo "doler" funciona como "gustar": "me duele la cabeza" (singular), "me duelen los pies" (plural).',
      examples: [
        { target: 'Me duele mucho la espalda baja desde ayer.', pt: 'Estou com muita dor na lombar desde ontem.' },
        { target: 'Me duelen los ojos después de tantas horas en pantalla.', pt: 'Meus olhos doem depois de tantas horas na tela.' },
        { target: 'Tengo una molestia leve en el hombro derecho.', pt: 'Tenho um incômodo leve no ombro direito.' },
        { target: 'Se me torció el tobillo al bajar las escaleras.', pt: 'Torci o tornozelo ao descer as escadas.' },
        { target: 'No siento fuerza en la muñeca desde la caída.', pt: 'Não sinto força no pulso desde a queda.' }
      ],
      exercise: 'Crie cinco frases usando "me duele", "me duelen", "molestia" e "desde ayer".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sintomas comuns na consulta médica',
      focus: 'Relate início, intensidade e frequência com "fiebre", "mareo", "tos seca", "dolor de garganta" e "escalofríos".',
      examples: [
        { target: 'Tengo fiebre leve y tos seca desde el martes.', pt: 'Estou com febre leve e tosse seca desde terça.' },
        { target: 'Siento mareos cada vez que me pongo de pie rápido.', pt: 'Sinto tontura toda vez que me levanto rápido.' },
        { target: 'Me cuesta tragar por el dolor de garganta.', pt: 'Estou com dificuldade para engolir pela dor de garganta.' },
        { target: 'Pasé toda la noche con escalofríos y cansancio.', pt: 'Passei a noite inteira com calafrios e cansaço.' },
        { target: 'El médico auscultó mis pulmones y pidió análisis.', pt: 'O médico auscultou meus pulmões e pediu exames.' }
      ],
      exercise: 'Descreva um quadro gripal completo em quatro frases como se estivesse no consultório.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Farmácia, receitas e posologia',
      focus: 'Em espanhol, receita médica é "receta" (mesma palavra de receita culinária) e remédio pode ser "medicamento" ou "pastilla".',
      examples: [
        { target: '¿Necesito receta médica para comprar este antibiótico?', pt: 'Preciso de receita médica para comprar este antibiótico?' },
        { target: 'Debe tomar una pastilla cada ocho horas con agua.', pt: 'Deve tomar um comprimido a cada oito horas com água.' },
        { target: '¿Tiene algún analgésico sin efecto sedante?', pt: 'Você tem algum analgésico sem efeito sedativo?' },
        { target: 'Aplicar la crema sobre la piel limpia dos veces diarias.', pt: 'Aplicar o creme sobre a pele limpa duas vezes ao dia.' },
        { target: 'Guarde el jarabe en un lugar fresco y oscuro.', pt: 'Guarde o xarope em um lugar fresco e escuro.' }
      ],
      exercise: 'Simule pedir um remédio na farmácia e confirmar a dose exata com o farmacêutico.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Seguro viagem e atendimento de emergência',
      focus: 'Tenha prontos termos como "póliza de seguro", "número de emergencia", "ambulancia", "urgencias" e "reembolso médico".',
      examples: [
        { target: 'Necesito ir a urgencias porque el dolor empeoró.', pt: 'Preciso ir ao pronto-socorro porque a dor piorou.' },
        { target: 'Mi póliza de seguro cubre atención hospitalaria internacional.', pt: 'Minha apólice de seguro cobre atendimento hospitalar internacional.' },
        { target: 'Llame a una ambulancia inmediatamente, por favor.', pt: 'Chame uma ambulância imediatamente, por favor.' },
        { target: 'Guarde todas las facturas clínicas para solicitar el reembolso.', pt: 'Guarde todas as notas clínicas para pedir o reembolso.' },
        { target: 'El hospital más cercano tiene guardia las veinticuatro horas.', pt: 'O hospital mais próximo tem plantão vinte e quatro horas.' }
      ],
      exercise: 'Escreva um roteiro curto para acionar a central do seu seguro viagem por telefone.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, energia e gestão do estresse',
      focus: 'Fale sobre equilíbrio pessoal com "descanso", "agotamiento", "desconectarse" e "establecer límites".',
      examples: [
        { target: 'Dormir siete horas continuas cambió mi concentración.', pt: 'Dormir sete horas contínuas mudou minha concentração.' },
        { target: 'Siento agotamiento mental cuando encadeno demasiadas llamadas.', pt: 'Sinto esgotamento mental quando encadeio reuniões demais.' },
        { target: 'Hacer pausas cortas reduce el estrés de la jornada.', pt: 'Fazer pausas curtas reduz o estresse da jornada.' },
        { target: 'Apago las notificaciones del móvil una hora antes de dormir.', pt: 'Desligo as notificações do celular uma hora antes de dormir.' },
        { target: 'Necesito establecer límites claros entre casa y trabajo.', pt: 'Preciso estabelecer limites claros entre casa e trabalho.' }
      ],
      exercise: 'Escreva três hábitos práticos que melhoram sua energia durante a semana.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Exercícios físicos e alimentação saudável',
      focus: 'Vocabulário direto para conversar com amigos e colegas: "entrenamiento", "estirar", "hidratarse", "constancia" e "equilibrio".',
      examples: [
        { target: 'Intento entrenar fuerza tres veces por semana.', pt: 'Tento treinar força três vezes por semana.' },
        { target: 'No te olvides de estirar bien después de correr.', pt: 'Não se esqueça de alongar bem depois de correr.' },
        { target: 'Hidratarse durante el día mejora el rendimiento físico.', pt: 'Hidratar-se durante o dia melhora o rendimento físico.' },
        { target: 'Prefiero comidas caseras con verduras frescas y proteína.', pt: 'Prefiro refeições caseiras com legumes frescos e proteína.' },
        { target: 'La constancia importa mucho más que la perfección.', pt: 'A constância importa muito mais que a perfeição.' }
      ],
      exercise: 'Descreva sua rotina atual ou ideal de saúde em quatro frases.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Consulta odontológica e cuidados básicos',
      focus: 'Termos práticos: "muela" (dente molar), "encía" (gengiva), "empaste" (obturação), "limpieza dental" e "sensibilidad".',
      examples: [
        { target: 'Pido turno para una limpieza dental preventiva.', pt: 'Peço um horário para uma limpeza dental preventiva.' },
        { target: 'Siento sensibilidad en una muela al beber algo frío.', pt: 'Sinto sensibilidade em um molar ao beber algo gelado.' },
        { target: 'El dentista revisó el empaste anterior y está firme.', pt: 'O dentista revisou a obturação anterior e está firme.' },
        { target: 'Mis encías sangran un poco al usar el hilo dental.', pt: 'Minhas gengivas sangram um pouco ao usar fio dental.' },
        { target: 'La próxima revisión quedó fijada para dentro de seis meses.', pt: 'A próxima revisão ficou marcada para daqui a seis meses.' }
      ],
      exercise: 'Escreva uma mensagem pedindo encaixe rápido em um dentista.'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Perda de documentos ou cartão bloqueado',
      focus: 'Em emergências burocráticas, use "denuncia policial", "bloquear la tarjeta", "extravío" e "embajada o consulado".',
      examples: [
        { target: 'Perdí la cartera y necesito bloquear mi tarjeta ya.', pt: 'Perdi a carteira e preciso bloquear meu cartão agora.' },
        { target: 'Debo levantar una denuncia por el extravío del documento.', pt: 'Devo registrar um boletim pelo extravio do documento.' },
        { target: 'El consulado emite un permiso provisional de regreso.', pt: 'O consulado emite uma autorização provisória de retorno.' },
        { target: 'Por suerte tenía respaldada una foto de mi pasaporte.', pt: 'Por sorte eu tinha salva uma foto do meu passaporte.' },
        { target: '¿Cuál es el horario de atención de la comisaría central?', pt: 'Qual é o horário de atendimento da delegacia central?' }
      ],
      exercise: 'Monte o passo a passo de três ações ao perceber a perda do passaporte no exterior.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Queda de energia, internet ou aparelho',
      focus: 'Imprevistos técnicos acontecem no trabalho remoto: aprenda a comunicar rápido e sem pânico.',
      examples: [
        { target: 'Se cortó la electricidad en toda mi cuadra ahora mismo.', pt: 'Acabou a energia no meu quarteirão inteiro agora mesmo.' },
        { target: 'El enrutador no responde, me conectaré desde el móvil.', pt: 'O roteador não responde, vou me conectar pelo celular.' },
        { target: 'La pantalla del portátil quedó completamente en negro.', pt: 'A tela do notebook ficou completamente preta.' },
        { target: 'En cuanto vuelva la red les envío el archivo pendiente.', pt: 'Assim que a internet voltar eu envio o arquivo pendente.' },
        { target: 'Reinicié el equipo pero sigue sin detectar el micrófono.', pt: 'Reiniciei o equipamento, mas segue sem detectar o microfone.' }
      ],
      exercise: 'Redija um aviso de duas linhas para sua equipe caso a internet caia antes de uma call.'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Pedir ajuda e manter a calma em imprevistos',
      focus: 'Combine cortesia, clareza e ação imediata ao solicitar orientação de terceiros.',
      examples: [
        { target: 'Disculpe, tengo un inconveniente y necesito orientación urgente.', pt: 'Desculpe, estou com um inconveniente e preciso de orientação urgente.' },
        { target: '¿Podría indicarme a quién dirigirme en este caso?', pt: 'Poderia me indicar a quem me dirigir neste caso?' },
        { target: 'Agradezco su calma, resolvamos esto paso por paso.', pt: 'Agradeço sua calma, vamos resolver isso passo a passo.' },
        { target: 'Prefiero confirmar la información por escrito antes de actuar.', pt: 'Prefiro confirmar a informação por escrito antes de agir.' },
        { target: 'Todo salió bien gracias a su rápida intervención.', pt: 'Deu tudo certo graças à sua rápida intervenção.' }
      ],
      exercise: 'Pratique pedir ajuda com firmeza e educação em um cenário inesperado.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Estratégias práticas para aprender idiomas',
      focus: 'Verbos úteis: "repasar" (revisar), "apuntar" (anotar), "practicar en voz alta", "equivocarse" e "dominar".',
      examples: [
        { target: 'Prefiero repasar veinte minutos diarios que estudiar solo los domingos.', pt: 'Prefiro revisar vinte minutos por dia a estudar só aos domingos.' },
        { target: 'Apunto las frases útiles en un cuaderno digital.', pt: 'Anoto as frases úteis em um caderno digital.' },
        { target: 'No tengo miedo de equivocarme al hablar con nativos.', pt: 'Não tenho medo de errar ao falar com nativos.' },
        { target: 'Escuchar audios reales afinó mucho mi comprensión.', pt: 'Ouvir áudios reais afinou muito minha compreensão.' },
        { target: 'Poco a poco voy ganando soltura en conversaciones largas.', pt: 'Aos poucos vou ganhando desenvoltura em conversas longas.' }
      ],
      exercise: 'Escreva três técnicas de estudo que realmente funcionam para você.'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Cursos online, certificados e aulas ao vivo',
      focus: 'Domine termos acadêmicos modernos: "asignatura" (matéria), "módulo", "tarea", "fecha límite" e "certificación".',
      examples: [
        { target: 'El curso incluye clases grabadas y sesiones prácticas semanales.', pt: 'O curso inclui aulas gravadas e sessões práticas semanais.' },
        { target: 'La fecha límite para subir el trabajo final es el viernes.', pt: 'O prazo final para enviar o trabalho final é sexta.' },
        { target: 'Aprobé la evaluación con noventa y dos por ciento.', pt: 'Passei na avaliação com noventa e dois por cento.' },
        { target: 'Este certificado valida mis conocimientos ante clientes externos.', pt: 'Este certificado valida meus conhecimentos diante de clientes externos.' },
        { target: 'El tutor respondió todas mis dudas en el foro.', pt: 'O tutor respondeu todas as minhas dúvidas no fórum.' }
      ],
      exercise: 'Descreva um curso que você concluiu recentemente citando duração e aprendizado principal.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, celular e arquivos no dia a dia',
      focus: 'Cuidado com falsos amigos digitais: "borrar" significa apagar/deletar, "carpeta" é pasta, "ratón" é mouse e "pantalla" é tela.',
      examples: [
        { target: 'Guarda los documentos dentro de la carpeta compartida.', pt: 'Salve os documentos dentro da pasta compartilhada.' },
        { target: 'Cuidado para no borrar la versión original del informe.', pt: 'Cuidado para não apagar a versão original do relatório.' },
        { target: 'Mi portátil se quedó sin batería durante la descarga.', pt: 'Meu notebook ficou sem bateria durante o download.' },
        { target: 'Actualiza la pantalla para ver los cambios recientes.', pt: 'Atualize a tela para ver as mudanças recentes.' },
        { target: 'El archivo adjunto pesa demasiado para este servidor.', pt: 'O arquivo anexo pesa demais para este servidor.' }
      ],
      exercise: 'Use "carpeta", "borrar", "pantalla", "descarga" e "archivo adjunto" em uma frase cada.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Reuniões por vídeo e microfones',
      focus: 'Evite pausas constrangedoras sabendo dizer "estás silenciado", "compartir pantalla", "se congela la imagen" e "retomemos".',
      examples: [
        { target: 'Creo que estás silenciado, no te escuchamos todavía.', pt: 'Acho que você está no mudo, ainda não te ouvimos.' },
        { target: 'Voy a compartir pantalla para mostrar el prototipo.', pt: 'Vou compartilhar a tela para mostrar o protótipo.' },
        { target: 'Tu imagen se congela por momentos, prueba apagar la cámara.', pt: 'Sua imagem congela às vezes, tente desligar a câmera.' },
        { target: '¿Les molesta si grabo la sesión para compartir el resumen?', pt: 'Vocês se incomodam se eu gravar a sessão para compartilhar o resumo?' },
        { target: 'Retomemos el segundo punto donde nos quedamos.', pt: 'Vamos retomar o segundo ponto onde paramos.' }
      ],
      exercise: 'Pratique quatro falas de abertura e controle técnico para uma videochamada.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança digital, senhas e golpes',
      focus: 'Vocabulário essencial: "estafa" (golpe), "contraseña segura", "verificación en dos pasos", "enlace sospechoso" e "respaldo".',
      examples: [
        { target: 'Nunca abras un enlace sospechoso enviado por desconocidos.', pt: 'Nunca abra um link suspeito enviado por desconhecidos.' },
        { target: 'Activé la verificación en dos pasos en todas mis cuentas.', pt: 'Ativei a verificação em duas etapas em todas as minhas contas.' },
        { target: 'Ese correo urgente tiene todas las señales de una estafa.', pt: 'Esse e-mail urgente tem todos os sinais de um golpe.' },
        { target: 'Hago un respaldo automático en la nube cada domingo.', pt: 'Faço um backup automático na nuvem todo domingo.' },
        { target: 'Utiliza un gestor para crear contraseñas únicas y robustas.', pt: 'Use um gerenciador para criar senhas únicas e fortes.' }
      ],
      exercise: 'Liste três cuidados básicos de segurança digital em espanhol.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais, conteúdo e portfólio online',
      focus: 'Termos atuais: "alcance", "seguidores", "publicación", "enlace en el perfil" e "comunidad".',
      examples: [
        { target: 'Publico un resumen práctico cada martes en LinkedIn.', pt: 'Publico um resumo prático toda terça no LinkedIn.' },
        { target: 'El video corto tuvo un alcance orgánico inesperado.', pt: 'O vídeo curto teve um alcance orgânico inesperado.' },
        { target: 'Actualicé el enlace de mi portafolio en la biografía.', pt: 'Atualizei o link do meu portfólio na bio.' },
        { target: 'Escuchar los comentarios ayuda a construir comunidad real.', pt: 'Ouvir os comentários ajuda a construir uma comunidade real.' },
        { target: 'Prefiero contenido útil antes que mensajes promocionales vacíos.', pt: 'Prefiro conteúdo útil antes de mensagens promocionais vazias.' }
      ],
      exercise: 'Escreva uma legenda profissional curta para divulgar um projeto no LinkedIn.'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e automação prática',
      focus: 'Fale com naturalidade sobre "herramientas de IA", "automatizar tareas", "instrucción clara", "revisión humana" e "flujo de trabajo".',
      examples: [
        { target: 'Uso herramientas de inteligencia artificial para resumir reuniones largas.', pt: 'Uso ferramentas de inteligência artificial para resumir reuniões longas.' },
        { target: 'Automatizamos el envío de recordatorios para ahorrar tiempo.', pt: 'Automatizamos o envio de lembretes para economizar tempo.' },
        { target: 'Una instrucción clara genera respuestas mucho más precisas.', pt: 'Uma instrução clara gera respostas muito mais precisas.' },
        { target: 'La revisión humana sigue siendo indispensable antes de publicar.', pt: 'A revisão humana continua indispensável antes de publicar.' },
        { target: 'Integrar estas utilidades aceleró todo nuestro flujo de trabajo.', pt: 'Integrar esses utilitários acelerou todo o nosso fluxo de trabalho.' }
      ],
      exercise: 'Explique como você usa uma ferramenta digital para economizar tempo na semana.'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Dados, planilhas e indicadores simples',
      focus: 'Use "hoja de cálculo" (planilha), "fila", "columna", "gráfico", "métrica" e "comparación mensual".',
      examples: [
        { target: 'Exporté los resultados a una hoja de cálculo ordenada.', pt: 'Exportei os resultados para uma planilha organizada.' },
        { target: 'La segunda columna muestra el crecimiento respecto al mes previo.', pt: 'A segunda coluna mostra o crescimento em relação ao mês anterior.' },
        { target: 'Este gráfico resume las ventas por cada región.', pt: 'Este gráfico resume as vendas por cada região.' },
        { target: 'Definimos tres métricas claras para evaluar la campaña.', pt: 'Definimos três métricas claras para avaliar a campanha.' },
        { target: 'Revisa las fórmulas de la última fila antes de cerrar.', pt: 'Revise as fórmulas da última linha antes de fechar.' }
      ],
      exercise: 'Descreva um resultado simples de trabalho citando uma métrica e uma comparação.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e abertura de chamados',
      focus: 'Reporte erros de modo reproduzível: passos feitos, erro exibido, captura de tela e impacto no trabalho.',
      examples: [
        { target: 'Abrí un ticket de soporte con la captura del error.', pt: 'Abri um chamado de suporte com a captura do erro.' },
        { target: 'El fallo ocurre únicamente al subir archivos mayores de diez megas.', pt: 'A falha ocorre apenas ao enviar arquivos maiores que dez megas.' },
        { target: 'Probé en otro navegador pero el botón sigue bloqueado.', pt: 'Testei em outro navegador, mas o botão continua bloqueado.' },
        { target: '¿Tienen un plazo estimado para restablecer el servicio?', pt: 'Vocês têm um prazo estimado para restabelecer o serviço?' },
        { target: 'Agradezco su seguimiento hasta confirmar la solución.', pt: 'Agradeço o acompanhamento até confirmar a solução.' }
      ],
      exercise: 'Redija um chamado técnico breve informando um bug e como reproduzi-lo.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'E-mail formal versus mensagem instantânea',
      focus: 'No e-mail use assunto claro, saudação e despedida formal; no chat prefira frases breves, listas e próximos passos diretos.',
      examples: [
        { target: 'Estimada Carolina, le adjunto el informe solicitado ayer.', pt: 'Prezada Carolina, anexo o relatório solicitado ontem.' },
        { target: 'Quedo atento a sus comentarios para avanzar esta semana.', pt: 'Fico atento aos seus comentários para avançar esta semana.' },
        { target: 'Te escribo por aquí para una confirmación rápida sobre el horario.', pt: 'Escrevo por aqui para uma confirmação rápida sobre o horário.' },
        { target: 'El asunto del correo resume claramente la decisión requerida.', pt: 'O assunto do e-mail resume claramente a decisão necessária.' },
        { target: 'Un saludo cordial y excelente resto de jornada.', pt: 'Um abraço cordial e excelente restante de dia.' }
      ],
      exercise: 'Escreva a mesma solicitação em duas versões: uma por e-mail e outra em mensagem curta.'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Descrever sua área e suas responsabilidades',
      focus: 'Use verbos de impacto como "liderar", "coordinar", "optimizar", "diseñar", "implementar" e "acompañar".',
      examples: [
        { target: 'Coordino campañas digitales para tres mercados distintos.', pt: 'Coordeno campanhas digitais para três mercados distintos.' },
        { target: 'Me encargo de optimizar el proceso de atención al cliente.', pt: 'Sou responsável por otimizar o processo de atendimento ao cliente.' },
        { target: 'Trabajo mano a mano con ingeniería y finanzas.', pt: 'Trabalho lado a lado com engenharia e finanças.' },
        { target: 'Acompaño a los clientes nuevos durante su primer mes.', pt: 'Acompanho os novos clientes durante o primeiro mês.' },
        { target: 'Diseñé el sistema de reportes que hoy usa la dirección.', pt: 'Desenhei o sistema de relatórios que hoje a diretoria usa.' }
      ],
      exercise: 'Descreva seu cargo atual ou desejado em quatro frases com verbos fortes.'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrir e conduzir uma reunião produtiva',
      focus: 'Defina "orden del día" (pauta), objetivo claro e tempo disponível logo no primeiro minuto.',
      examples: [
        { target: 'Gracias por sumarse, hoy tenemos tres puntos en el orden del día.', pt: 'Obrigado por entrarem, hoje temos três pontos na pauta.' },
        { target: 'El objetivo de esta sesión es definir el alcance final.', pt: 'O objetivo desta sessão é definir o escopo final.' },
        { target: '¿Alguien quiere añadir algún tema antes de empezar?', pt: 'Alguém quer acrescentar algum tema antes de começar?' },
        { target: 'Para respetar la hora, pasemos al siguiente bloque.', pt: 'Para respeitar o horário, passemos ao próximo bloco.' },
        { target: 'Dejemos este detalle para discutirlo en una llamada aparte.', pt: 'Deixemos este detalhe para discutir em uma chamada à parte.' }
      ],
      exercise: 'Escreva a fala de abertura de uma reunião de alinhamento de trinta minutos.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Concordar, discordar e propor alternativas',
      focus: 'Soar diplomático eleva sua autoridade: prefira "coincido en parte", "otra perspectiva sería" e "¿y si probamos...?".',
      examples: [
        { target: 'Coincido plenamente con la prioridad que planteaste.', pt: 'Concordo plenamente com a prioridade que você colocou.' },
        { target: 'Entiendo tu postura, aunque veo un riesgo en el plazo.', pt: 'Entendo sua posição, embora veja um risco no prazo.' },
        { target: 'Otra perspectiva sería lanzar primero una prueba reducida.', pt: 'Outra perspectiva seria lançar primeiro um teste reduzido.' },
        { target: '¿Y si validamos esta hipótesis con diez clientes reales?', pt: 'E se validarmos esta hipótese com dez clientes reais?' },
        { target: 'Me parece un acuerdo equilibrado para ambas áreas.', pt: 'Me parece um acordo equilibrado para ambas as áreas.' }
      ],
      exercise: 'Responda a uma proposta imaginária discordando com respeito e oferecendo alternativa.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Atualizar o status de um projeto',
      focus: 'Estruture updates em três blocos: feito, em andamento e bloqueios ("bloqueos" ou "cuellos de botella").',
      examples: [
        { target: 'La primera etapa quedó concluida según lo previsto.', pt: 'A primeira etapa foi concluída conforme o previsto.' },
        { target: 'Actualmente estamos trabajando en la integración de pagos.', pt: 'Atualmente estamos trabalhando na integração de pagamentos.' },
        { target: 'Hay un bloqueo menor esperando la aprobación legal.', pt: 'Há um bloqueio menor aguardando a aprovação jurídica.' },
        { target: 'No se prevén desvíos respecto al calendario original.', pt: 'Não há desvios previstos em relação ao calendário original.' },
        { target: 'Mañana compartiré el enlace de prueba con todo el grupo.', pt: 'Amanhã compartilharei o link de teste com todo o grupo.' }
      ],
      exercise: 'Escreva um status semanal curto usando feito, em andamento e bloqueio.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Prazos, prioridades e delegação',
      focus: 'Evite o vago "pronto": use datas fechadas, "fecha límite", "prioridad alta", "encargarse de" e "depender de".',
      examples: [
        { target: 'Esta entrega tiene prioridad alta para el cierre mensual.', pt: 'Esta entrega tem prioridade alta para o fechamento mensal.' },
        { target: '¿Quién puede encargarse de revisar la traducción final?', pt: 'Quem pode ficar responsável por revisar a tradução final?' },
        { target: 'Necesitamos los datos definitivos antes del jueves al mediodía.', pt: 'Precisamos dos dados definitivos antes de quinta ao meio-dia.' },
        { target: 'El inicio de pruebas depende de liberar el entorno.', pt: 'O início dos testes depende da liberação do ambiente.' },
        { target: 'Dividimos la tarea en subtareas manejables para avanzar mejor.', pt: 'Dividimos a tarefa em subtarefas gerenciáveis para avançar melhor.' }
      ],
      exercise: 'Monte três tarefas atribuindo responsável, prazo exato e nível de prioridade.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Dar e receber feedback construtivo',
      focus: 'Separe pessoa de entrega: descreva o fato observado, o impacto e o próximo passo esperado.',
      examples: [
        { target: 'Tu presentación fue clara y mantuvo a todos atentos.', pt: 'Sua apresentação foi clara e manteve todos atentos.' },
        { target: 'Para la próxima vez, conviene resumir las conclusiones arriba.', pt: 'Para a próxima vez, convém resumir as conclusões no topo.' },
        { target: 'Valoro mucho tu disposición para ayudar al equipo nuevo.', pt: 'Valorizo muito sua disposição em ajudar a equipe nova.' },
        { target: 'Agradezco tu comentario sincero, ya estoy haciendo el ajuste.', pt: 'Agradeço seu comentário sincero, já estou fazendo o ajuste.' },
        { target: '¿Qué aspecto concreto crees que debería mejorar primero?', pt: 'Qual aspecto concreto você acha que eu deveria melhorar primeiro?' }
      ],
      exercise: 'Escreva um feedback com um elogio específico e uma sugestão prática de melhoria.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentar dados, slides e resultados',
      focus: 'Guiar a atenção da audiência faz diferença: use "como se observa", "el hallazgo principal" e "en conclusión".',
      examples: [
        { target: 'En esta diapositiva vemos la evolución de los últimos seis meses.', pt: 'Neste slide vemos a evolução dos últimos seis meses.' },
        { target: 'El hallazgo principal es la caída del tiempo de respuesta.', pt: 'A principal descoberta é a queda no tempo de resposta.' },
        { target: 'Esto representa un incremento del dieciocho por ciento.', pt: 'Isso representa um aumento de dezoito por cento.' },
        { target: 'Si comparamos ambos trimestres, la mejora resulta evidente.', pt: 'Se compararmos ambos os trimestres, a melhora fica evidente.' },
        { target: 'En conclusión, recomiendo mantener esta estrategia hasta diciembre.', pt: 'Em conclusão, recomendo manter esta estratégia até dezembro.' }
      ],
      exercise: 'Narre em voz alta a explicação de um slide fictício com três frases conectadas.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerrar reuniões e registrar acordos',
      focus: 'Nunca finalize sem "minuta" ou "resumen de acuerdos" contendo responsável e data.',
      examples: [
        { target: 'Antes de cerrar, repasemos rápidamente las acciones pendientes.', pt: 'Antes de encerrar, vamos revisar rapidamente as ações pendentes.' },
        { target: 'Entonces tú envías el borrador y yo reviso las cifras.', pt: 'Então você envia o rascunho e eu reviso os números.' },
        { target: 'En diez minutos les mando la minuta por el canal.', pt: 'Em dez minutos mando a ata para vocês no canal.' },
        { target: 'Nos reencontramos el lunes para validar la entrega.', pt: 'Nos reencontramos na segunda para validar a entrega.' },
        { target: 'Gracias por su puntualidad y aportes tan útiles.', pt: 'Obrigado pela pontualidade e contribuições tão úteis.' }
      ],
      exercise: 'Redija uma ata resumida de três linhas com decisões, donos e prazos.'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Negociar escopo e mudanças extras',
      focus: 'Use "fuera del alcance inicial", "impacto en el cronograma" e "presupuesto adicional" para evitar retrabalho não pago.',
      examples: [
        { target: 'Esa funcionalidad está fuera del alcance acordado inicialmente.', pt: 'Essa funcionalidade está fora do escopo combinado inicialmente.' },
        { target: 'Podemos incluirla, pero movería la fecha final una semana.', pt: 'Podemos incluí-la, mas isso moveria a data final em uma semana.' },
        { target: 'Preparo una cotización aparte para este nuevo módulo.', pt: 'Preparo um orçamento à parte para este novo módulo.' },
        { target: 'Prefiero documentar el cambio antes de modificar el diseño.', pt: 'Prefiro documentar a mudança antes de modificar o design.' },
        { target: 'Así cuidamos la calidad y el cumplimiento de lo prometido.', pt: 'Assim cuidamos da qualidade e do cumprimento do que foi prometido.' }
      ],
      exercise: 'Responda a um pedido extra de cliente propondo duas opções viáveis.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Lidar com atrasos e assumir erros com maturidade',
      focus: 'Reconhecer sem desculpas longas e apresentar plano corretivo gera muito mais confiança em equipes internacionais.',
      examples: [
        { target: 'Asumo el error en el archivo enviado y pido disculpas.', pt: 'Assumo o erro no arquivo enviado e peço desculpas.' },
        { target: 'Ya corregí la cifra y adjunto la versión actualizada.', pt: 'Já corrigi o número e anexo a versão atualizada.' },
        { target: 'A partir de ahora añadiré una revisión doble antes de entregar.', pt: 'A partir de agora vou incluir uma revisão dupla antes de entregar.' },
        { target: 'Necesitamos cuarenta y ocho horas extra para garantizar estabilidad.', pt: 'Precisamos de quarenta e oito horas extras para garantir estabilidade.' },
        { target: 'Gracias por avisarme enseguida y darme margen para corregirlo.', pt: 'Obrigado por me avisar logo e me dar margem para corrigir.' }
      ],
      exercise: 'Escreva um pedido de desculpas profissional em três frases: erro, correção e prevenção.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Responder "fale sobre você" com impacto',
      focus: 'Estruture sua fala em presente (o que faz), passado (um resultado comprovado) e futuro (por que faz sentido trabalhar juntos).',
      examples: [
        { target: 'Actualmente ayudo a marcas digitales a crecer con contenido claro.', pt: 'Atualmente ajudo marcas digitais a crescer com conteúdo claro.' },
        { target: 'En mi experiencia previa duplicamos la tasa de retención.', pt: 'Na minha experiência anterior duplicamos a taxa de retenção.' },
        { target: 'Busco un reto donde pueda unir estrategia y ejecución práctica.', pt: 'Busco um desafio onde eu possa unir estratégia e execução prática.' },
        { target: 'Me adapto rápido a equipos multiculturales y entornos dinámicos.', pt: 'Adapto-me rápido a equipes multiculturais e ambientes dinâmicos.' },
        { target: 'Me entusiasma colaborar con una empresa en plena expansión.', pt: 'Empolga-me colaborar com uma empresa em plena expansão.' }
      ],
      exercise: 'Grave uma resposta de sessenta segundos para "cuéntame sobre ti".'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contar conquistas com números concretos',
      focus: 'Substitua adjetivos vagos ("trabajador") por verbo + ação + resultado medido.',
      examples: [
        { target: 'Reduje el tiempo de carga del sitio en un cuarenta por ciento.', pt: 'Reduzi o tempo de carregamento do site em quarenta por cento.' },
        { target: 'Automatizamos informes que consumían diez horas cada semana.', pt: 'Automatizamos relatórios que consumiam dez horas toda semana.' },
        { target: 'Lideré el lanzamiento que sumó quinientos clientes en tres meses.', pt: 'Liderei o lançamento que somou quinhentos clientes em três meses.' },
        { target: 'Estandaricé la atención y la satisfacción subió cuatro puntos.', pt: 'Padronizei o atendimento e a satisfação subiu quatro pontos.' },
        { target: 'Capacité a seis colegas nuevos antes de la temporada alta.', pt: 'Capacitei seis colegas novos antes da alta temporada.' }
      ],
      exercise: 'Transforme duas tarefas comuns do seu currículo em resultados com números.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pontos fortes, desafios e aprendizado',
      focus: 'Ao falar de dificuldades, escolha algo real e mostre imediatamente o sistema que você criou para superá-la.',
      examples: [
        { target: 'Mi mayor fortaleza es traducir temas complejos en pasos simples.', pt: 'Meu maior ponto forte é traduzir temas complexos em passos simples.' },
        { target: 'Antes aceptaba demasiadas tareas a la vez sin filtrar prioridad.', pt: 'Antes aceitava tarefas demais ao mesmo tempo sem filtrar prioridade.' },
        { target: 'Hoy trabajo con bloques de enfoque y listas diarias claras.', pt: 'Hoje trabalho com blocos de foco e listas diárias claras.' },
        { target: 'Aprendo mejor cuando puedo probar y recibir retroalimentación rápida.', pt: 'Aprendo melhor quando posso testar e receber retorno rápido.' },
        { target: 'Mantengo la serenidad incluso bajo presión de plazos ajustados.', pt: 'Mantenho a serenidade mesmo sob pressão de prazos apertados.' }
      ],
      exercise: 'Escreva uma resposta equilibrada destacando um ponto forte e um ponto em evolução.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Fazer perguntas inteligentes ao entrevistador',
      focus: 'Uma entrevista é conversa de mão dupla: perguntar sobre sucesso nos primeiros 90 dias demonstra visão sênior.',
      examples: [
        { target: '¿Cómo definirían el éxito para este rol en los primeros noventa días?', pt: 'Como vocês definiriam sucesso para este cargo nos primeiros noventa dias?' },
        { target: '¿Qué retos enfrenta hoy el equipo que más urge resolver?', pt: 'Quais desafios a equipe enfrenta hoje que mais urge resolver?' },
        { target: '¿Cómo miden la calidad de la colaboración en modo remoto?', pt: 'Como vocês medem a qualidade da colaboração no modo remoto?' },
        { target: '¿Cuáles serían los próximos pasos del proceso de selección?', pt: 'Quais seriam os próximos passos do processo seletivo?' },
        { target: '¿Con qué herramientas organizan los proyectos diarios?', pt: 'Com quais ferramentas vocês organizam os projetos diários?' }
      ],
      exercise: 'Escolha três perguntas desta lição e adapte para a área onde você atua.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pretensão salarial, tarifas e negociação',
      focus: 'Use "expectativa salarial", "tarifa por hora", "paquete cerrado" e "según el alcance" com tranquilidade e firmeza.',
      examples: [
        { target: 'Mi expectativa se ubica en este rango considerando el mercado remoto.', pt: 'Minha expectativa fica nesta faixa considerando o mercado remoto.' },
        { target: 'Trabajo mejor con tarifa cerrada por proyecto en lugar de horas.', pt: 'Trabalho melhor com valor fechado por projeto em vez de horas.' },
        { target: 'El presupuesto incluye dos rondas de ajustes sin coste extra.', pt: 'O orçamento inclui duas rodadas de ajustes sem custo extra.' },
        { target: 'Estoy abierto a conversar el esquema si el proyecto es continuo.', pt: 'Estou aberto a conversar o formato se o projeto for contínuo.' },
        { target: '¿Contemplan pagos mensuales en dólares o moneda local?', pt: 'Vocês contemplam pagamentos mensais em dólares ou moeda local?' }
      ],
      exercise: 'Pratique dizer sua faixa de valor em voz alta sem justificar demais ou pedir desculpas.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Prospectar clientes hispanos com respeito',
      focus: 'Evite mensagens genéricas copiadas: cite algo real do negócio da pessoa, mostre valor breve e convide para um papo curto.',
      examples: [
        { target: 'Seguí el lanzamiento reciente de su tienda y me encantó la propuesta.', pt: 'Acompanhei o lançamento recente da loja de vocês e adorei a proposta.' },
        { target: 'Noté una oportunidad puntual para mejorar el proceso de compra móvil.', pt: 'Notei uma oportunidade pontual para melhorar o processo de compra mobile.' },
        { target: 'Ayudo a negocios de Latinoamérica a resolver este cuello de botella.', pt: 'Ajudo negócios da América Latina a resolver este gargalo.' },
        { target: 'Preparé dos ideas breves sin compromiso por si quieren revisarlas.', pt: 'Preparei duas ideias breves sem compromisso caso queiram revisar.' },
        { target: '¿Con quién debería compartir este material dentro de su equipo?', pt: 'Com quem eu deveria compartilhar este material dentro da equipe de vocês?' }
      ],
      exercise: 'Escreva uma mensagem de prospecção fria de cinco linhas para um cliente real.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Briefing e reunião de diagnóstico',
      focus: 'Boas perguntas economizam semanas de retrabalho: pergunte sobre público, objetivo, restrições, orçamento e prazo.',
      examples: [
        { target: '¿Qué problema concreto quieren resolver con este proyecto?', pt: 'Qual problema concreto vocês querem resolver com este projeto?' },
        { target: '¿A qué perfil de cliente se dirige la solución?', pt: 'Para qual perfil de cliente a solução se dirige?' },
        { target: '¿Existen restricciones técnicas o referencias que debamos seguir?', pt: 'Existem restrições técnicas ou referências que devemos seguir?' },
        { target: '¿Qué fecha consideran ideal para publicar la primera versión?', pt: 'Qual data consideram ideal para publicar a primeira versão?' },
        { target: '¿Quién dará la aprobación final en cada etapa?', pt: 'Quem dará a aprovação final em cada etapa?' }
      ],
      exercise: 'Monte um mini-questionário de cinco perguntas de briefing na sua área.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contratos, prazos de pagamento e cobrança',
      focus: 'Defina claramente "anticipo" (sinal), "saldo contra entrega", "fecha de vencimiento" e "recordatorio cordial".',
      examples: [
        { target: 'Iniciamos el trabajo tras recibir el cincuenta por ciento de anticipo.', pt: 'Iniciamos o trabalho após receber cinquenta por cento de sinal.' },
        { target: 'El saldo restante se liquida dentro de cinco días tras la entrega.', pt: 'O saldo restante é quitado em cinco dias após a entrega.' },
        { target: 'Te comparto un recordatorio cordial de la factura vencida ayer.', pt: 'Compartilho um lembrete cordial da fatura vencida ontem.' },
        { target: 'Necesito tus datos fiscales para emitir el comprobante internacional.', pt: 'Preciso dos seus dados fiscais para emitir o comprovante internacional.' },
        { target: 'El contrato especifica derechos de uso una vez cerrado el pago.', pt: 'O contrato especifica direitos de uso uma vez fechado o pagamento.' }
      ],
      exercise: 'Escreva um e-mail educado lembrando um cliente sobre uma fatura em aberto.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Trabalho assíncrono e fusos horários',
      focus: 'Trabalhando do Brasil com México, Colômbia, Argentina ou Espanha, confirme sempre o fuso horário exato.',
      examples: [
        { target: 'En mi zona horaria hay tres horas más que en Ciudad de México.', pt: 'No meu fuso horário são três horas a mais que na Cidade do México.' },
        { target: 'Prefiero grabar un video corto en vez de agendar una llamada.', pt: 'Prefiro gravar um vídeo curto em vez de agendar uma chamada.' },
        { target: 'Dejo todos los comentarios ordenados para que los veas al abrir.', pt: 'Deixo todos os comentários organizados para você ver ao abrir.' },
        { target: 'Tenemos una ventana de coincidencia excelente entre diez y dos.', pt: 'Temos uma excelente janela de coincidência entre dez e duas.' },
        { target: 'Así avanzamos sin bloquearnos por la diferencia de horarios.', pt: 'Assim avançamos sem nos bloquear pela diferença de horários.' }
      ],
      exercise: 'Explique a um cliente em Madri qual é a sua melhor janela diária para chamadas ao vivo.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pedir depoimentos e indicações',
      focus: 'Após uma entrega bem-sucedida, pedir uma avaliação curta gera prova social para os próximos contratos.',
      examples: [
        { target: 'Me alegró muchísimo el resultado que conseguimos juntos.', pt: 'Fiquei muitíssimo feliz com o resultado que conseguimos juntos.' },
        { target: '¿Me regalarías dos líneas de reseña para mi perfil profesional?', pt: 'Você me daria duas linhas de depoimento para meu perfil profissional?' },
        { target: 'Si conoces a otro equipo con una necesidad similar, me encantaría ayudar.', pt: 'Se você conhecer outra equipe com necessidade parecida, adoraria ajudar.' },
        { target: 'Siempre es más sencillo trabajar por recomendación de confianza.', pt: 'É sempre mais simples trabalhar por indicação de confiança.' },
        { target: 'Cuentas conmigo si en el futuro necesitas otra ronda de apoyo.', pt: 'Conte comigo se no futuro precisar de outra rodada de apoio.' }
      ],
      exercise: 'Escreva uma mensagem curta agradecendo o fechamento de um projeto e pedindo depoimento.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressar opinião com nuances e conectores',
      focus: 'Saia do "yo creo que" repetitivo usando "desde mi punto de vista", "a decir verdad", "en cambio" e "por otro lado".',
      examples: [
        { target: 'Desde mi punto de vista, la claridad vale más que la velocidad.', pt: 'Do meu ponto de vista, a clareza vale mais que a velocidade.' },
        { target: 'A decir verdad, esperaba un resultado bastante distinto.', pt: 'Para falar a verdade, eu esperava um resultado bastante diferente.' },
        { target: 'Por otro lado, conviene considerar el costo de largo plazo.', pt: 'Por outro lado, convém considerar o custo de longo prazo.' },
        { target: 'La propuesta suena bien; en cambio, la ejecución será exigente.', pt: 'A proposta soa bem; em compensação, a execução será exigente.' },
        { target: 'A fin de cuentas, el cliente valora sentirse escuchado.', pt: 'No fim das contas, o cliente valoriza sentir-se ouvido.' }
      ],
      exercise: 'Escreva um parágrafo curtinho dando sua opinião sobre trabalho remoto com três conectores.'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contar histórias no passado: indefinido vs imperfecto',
      focus: 'Use "indefinido" para ações pontuais concluídas (fui, llegué, decidí) e "imperfecto" para cenário e hábitos antigos (era, trabajaba, llovía).',
      examples: [
        { target: 'Mientras caminaba hacia la estación, sonó mi teléfono.', pt: 'Enquanto eu caminhava até a estação, meu telefone tocou.' },
        { target: 'Antes trabajaba en una oficina enorme del centro.', pt: 'Antes eu trabalhava em um escritório enorme no centro.' },
        { target: 'El año pasado decidí aprender una habilidad completamente nueva.', pt: 'No ano passado decidi aprender uma habilidade completamente nova.' },
        { target: 'Cuando llegamos al salón, la charla ya había empezado.', pt: 'Quando chegamos à sala, a palestra já tinha começado.' },
        { target: 'Aquella noche llovía intensamente pero nadie se marchó.', pt: 'Naquela noite chovia intensamente, mas ninguém foi embora.' }
      ],
      exercise: 'Conte um episódio marcante da sua carreira misturando duas ações pontuais e duas descrições.'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Diferenças entre Espanha e América Latina',
      focus: 'Entender sinônimos regionais (coche/auto/carro, ordenador/computadora, coger/tomar, móvil/celular) evita mal-entendidos.',
      examples: [
        { target: 'En España dicen coche y en varios países americanos prefieren carro.', pt: 'Na Espanha dizem "coche" e em vários países americanos preferem "carro".' },
        { target: 'Conviene usar tomar el autobús para evitar confusiones regionales.', pt: 'Convém usar "tomar el autobús" para evitar confusões regionais.' },
        { target: 'Tanto ordenador como computadora se entienden perfectamente hoy.', pt: 'Tanto "ordenador" quanto "computadora" se entendem perfeitamente hoje.' },
        { target: 'El zumo de naranja se pide como jugo en Latinoamérica.', pt: 'O suco de laranja se pede como "jugo" na América Latina.' },
        { target: 'Adaptar tu vocabulario al oyente muestra cercanía cultural.', pt: 'Adaptar seu vocabulário ao ouvinte mostra proximidade cultural.' }
      ],
      exercise: 'Escolha cinco pares de palavras regionais e use a forma neutra em uma frase cada.'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Subjuntivo prático em recomendações e desejos',
      focus: 'Sempre que houver desejo, dúvida ou conselho com dois sujeitos, use subjuntivo: "quiero que vengas", "es importante que revises".',
      examples: [
        { target: 'Es importante que confirmes los datos antes de imprimir.', pt: 'É importante que você confirme os dados antes de imprimir.' },
        { target: 'Espero que tengas un viaje tranquilo y productivo.', pt: 'Espero que você tenha uma viagem tranquila e produtiva.' },
        { target: 'Ojalá podamos coincidir en la feria de noviembre.', pt: 'Tomara que possamos coincidir na feira de novembro.' },
        { target: 'No creo que sea buena idea apresurar el lanzamiento.', pt: 'Não acho que seja boa ideia apressar o lançamento.' },
        { target: 'Te sugiero que guardes una copia fuera de línea.', pt: 'Sugiro que você guarde uma cópia offline.' }
      ],
      exercise: 'Complete em voz alta: "Es importante que...", "Ojalá..." e "Te sugiero que...".'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses e cenários com condicional',
      focus: 'Combine "si + imperfecto de subjuntivo" com condicional simples ("si tuviera..., haría...") para negociar e imaginar soluções.',
      examples: [
        { target: 'Si tuviera más presupuesto, ampliaría el equipo de soporte.', pt: 'Se eu tivesse mais orçamento, ampliaria a equipe de suporte.' },
        { target: 'En tu lugar, aceptaría la entrevista aunque aún no decidas.', pt: 'No seu lugar, eu aceitaria a entrevista mesmo sem decidir ainda.' },
        { target: 'Sería ideal contar con un resumen antes de la votación.', pt: 'Seria ideal contar com um resumo antes da votação.' },
        { target: 'Si viajáramos en mayo, encontraríamos precios mucho mejores.', pt: 'Se viajássemos em maio, encontraríamos preços muito melhores.' },
        { target: 'Yo priorizaría primero las tareas con mayor retorno.', pt: 'Eu priorizaria primeiro as tarefas com maior retorno.' }
      ],
      exercise: 'Crie três frases imaginando decisões que você tomaria com mais tempo ou orçamento.'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressões idiomáticas que soam naturais',
      focus: 'Use com moderação: "dar en el clavo" (acertar na mosca), "ir al grano" (ir direto ao ponto) e "costar un ojo de la cara".',
      examples: [
        { target: 'Vayamos al grano para aprovechar bien estos veinte minutos.', pt: 'Vamos direto ao ponto para aproveitar bem estes vinte minutos.' },
        { target: 'Tu diagnóstico dio en el clavo desde el primer día.', pt: 'Seu diagnóstico acertou na mosca desde o primeiro dia.' },
        { target: 'Alquilar en ese barrio cuesta un ojo de la cara.', pt: 'Alugar naquele bairro custa os olhos da cara.' },
        { target: 'Me tocó trabajar contra reloj para cerrar el diseño.', pt: 'Tive que trabalhar contra o relógio para fechar o design.' },
        { target: 'Más vale prevenir que lamentar en proyectos complejos.', pt: 'Mais vale prevenir do que remediar em projetos complexos.' }
      ],
      exercise: 'Escolha duas expressões e encaixe em situações reais do seu trabalho.'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Debater temas atuais com clareza',
      focus: 'Estruture argumentos equilibrados com "ventaja", "desventaja", "sin embargo", "a largo plazo" e "equilibrio".',
      examples: [
        { target: 'El trabajo híbrido ofrece flexibilidad; sin embargo, exige disciplina.', pt: 'O trabalho híbrido oferece flexibilidade; no entanto, exige disciplina.' },
        { target: 'Una ventaja evidente es reducir el tiempo perdido en traslados.', pt: 'Uma vantagem evidente é reduzir o tempo perdido em deslocamentos.' },
        { target: 'A largo plazo, la formación continua marca la diferencia.', pt: 'A longo prazo, a formação contínua faz a diferença.' },
        { target: 'No todo cambio tecnológico genera resultados positivos de inmediato.', pt: 'Nem toda mudança tecnológica gera resultados positivos de imediato.' },
        { target: 'El verdadero desafío está en encontrar un equilibrio sostenible.', pt: 'O verdadeiro desafio está em encontrar um equilíbrio sustentável.' }
      ],
      exercise: 'Grave um áudio de um minuto defendendo uma ideia com vantagem, risco e conclusão.'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Substituir vícios do portunhol de vez',
      focus: 'Troque "tener que ver", "en realidad", "a veces" e estruturas quebradas pelas equivalências corretas em espanhol.',
      examples: [
        { target: 'Eso no tiene nada que ver con lo que acordamos.', pt: 'Isso não tem nada a ver com o que combinamos.' },
        { target: 'Voy a la oficina todos los días en metro.', pt: 'Vou ao escritório todos os dias de metrô.' },
        { target: 'Necesito un ratito para revisar este borrador tranquilo.', pt: 'Preciso de um tempinho para revisar este rascunho tranquilo.' },
        { target: 'Había muchísima gente esperando afuera del teatro.', pt: 'Havia muitíssima gente esperando fora do teatro.' },
        { target: 'Al principio me costaba, pero ahora pienso en español.', pt: 'No começo era difícil para mim, mas agora penso em espanhol.' }
      ],
      exercise: 'Releia cinco frases antigas suas e corrija qualquer traço de "no/na", "muito" ou "ter" incorreto.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Falar sobre cultura, livros e cinema',
      focus: 'Conversas espontâneas fortalecem vínculos profissionais: saiba recomendar obras com "trama", "protagonista", "recomiendo" e "me hizo pensar".',
      examples: [
        { target: 'Terminé una novela argentina con una trama sumamente ágil.', pt: 'Terminei um romance argentino com uma trama extremamente ágil.' },
        { target: 'Te recomiendo ese documental sobre arquitectura latinoamericana.', pt: 'Recomendo esse documentário sobre arquitetura latino-americana.' },
        { target: 'El protagonista toma una decisión inesperada al final.', pt: 'O protagonista toma uma decisão inesperada no final.' },
        { target: 'La película me hizo pensar mucho en la identidad cultural.', pt: 'O filme me fez pensar muito na identidade cultural.' },
        { target: 'Escuchar música variada ayuda a captar distintos acentos.', pt: 'Ouvir música variada ajuda a captar diferentes sotaques.' }
      ],
      exercise: 'Recomende um livro, filme ou série em três frases sem dar spoilers.'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Seu plano contínuo de fluência ativa',
      focus: 'Fluência não é perfeição gramatical: é presença diária, escuta ativa e capacidade de resolver situações reais com naturalidade.',
      examples: [
        { target: 'Ahora puedo sostener una reunión laboral completa en español.', pt: 'Agora consigo sustentar uma reunião de trabalho completa em espanhol.' },
        { target: 'Mantengo el contacto con nativos mediante intercambios semanales.', pt: 'Mantenho contato com nativos por meio de trocas semanais.' },
        { target: 'Cada error me muestra exactamente qué expresión reforzar mañana.', pt: 'Cada erro me mostra exatamente qual expressão reforçar amanhã.' },
        { target: 'Aprendí a disfrutar el proceso sin esperar hablar perfecto.', pt: 'Aprendi a aproveitar o processo sem esperar falar perfeito.' },
        { target: 'Este idioma ya me abrió puertas reales en nuevos mercados.', pt: 'Este idioma já me abriu portas reais em novos mercados.' }
      ],
      exercise: 'Escreva seu compromisso pessoal para os próximos noventa dias praticando espanhol.'
    }
  ]
};
