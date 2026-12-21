export default {
  slug: 'alemao',
  name: 'Alemão',
  nativeName: 'Deutsch',
  title: 'Alemão para ganhar possibilidades',
  audio: 'german',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia rápido do alemão para falantes de português',
    intro: 'O alemão usa o alfabeto latino com quatro letras extras (ä, ö, ü, ß) e segue regras muito consistentes de pronúncia e estrutura. Entender esses fundamentos desde a primeira semana evita vícios comuns de brasileiros.',
    points: [
      {
        label: 'Artigos der, die, das e substantivos maiúsculos',
        example: 'der Tisch (mesa), die Lampe (lâmpada), das Buch (livro)',
        tip: 'Todo substantivo começa com letra maiúscula, mesmo no meio da frase. Sempre memorize a palavra junto com o artigo, pois o gênero não segue a lógica do português.'
      },
      {
        label: 'Vogais com trema (umlaut): ä, ö, ü',
        example: 'spät (tarde), schön (bonito), Tür (porta)',
        tip: 'ä soa como um "é" aberto. Para ö, diga "ê" arredondando os lábios como para "ô". Para ü, diga "i" arredondando os lábios como para "u".'
      },
      {
        label: 'Combinação ch (Ich-Laut e Ach-Laut)',
        example: 'ich (eu), Milch (leite) | Buch (livro), machen (fazer)',
        tip: 'Depois de i, e, ä, ö, ü ou consoante, ch é um sopro suave no céu da boca (como "ich"). Depois de a, o, u, au, sai mais fundo na garganta.'
      },
      {
        label: 'sch, sp e st',
        example: 'Schule (escola), sprechen (falar), Straße (rua)',
        tip: 'sch sempre tem som de "x" em "xícara". No início da palavra ou sílaba, sp e st soam como "xp" e "xt".'
      },
      {
        label: 'A letra ß (Eszett)',
        example: 'Straße, heißen, groß, Gruß',
        tip: 'Representa som de "ss" forte após vogal longa ou ditongo. Nunca aparece no início de uma palavra; após vogal curta, usa-se "ss" (dass, muss, Wasser).'
      },
      {
        label: 'Verbo na 2a posição (regra V2)',
        example: 'Heute arbeite ich im Büro. (Hoje trabalho no escritório.)',
        tip: 'Em frases afirmativas, o verbo conjugado ocupa sempre a segunda posição lógica. Se você começa com tempo ou lugar, o sujeito vai para depois do verbo.'
      },
      {
        label: 'Verbos separáveis (trennbare Verben)',
        example: 'Ich rufe dich morgen an. (Eu te ligo amanhã.)',
        tip: 'Em verbos como anrufen, aufstehen e einkaufen, o prefixo se separa no presente e vai para o final absoluto da oração principal.'
      },
      {
        label: 'As letras w, v e z',
        example: 'Wasser (água), Vater (pai), Zeit (tempo)',
        tip: 'w tem som de "v"; v geralmente tem som de "f" (exceto em empréstimos como Video); z sempre soa como "ts".'
      }
    ]
  },
  dialogues: [
    {
      title: 'Chegada ao café em Berlim',
      context: 'Primeiro atendimento em uma padaria ou café, pedindo bebida, comida e perguntando pela conta.',
      lines: [
        { speaker: 'Barista', target: 'Guten Morgen! Was darf es für Sie sein?', pt: 'Bom dia! O que posso trazer para você?' },
        { speaker: 'Cliente', target: 'Guten Morgen. Ich hätte gern einen Cappuccino mit Hafermilch.', pt: 'Bom dia. Eu gostaria de um cappuccino com leite de aveia.' },
        { speaker: 'Barista', target: 'Sehr gern. Möchten Sie dazu etwas essen?', pt: 'Com muito prazer. Gostaria de comer algo para acompanhar?' },
        { speaker: 'Cliente', target: 'Ja, ein Käsebrötchen bitte. Kann ich hier auch mit Karte zahlen?', pt: 'Sim, um pãozinho com queijo, por favor. Posso pagar com cartão aqui também?' },
        { speaker: 'Barista', target: 'Natürlich, ab fünf Euro nehmen wir alle Karten.', pt: 'Claro, a partir de cinco euros aceitamos todos os cartões.' },
        { speaker: 'Cliente', target: 'Perfekt, dann nehme ich noch ein Stück Apfelkuchen zum Mitnehmen.', pt: 'Perfeito, então vou levar também uma fatia de torta de maçã para viagem.' },
        { speaker: 'Barista', target: 'Alles zusammen macht elf Euro fünfzig.', pt: 'Tudo junto dá onze euros e cinquenta.' }
      ]
    },
    {
      title: 'Check-in em um hotel em Munique',
      context: 'Confirmando reserva, horário do café da manhã e senha do Wi-Fi na recepção.',
      lines: [
        { speaker: 'Hóspede', target: 'Guten Tag, ich habe eine Reservierung auf den Namen Lucas Ferreira.', pt: 'Boa tarde, tenho uma reserva no nome de Lucas Ferreira.' },
        { speaker: 'Recepcionista', target: 'Herzlich willkommen! Darf ich kurz Ihren Reisepass sehen?', pt: 'Seja muito bem-vindo! Posso ver rapidamente o seu passaporte?' },
        { speaker: 'Hóspede', target: 'Ja, hier ist er. Wann wird das Frühstück serviert?', pt: 'Sim, aqui está. A que horas é servido o café da manhã?' },
        { speaker: 'Recepcionista', target: 'Von halb sieben bis zehn Uhr im Erdgeschoss links.', pt: 'Das seis e meia às dez horas, no térreo à esquerda.' },
        { speaker: 'Hóspede', target: 'Gibt es kostenloses WLAN im Zimmer?', pt: 'Existe Wi-Fi gratuito no quarto?' },
        { speaker: 'Recepcionista', target: 'Ja, das Passwort steht auf Ihrer Zimmerkarte. Ihr Zimmer ist im dritten Stock.', pt: 'Sim, a senha está no cartão do seu quarto. Seu quarto fica no terceiro andar.' },
        { speaker: 'Hóspede', target: 'Vielen Dank für die schnelle Hilfe!', pt: 'Muito obrigado pela ajuda rápida!' }
      ]
    },
    {
      title: 'Alinhamento rápido de projeto remoto',
      context: 'Reunião curta de trabalho sobre prazos, revisão de arquivo e envio para o cliente.',
      lines: [
        { speaker: 'Katrin', target: 'Hallo Rafael, hast du den aktuellen Zeitplan schon gesehen?', pt: 'Olá Rafael, você já viu o cronograma atualizado?' },
        { speaker: 'Rafael', target: 'Ja, ich habe ihn heute früh geprüft. Das Design ist fast fertig.', pt: 'Sim, revisei hoje cedo. O design está quase pronto.' },
        { speaker: 'Katrin', target: 'Super. Wann kannst du die Dateien für das Team hochladen?', pt: 'Ótimo. Quando você pode subir os arquivos para a equipe?' },
        { speaker: 'Rafael', target: 'Bis sechzehn Uhr lade ich alles in den gemeinsamen Ordner hoch.', pt: 'Até as dezesseis horas subo tudo na pasta compartilhada.' },
        { speaker: 'Katrin', target: 'Gibt es noch offene Fragen für das Kundengespräch morgen?', pt: 'Ainda existe alguma dúvida em aberto para a conversa com o cliente amanhã?' },
        { speaker: 'Rafael', target: 'Nur eine: Sollen wir die englische Version gleich mitpräsentieren?', pt: 'Só uma: devemos apresentar a versão em inglês junto?' },
        { speaker: 'Katrin', target: 'Ja, das wäre sehr hilfreich. Danke für dein Mitdenken!', pt: 'Sim, isso ajudaria muito. Obrigada por pensar nisso!' }
      ]
    },
    {
      title: 'Entrevista inicial para vaga internacional',
      context: 'Conversa de apresentação com uma recrutadora de língua alemã.',
      lines: [
        { speaker: 'Recrutadora', target: 'Schön, dass es heute geklappt hat. Erzählen Sie mir kurz etwas über sich.', pt: 'Que bom que deu certo hoje. Conte um pouco sobre você.' },
        { speaker: 'Candidata', target: 'Gern. Ich arbeite seit vier Jahren im Bereich Datenanalyse und betreue internationale Projekte.', pt: 'Com prazer. Trabalho há quatro anos na área de análise de dados e atendo projetos internacionais.' },
        { speaker: 'Recrutadora', target: 'Warum interessiert Sie genau diese Stelle in unserem Unternehmen?', pt: 'Por que exatamente esta vaga na nossa empresa interessa a você?' },
        { speaker: 'Candidata', target: 'Mich überzeugt die Verbindung aus technischer Innovation und klarer Teamkultur.', pt: 'Me convence a combinação de inovação técnica e cultura de equipe clara.' },
        { speaker: 'Recrutadora', target: 'Wie schätzen Sie Ihre Deutschkenntnisse im Arbeitsalltag ein?', pt: 'Como você avalia seu nível de alemão no dia a dia de trabalho?' },
        { speaker: 'Candidata', target: 'Ich verstehe geschäftliche E-Mails sehr gut und übe aktiv das freie Sprechen in Meetings.', pt: 'Entendo e-mails profissionais muito bem e pratico ativamente falar com naturalidade em reuniões.' },
        { speaker: 'Recrutadora', target: 'Das klingt sehr vielversprechend. Wir melden uns bis Freitag bei Ihnen.', pt: 'Isso soa muito promissor. Entraremos em contato até sexta-feira.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional de apresentação e proposta',
      target: 'Betreff: Zusammenarbeit im Bereich [Área/Projeto]\n\nSehr geehrte Frau [Sobrenome],\n\nvielen Dank für das freundliche Gespräch gestern. Wie besprochen sende ich Ihnen im Anhang eine kurze Übersicht über meine bisherigen Projekte sowie einen Vorschlag für die nächsten Schritte.\n\nIch bin überzeugt, dass meine Erfahrung Ihr Team bei den kommenden Aufgaben zuverlässig unterstützen kann. Für Rückfragen oder einen kurzen Anschlusstermin stehe ich Ihnen jederzeit gern zur Verfügung.\n\nMit freundlichen Grüßen\n[Seu Nome]',
      pt: 'Assunto: Colaboração na área de [Área/Projeto]\n\nPrezada Sra. [Sobrenome],\n\nmuito obrigado pela conversa cordial de ontem. Conforme combinado, envio em anexo um breve resumo dos meus projetos anteriores e uma proposta para os próximos passos.\n\nEstou convencido de que minha experiência pode apoiar sua equipe de forma confiável nas próximas entregas. Fico à disposição a qualquer momento para dúvidas ou uma breve reunião de acompanhamento.\n\nAtenciosamente,\n[Seu Nome]'
    },
    {
      title: 'Mensagem objetiva para reagendar reunião',
      target: 'Hallo [Nome],\n\nleider kommt mir heute Nachmittag ein dringender Termin dazwischen. Könnten wir unser Gespräch von 15:00 Uhr auf morgen Vormittag um 10:30 Uhr verschieben?\n\nFalls diese Zeit nicht passt, schicken Sie mir gern zwei Alternativen. Vielen Dank für Ihr Verständnis!\n\nViele Grüße\n[Seu Nome]',
      pt: 'Olá [Nome],\n\ninfelizmente surgiu um compromisso urgente para mim hoje à tarde. Poderíamos adiar nossa conversa das 15h00 para amanhã de manhã às 10h30?\n\nCaso esse horário não funcione, fique à vontade para enviar duas alternativas. Muito obrigado pela compreensão!\n\nAbraços,\n[Seu Nome]'
    },
    {
      title: 'Solicitação de orçamento ou serviço em andamento',
      target: 'Guten Tag,\n\nich interessiere mich für Ihr Angebot zu [Serviço/Produto] und benötige vorab noch zwei kurze Informationen: Wie hoch sind die Gesamtkosten inklusive Versand und wie sieht die aktuelle Lieferzeit aus?\n\nIch freue mich auf Ihre Rückmeldung.\n\nMit besten Grüßen\n[Seu Nome]',
      pt: 'Boa tarde,\n\ntenho interesse na sua oferta de [Serviço/Produto] e preciso antes de duas informações rápidas: qual é o valor total com frete e qual é o prazo atual de entrega?\n\nAguardo seu retorno.\n\nCom os melhores cumprimentos,\n[Seu Nome]'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Saudações do dia e tom formal',
      focus: 'Aprenda a cumprimentar em diferentes horários usando "Guten Morgen", "Guten Tag" e "Guten Abend", além da diferença entre "Hallo" (informal) e saudações neutras.',
      examples: [
        { target: 'Guten Morgen, wie haben Sie geschlafen?', pt: 'Bom dia, como você dormiu?' },
        { target: 'Guten Tag, mein Name ist Sofia Mendes.', pt: 'Boa tarde, meu nome é Sofia Mendes.' },
        { target: 'Guten Abend, schön Sie wiederzusehen.', pt: 'Boa noite, que bom rever você.' },
        { target: 'Hallo zusammen, willkommen zur ersten Runde!', pt: 'Olá a todos, bem-vindos à primeira rodada!' },
        { target: 'Gute Nacht und schlaf gut.', pt: 'Boa noite e durma bem.' }
      ],
      exercise: 'Grave um áudio dizendo três saudações em alemão adequadas para manhã, tarde e noite no trabalho.'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Apresentação pessoal com heißen e sein',
      focus: 'Use "ich heiße" ou "ich bin" para dizer seu nome e "ich komme aus" para indicar país ou cidade de origem, lembrando que o verbo vem na 2a posição.',
      examples: [
        { target: 'Ich heiße Gabriel und komme aus Recife.', pt: 'Eu me chamo Gabriel e venho de Recife.' },
        { target: 'Das ist meine Kollegin Hannah aus Hamburg.', pt: 'Esta é minha colega Hannah de Hamburgo.' },
        { target: 'Wie heißen Sie mit Nachnamen?', pt: 'Qual é o seu sobrenome?' },
        { target: 'Ich wohne seit zwei Jahren in Curitiba.', pt: 'Moro há dois anos em Curitiba.' },
        { target: 'Freut mich sehr, Sie kennenzulernen.', pt: 'Muito prazer em conhecê-lo.' }
      ],
      exercise: 'Escreva duas frases dizendo seu nome, sua cidade de origem e onde mora atualmente.'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Pronomes pessoais e Sie versus du',
      focus: 'Distinga os pronomes "du" (você informal), "ihr" (vocês) e "Sie" (sempre com maiúscula para tratamento formal singular ou plural), e note a concordância verbal.',
      examples: [
        { target: 'Wo arbeiten Sie zurzeit?', pt: 'Onde o senhor ou a senhora trabalha atualmente?' },
        { target: 'Sprichst du schon ein wenig Deutsch?', pt: 'Você já fala um pouco de alemão?' },
        { target: 'Wir lernen gemeinsam jeden Dienstag.', pt: 'Nós aprendemos juntos toda terça-feira.' },
        { target: 'Wohnt ihr weit vom Zentrum entfernt?', pt: 'Vocês moram longe do centro?' },
        { target: 'Sie haben heute sehr klar erklärt.', pt: 'A senhora explicou com muita clareza hoje.' }
      ],
      exercise: 'Transforme a pergunta "Woher kommst du?" para a forma formal com Sie e responda em seguida.'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Soletrando nomes e o alfabeto alemão',
      focus: 'Pratique letras que mudam de som em relação ao português, como V (fau), W (ve), Y (üpsilon), J (iot) e Z (tset), essenciais ao telefone.',
      examples: [
        { target: 'Könnten Sie Ihren Namen bitte buchstabieren?', pt: 'Você poderia soletrar seu nome, por favor?' },
        { target: 'Mein Nachname beginnt mit einem W wie Walter.', pt: 'Meu sobrenome começa com W de Walter.' },
        { target: 'Schreibt man das Wort mit ä oder mit e?', pt: 'Escreve-se essa palavra com ä ou com e?' },
        { target: 'Die E-Mail-Adresse enthält einen Unterstrich.', pt: 'O endereço de e-mail contém um sublinhado.' },
        { target: 'Nach dem Doppelpunkt folgt eine große Zahl.', pt: 'Depois dos dois-pontos segue um número grande.' }
      ],
      exercise: 'Soletrar seu nome completo e seu endereço de e-mail em voz alta em alemão.'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Os tremas ä, ö, ü e a letra ß',
      focus: 'Os tremas alteram o significado das palavras (schon = já, schön = bonito). Já o ß marca vogal longa antes de som sibilante forte.',
      examples: [
        { target: 'Die große Straße führt direkt zum Markt.', pt: 'A rua grande leva diretamente ao mercado.' },
        { target: 'Ich finde das neue Büro sehr schön.', pt: 'Eu acho o novo escritório muito bonito.' },
        { target: 'Bitte schließen Sie die Tür leise.', pt: 'Por favor, feche a porta devagar.' },
        { target: 'Spät am Abend ist es draußen ruhig.', pt: 'Tarde da noite está tranquilo lá fora.' },
        { target: 'Mein Bruder trägt einen grünen Pullover.', pt: 'Meu irmão veste um suéter verde.' }
      ],
      exercise: 'Leia as palavras "schon / schön", "Mutter / Mütter" e "zahlen / zählen" exagerando o arredondamento labial.'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Os três artigos der, die e das',
      focus: 'No alemão existem três gêneros gramaticais: masculino (der), feminino (die) e neutro (das), além de "die" para todo plural.',
      examples: [
        { target: 'Der Kaffee auf dem Tisch ist noch heiß.', pt: 'O café sobre a mesa ainda está quente.' },
        { target: 'Die Antwort auf deine Frage kommt gleich.', pt: 'A resposta para a sua pergunta chega já.' },
        { target: 'Das Fenster im Flur klemmt ein bisschen.', pt: 'A janela no corredor está emperrando um pouco.' },
        { target: 'Die Bücher liegen oben im Regal.', pt: 'Os livros estão em cima na estante.' },
        { target: 'Ein guter Stuhl schont den Rücken.', pt: 'Uma boa cadeira poupa as costas.' }
      ],
      exercise: 'Liste cinco objetos ao seu redor com o artigo definido correto e a inicial maiúscula.'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Números de 0 a 100 e ordem invertida',
      focus: 'A partir de 21, o alemão lê primeiro a unidade e depois a dezena ligadas por "und": vierundzwanzig (quatro e vinte = 24).',
      examples: [
        { target: 'Der Kurs beginnt in achtzehn Tagen.', pt: 'O curso começa em dezoito dias.' },
        { target: 'Meine Schwester wird nächste Woche vierundzwanzig.', pt: 'Minha irmã faz vinte e quatro anos na semana que vem.' },
        { target: 'Insgesamt brauchen wir siebenunddreißig Stühle.', pt: 'No total precisamos de trinta e sete cadeiras.' },
        { target: 'Auf Seite zweiundfünfzig steht eine Tabelle.', pt: 'Na página cinquenta e dois há uma tabela.' },
        { target: 'Der Eintritt kostet genau neunundachtzig Euro.', pt: 'A entrada custa exatamente oitenta e nove euros.' }
      ],
      exercise: 'Diga em voz alta o seu ano de nascimento (em dezenas) e três números de telefone em alemão.'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Perguntas com W (wer, was, wo, wann, wie)',
      focus: 'Perguntas abertas começam com o pronome interrogativo na 1a posição e o verbo conjugado imediatamente na 2a posição.',
      examples: [
        { target: 'Wer organisiert das Treffen am Freitag?', pt: 'Quem organiza o encontro na sexta-feira?' },
        { target: 'Was bedeutet dieser Ausdruck auf Deutsch?', pt: 'O que significa esta expressão em alemão?' },
        { target: 'Wo liegt der nächste Bahnhof?', pt: 'Onde fica a estação de trem mais próxima?' },
        { target: 'Wann startet der Flug nach Frankfurt?', pt: 'Quando parte o voo para Frankfurt?' },
        { target: 'Warum brauchst du ein neues Passwort?', pt: 'Por que você precisa de uma nova senha?' }
      ],
      exercise: 'Crie três perguntas abertas para fazer a um novo colega alemão na primeira conversa.'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Cortesia, pedidos de desculpas e agradecimentos',
      focus: 'Combinar "bitte", "danke" e "Entschuldigung" com entonação suave torna sua fala naturalmente educada na Alemanha, Áustria e Suíça.',
      examples: [
        { target: 'Entschuldigung, darf ich hier kurz durchgehen?', pt: 'Com licença, posso passar rapidamente por aqui?' },
        { target: 'Vielen Dank für Ihre Geduld und Zeit.', pt: 'Muito obrigado pela sua paciência e tempo.' },
        { target: 'Es tut mir leid, ich habe Sie nicht gehört.', pt: 'Sinto muito, eu não ouvi você.' },
        { target: 'Könnten Sie das bitte etwas langsamer sagen?', pt: 'Poderia dizer isso um pouco mais devagar, por favor?' },
        { target: 'Kein Problem, das kann jedem passieren.', pt: 'Sem problema, isso pode acontecer com qualquer um.' }
      ],
      exercise: 'Simule pedir para alguém repetir uma frase mais devagar em uma chamada de voz.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Sons, Alfabeto e Primeiros Contatos',
      title: 'Despedidas naturais e negação básica com nicht',
      focus: 'Em despedidas, "Auf Wiedersehen" serve para situações formais e "Auf Wiederhören" exclusivamente para ligações telefônicas. Use "nicht" para negar verbos e adjetivos.',
      examples: [
        { target: 'Ich verstehe diesen Satz noch nicht vollständig.', pt: 'Ainda não entendo esta frase completamente.' },
        { target: 'Heute regnet es hier zum Glück nicht.', pt: 'Hoje felizmente não chove aqui.' },
        { target: 'Bis morgen früh, komm gut nach Hause!', pt: 'Até amanhã de manhã, volte bem para casa!' },
        { target: 'Auf Wiederhören, Frau Keller!', pt: 'Até a próxima ligação, Sra. Keller!' },
        { target: 'Mach es gut und hab ein schönes Wochenende!', pt: 'Tudo de bom e tenha um ótimo fim de semana!' }
      ],
      exercise: 'Escreva duas formas de se despedir: uma de um cliente ao telefone e outra de um amigo.'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Verbos separáveis na rotina da manhã',
      focus: 'Em verbos como aufstehen (levantar), duschen (tomar banho) e frühstücken (tomar café), o prefixo separável vai para o fim da oração.',
      examples: [
        { target: 'Unter der Woche stehe ich um sechs Uhr auf.', pt: 'Durante a semana eu acordo às seis horas.' },
        { target: 'Mein Wecker klingelt jeden Werktag zweimal.', pt: 'Meu despertador toca duas vezes em todo dia útil.' },
        { target: 'Nach dem Aufstehen mache ich sofort das Bett.', pt: 'Depois de levantar, arrumo a cama imediatamente.' },
        { target: 'Ich ziehe mich schnell an und trinke Tee.', pt: 'Eu me visto rápido e tomo chá.' },
        { target: 'Um Viertel vor acht verlasse ich die Wohnung.', pt: 'Às sete e quarenta e cinco eu saio do apartamento.' }
      ],
      exercise: 'Conte em três frases a ordem exata da sua primeira hora depois de acordar.'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Horas oficiais e horas do dia a dia',
      focus: 'Na fala cotidiana, "halb acht" significa 7h30 (metade até as oito!), e não 8h30. Em horários oficiais de trem ou agenda, usa-se o formato 24h.',
      examples: [
        { target: 'Der Termin beginnt pünktlich um halb zehn.', pt: 'O compromisso começa pontualmente às nove e meia.' },
        { target: 'Es ist schon zwanzig Minuten nach vier.', pt: 'Já são vinte minutos passados das quatro.' },
        { target: 'Der letzte Bus fährt um dreiundzwanzig Uhr fünfzehn.', pt: 'O último ônibus sai às vinte e três horas e quinze.' },
        { target: 'Wir treffen uns kurz vor Mittag im Park.', pt: 'Nós nos encontramos pouco antes do meio-dia no parque.' },
        { target: 'Hast du gegen fünf Uhr zehn Minuten Zeit?', pt: 'Você tem dez minutos por volta das cinco horas?' }
      ],
      exercise: 'Escreva por extenso em alemão os horários 06:30, 14:45 e 19:15 no formato cotidiano e no oficial.'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana e partes do dia com am',
      focus: 'Use a preposição "am" antes de dias da semana e partes do dia (am Montag, am Nachmittag), mas exceção obrigatória: "in der Nacht".',
      examples: [
        { target: 'Am Montagmorgen sortiere ich meine Aufgaben.', pt: 'Na segunda de manhã eu organizo minhas tarefas.' },
        { target: 'Mittwochs gehe ich abends zum Schwimmtraining.', pt: 'Às quartas eu vou à noite para o treino de natação.' },
        { target: 'Am Donnerstag haben wir eine lange Schicht.', pt: 'Na quinta-feira temos um turno longo.' },
        { target: 'In der Nacht war der Himmel völlig klar.', pt: 'Durante a noite o céu estava completamente limpo.' },
        { target: 'Sonntags frühstückt meine Familie sehr spät.', pt: 'Aos domingos minha família toma café muito tarde.' }
      ],
      exercise: 'Monte uma mini agenda de segunda a sexta com uma atividade real para cada dia usando "am".'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses, datas ordinais e estações do ano',
      focus: 'Meses e estações usam "im" (im Mai, im Winter). Datas em alemão levam ponto após o número e terminação ordinal (am 3. März).',
      examples: [
        { target: 'Im Februar planen wir unsere Sommerferien.', pt: 'Em fevereiro planejamos nossas férias de verão.' },
        { target: 'Der Vertrag läuft am dreißigsten Juni aus.', pt: 'O contrato vence no dia trinta de junho.' },
        { target: 'Im Herbst fallen die Blätter sehr früh.', pt: 'No outono as folhas caem muito cedo.' },
        { target: 'Ab dem ersten Oktober gelten neue Zeiten.', pt: 'A partir do primeiro de outubro valem novos horários.' },
        { target: 'Im Frühling fahre ich lieber mit dem Rad.', pt: 'Na primavera eu prefiro andar de bicicleta.' }
      ],
      exercise: 'Diga sua data de aniversário e a estação do ano em que você se sente mais produtivo.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Frequência: immer, oft, manchmal, selten, nie',
      focus: 'Advérbios de frequência costumam ficar logo após o verbo conjugado na frase principal e estruturam hábitos com precisão.',
      examples: [
        { target: 'Ich koche unter der Woche fast immer selbst.', pt: 'Durante a semana eu quase sempre cozinho sozinho.' },
        { target: 'Wir rufen unsere Großeltern jeden Sonntag an.', pt: 'Nós ligamos para nossos avós todo domingo.' },
        { target: 'Manchmal arbeite ich nachmittags in der Bibliothek.', pt: 'Às vezes trabalho à tarde na biblioteca.' },
        { target: 'Mein Nachbar trinkt abends sehr selten Kaffee.', pt: 'Meu vizinho bebe café à noite muito raramente.' },
        { target: 'Er vergisst nie seine Kopfhörer im Büro.', pt: 'Ele nunca esquece os fones de ouvido no escritório.' }
      ],
      exercise: 'Descreva cinco hábitos seus usando cada um dos advérbios: immer, oft, manchmal, selten e nie.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcando e confirmando compromissos',
      focus: 'Verbos como vereinbaren (combinar), bestätigen (confirmar) e verschieben (adiar) são a base para controlar sua agenda em alemão.',
      examples: [
        { target: 'Wollen wir einen Termin für nächste Woche vereinbaren?', pt: 'Vamos marcar um horário para a semana que vem?' },
        { target: 'Ich bestätige hiermit unser Treffen um vierzehn Uhr.', pt: 'Confirmo por meio desta nosso encontro às quatorze horas.' },
        { target: 'Passt dir der Dienstagvormittag gegen elf Uhr?', pt: 'Terça de manhã por volta das onze funciona para você?' },
        { target: 'Ich trage den Termin sofort in meinen Kalender ein.', pt: 'Vou registrar o compromisso imediatamente no meu calendário.' },
        { target: 'Am Nachmittag bin ich leider komplett ausgebucht.', pt: 'À tarde infelizmente estou completamente sem horários.' }
      ],
      exercise: 'Proponha um horário e uma alternativa para um café ou reunião de 30 minutos.'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Desmarcando e reagendando sem grosseria',
      focus: 'Use "leider" (infelizmente) e "absagen" (cancelar) ou "verschieben" (remarcar) mantendo o motivo curto e educado.',
      examples: [
        { target: 'Leider muss ich unseren Termin heute absagen.', pt: 'Infelizmente preciso cancelar nosso compromisso hoje.' },
        { target: 'Können wir das Gespräch auf Freitag verschieben?', pt: 'Podemos adiar a conversa para sexta-feira?' },
        { target: 'Mein Zug hat Verspätung, ich komme zehn Minuten später.', pt: 'Meu trem está atrasado, chegarei dez minutos depois.' },
        { target: 'Ich hoffe, diese Änderung stört deine Planung nicht.', pt: 'Espero que esta mudança não atrapalhe seu planejamento.' },
        { target: 'Sobald ich frei bin, melde ich mich kurz.', pt: 'Assim que eu estiver livre, mando um aviso rápido.' }
      ],
      exercise: 'Escreva uma mensagem curta desmarcando um encontro por atraso no trânsito.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Passado cotidiano com Perfekt (haben e sein)',
      focus: 'Na fala alemã, o passado mais usado é o Perfekt: auxiliar haben/sein na 2a posição e particípio no final. Verbos de movimento ou mudança usam sein.',
      examples: [
        { target: 'Gestern habe ich zwei Stunden lang gelesen.', pt: 'Ontem eu li durante duas horas.' },
        { target: 'Am Samstag sind wir an den See gefahren.', pt: 'No sábado nós fomos para o lago.' },
        { target: 'Hast du heute Morgen die Fenster geöffnet?', pt: 'Você abriu as janelas hoje de manhã?' },
        { target: 'Sie ist sehr spät nach Hause zurückgekommen.', pt: 'Ela voltou para casa muito tarde.' },
        { target: 'Wir haben einen tollen Film zusammen angeschaut.', pt: 'Assistimos a um ótimo filme juntos.' }
      ],
      exercise: 'Conte o que você fez ontem em três frases usando o Perfekt com haben ou sein.'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Verbos modais können, müssen e wollen',
      focus: 'Com verbo modal na 2a posição, o verbo principal fica no infinitivo lá no final da frase, sem sofrer conjugação.',
      examples: [
        { target: 'Ich muss heute noch die Rechnungen bezahlen.', pt: 'Hoje ainda preciso pagar as contas.' },
        { target: 'Kannst du mir morgen beim Umzug helfen?', pt: 'Você pode me ajudar amanhã na mudança?' },
        { target: 'Wir wollen dieses Jahr mehr Zeit draußen verbringen.', pt: 'Queremos passar mais tempo ao ar livre este ano.' },
        { target: 'Darf man hier nach zwanzig Uhr parken?', pt: 'É permitido estacionar aqui depois das vinte horas?' },
        { target: 'Du sollst mehr Pausen zwischen den Terminen machen.', pt: 'Você deve fazer mais pausas entre os compromissos.' }
      ],
      exercise: 'Escreva uma obrigação (müssen), uma capacidade (können) e um desejo (wollen) para esta semana.'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Planejando o fim de semana e tempo livre',
      focus: 'Use o presente com marcador de tempo futuro ("Nächstes Wochenende...") ou "werden + infinitivo" para falar de planos.',
      examples: [
        { target: 'Am Samstag wollen wir auf dem Flohmarkt stöbern.', pt: 'No sábado queremos garimpar no mercado de pulgas.' },
        { target: 'Bei gutem Wetter grillen wir im Garten.', pt: 'Se o tempo estiver bom, faremos churrasco no jardim.' },
        { target: 'Am Sonntagnachmittag besuche ich meine Tante.', pt: 'No domingo à tarde vou visitar minha tia.' },
        { target: 'Wirst du das ganze Wochenende in der Stadt bleiben?', pt: 'Você vai ficar o fim de semana inteiro na cidade?' },
        { target: 'Ich brauche endlich einen Tag ohne Wecker.', pt: 'Eu preciso finalmente de um dia sem despertador.' }
      ],
      exercise: 'Descreva em quatro linhas como seria um fim de semana ideal para você.'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e mobiliário no dativo',
      focus: 'Para localização parada ("onde?"), preposições como in, an, auf e unter pedem dativo: in der Küche, im Wohnzimmer, auf dem Sofa.',
      examples: [
        { target: 'Im Wohnzimmer steht ein breites graues Sofa.', pt: 'Na sala de estar há um sofá cinza largo.' },
        { target: 'In der Küche riecht es schon nach Zimt.', pt: 'Na cozinha já tem cheiro de canela.' },
        { target: 'Das kleine Bad hat leider kein Tageslicht.', pt: 'O banheiro pequeno infelizmente não tem luz natural.' },
        { target: 'Unser Schlafzimmer liegt ruhig zum Innenhof.', pt: 'Nosso quarto fica virado tranquilamente para o pátio interno.' },
        { target: 'Auf dem Balkon wachsen Tomaten und Basilikum.', pt: 'Na varanda crescem tomates e manjericão.' }
      ],
      exercise: 'Descreva três cômodos da sua casa dizendo um móvel ou detalhe de cada um no dativo.'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Posição fixa versus movimento (Wo e Wohin)',
      focus: 'Preposições de dois casos usam dativo para posição parada (Wo?) e acusativo para direção ou movimento (Wohin?).',
      examples: [
        { target: 'Ich stelle die Vase auf den runden Tisch.', pt: 'Eu coloco o vaso sobre a mesa redonda.' },
        { target: 'Die Vase steht jetzt auf dem runden Tisch.', pt: 'O vaso está agora sobre a mesa redonda.' },
        { target: 'Er hängt seinen Mantel in den Schrank.', pt: 'Ele pendura o casaco dentro do armário.' },
        { target: 'Die Katze schläft zufrieden unter dem Stuhl.', pt: 'O gato dorme satisfeito embaixo da cadeira.' },
        { target: 'Leg dein Handy bitte neben die Tastatur.', pt: 'Coloque seu celular ao lado do teclado, por favor.' }
      ],
      exercise: 'Crie um par de frases usando "auf": uma colocando um livro na mesa e outra dizendo onde ele está.'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família, parentes e possessivos mein, dein, sein',
      focus: 'Os pronomes possessivos acompanham o gênero e o caso do substantivo que possuem (meine Mutter, mein Vater, meinen Bruder).',
      examples: [
        { target: 'Meine ältere Schwester lebt seit langem in Wien.', pt: 'Minha irmã mais velha mora há muito tempo em Viena.' },
        { target: 'Seine Eltern feiern bald ihren vierzigsten Hochzeitstag.', pt: 'Os pais dele comemoram logo os quarenta anos de casados.' },
        { target: 'Unsere Oma erzählt gern Geschichten aus ihrer Jugend.', pt: 'Nossa avó gosta de contar histórias da juventude dela.' },
        { target: 'Hast du ein Foto von deinem Neffen dabei?', pt: 'Você tem uma foto do seu sobrinho aí?' },
        { target: 'Mein Schwiegervater backt das beste Brot.', pt: 'Meu sogro assa o melhor pão.' }
      ],
      exercise: 'Apresente três membros da sua família dizendo parentesco, onde moram e um hábito.'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas e divisão de rotina',
      focus: 'Domine expressões cotidianas como Staub saugen (aspirar), Wäsche waschen (lavar roupa), aufräumen (arrumar) e Müll rausbringen (levar o lixo).',
      examples: [
        { target: 'Wer bringt heute Abend den Müll raus?', pt: 'Quem leva o lixo para fora hoje à noite?' },
        { target: 'Ich muss noch die weiße Wäsche waschen.', pt: 'Ainda preciso lavar a roupa branca.' },
        { target: 'Nach dem Kochen räume ich die Arbeitsplatte auf.', pt: 'Depois de cozinhar, arrumo a bancada.' },
        { target: 'Am Freitag saugt Jonas alle Teppiche im Flur.', pt: 'Na sexta-feira Jonas aspira todos os tapetes do corredor.' },
        { target: 'Wir putzen das Fenster einmal im Monat.', pt: 'Nós limpamos a janela uma vez por mês.' }
      ],
      exercise: 'Escreva quem faz três tarefas domésticas aí onde você mora usando verbos no presente.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convivência com vizinhos e regras do prédio',
      focus: 'Na Alemanha, termos como Hausordnung (regulamento do prédio), Ruhezeit (horário de silêncio) e Paket annehmen (receber encomenda) são muito comuns.',
      examples: [
        { target: 'Könnten Sie morgen ein Paket für mich annehmen?', pt: 'Você poderia receber uma encomenda para mim amanhã?' },
        { target: 'Ab zweiundzwanzig Uhr beginnt im Haus die Ruhezeit.', pt: 'A partir das vinte e duas horas começa o horário de silêncio no prédio.' },
        { target: 'Unser neuer Nachbar von oben ist sehr hilfsbereit.', pt: 'Nosso novo vizinho de cima é muito prestativo.' },
        { target: 'Die Haustür schließt abends nicht mehr richtig.', pt: 'A porta de entrada do prédio não fecha mais direito à noite.' },
        { target: 'Im Treppenhaus steht ein Fahrrad vor dem Keller.', pt: 'Na escadaria há uma bicicleta em frente ao porão.' }
      ],
      exercise: 'Redija um bilhete curto e simpático avisando os vizinhos que você vai receber amigos no sábado.'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Aluguel, contrato e problemas no apartamento',
      focus: 'Vocabulário essencial de moradia: Kaltmiete (aluguel sem custos), Nebenkosten (encargos), Heizung (aquecimento) e Vermieter (proprietário).',
      examples: [
        { target: 'In der Warmmiete sind Heizung und Wasser enthalten.', pt: 'No aluguel total já estão incluídos aquecimento e água.' },
        { target: 'Die Kaution beträgt genau zwei Monatsmieten.', pt: 'A caução equivale exatamente a dois meses de aluguel.' },
        { target: 'Der Wasserhahn im Bad tropft seit gestern.', pt: 'A torneira do banheiro está pingando desde ontem.' },
        { target: 'Ich schreibe dem Vermieter sofort eine kurze Nachricht.', pt: 'Vou escrever imediatamente uma mensagem curta ao proprietário.' },
        { target: 'Ab welchem Datum ist die Wohnung bezugsfrei?', pt: 'A partir de qual data o apartamento está disponível para entrar?' }
      ],
      exercise: 'Escreva duas frases relatando um pequeno defeito na casa e pedindo reparo ao proprietário.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrevendo personalidade e aparência',
      focus: 'Use "sein" com adjetivos de personalidade sem declinação e "haben" com características físicas no acusativo.',
      examples: [
        { target: 'Laura ist geduldig, ehrlich und unglaublich kreativ.', pt: 'Laura é paciente, honesta e incrivelmente criativa.' },
        { target: 'Mein bester Freund hat lockige dunkle Haare.', pt: 'Meu melhor amigo tem cabelos escuros cacheados.' },
        { target: 'Du wirkst heute sehr entspannt und ausgeschlafen.', pt: 'Você parece hoje muito relaxado e descansado.' },
        { target: 'Er trägt fast immer eine runde Brille.', pt: 'Ele usa quase sempre óculos redondos.' },
        { target: 'Zuverlässige Menschen schätze ich im Alltag besonders.', pt: 'Valorizo especialmente pessoas confiáveis no dia a dia.' }
      ],
      exercise: 'Descreva uma pessoa admirada por você usando três adjetivos de caráter e dois detalhes físicos.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convites, visitas e hospitalidade',
      focus: 'Saiba convidar ("einladen") e reagir a convites aceitando com entusiasmo ou agradecendo com jeitinho.',
      examples: [
        { target: 'Ich möchte euch am Samstag zum Abendessen einladen.', pt: 'Quero convidar vocês para jantar no sábado.' },
        { target: 'Soll ich einen Salat oder etwas zu trinken mitbringen?', pt: 'Devo levar uma salada ou algo para beber?' },
        { target: 'Fühl dich wie zu Hause und setz dich.', pt: 'Sinta-se em casa e sente-se.' },
        { target: 'Danke für die Einladung, ich komme wirklich gern.', pt: 'Obrigado pelo convite, vou com muito prazer.' },
        { target: 'Nächstes Mal treffen wir uns bei mir.', pt: 'Da próxima vez nos encontramos na minha casa.' }
      ],
      exercise: 'Convide um amigo para jantar na sua casa dizendo o dia, o horário e o que vai preparar.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Sentimentos, empatia e notícias pessoais',
      focus: 'Expressões reflexivas como "sich freuen auf" (estar animado para o futuro) e "sich freuen über" (ficar feliz com algo já ocorrido).',
      examples: [
        { target: 'Ich freue mich sehr auf deinen Besuch im Juli.', pt: 'Estou muito animado para a sua visita em julho.' },
        { target: 'Sie hat sich über deine Blumen riesig gefreut.', pt: 'Ela ficou imensamente feliz com as suas flores.' },
        { target: 'Es tut mir leid zu hören, dass du Stress hast.', pt: 'Sinto muito em saber que você está passando por estresse.' },
        { target: 'Herzlichen Glückwunsch zur neuen Wohnung!', pt: 'Parabéns pelo novo apartamento!' },
        { target: 'Ich bin stolz darauf, wie weit du gekommen bist.', pt: 'Tenho orgulho de quão longe você chegou.' }
      ],
      exercise: 'Escreva uma frase com "sich freuen auf" e outra com "sich freuen über".'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Resolvendo pequenos desentendimentos',
      focus: 'Comunicação clara usa frases com "Ich" ("Ich fühle mich...") e evita acusações diretas, facilitando acordos.',
      examples: [
        { target: 'Ich glaube, wir haben da etwas falsch verstanden.', pt: 'Acho que entendemos alguma coisa errado aí.' },
        { target: 'Lass uns in Ruhe darüber reden, wenn wir Zeit haben.', pt: 'Vamos conversar com calma sobre isso quando tivermos tempo.' },
        { target: 'Mir ist wichtig, dass wir offen miteinander sprechen.', pt: 'Para mim é importante que falemos abertamente um com o outro.' },
        { target: 'Ich wollte dich damit wirklich nicht verletzen.', pt: 'Eu realmente não quis magoar você com isso.' },
        { target: 'Danke, dass du dir meine Sichtweise angehört hast.', pt: 'Obrigado por ter ouvido o meu ponto de vista.' }
      ],
      exercise: 'Reescreva uma reclamação tensa como uma frase calma começando com "Mir ist wichtig, dass...".'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No supermercado: alimentos e quantidades',
      focus: 'Em alemão, unidades de medida ficam sem "von" nem plural: zwei Liter Milch, ein Kilo Äpfel, eine Packung Reis.',
      examples: [
        { target: 'Ich brauche ein Kilo Tomaten und zwei Gurken.', pt: 'Preciso de um quilo de tomates e dois pepinos.' },
        { target: 'Hast du an die Tüte für das Gemüse gedacht?', pt: 'Você lembrou da sacola para os legumes?' },
        { target: 'Der Frischkäse steht hinten im Kühlregal.', pt: 'O queijo cremoso fica lá atrás na prateleira refrigerada.' },
        { target: 'Wir nehmen noch eine Packung Nudeln mit.', pt: 'Vamos levar também um pacote de macarrão.' },
        { target: 'Ist der Orangensaft hier ohne Zuckerzusatz?', pt: 'Este suco de laranja aqui é sem adição de açúcar?' }
      ],
      exercise: 'Monte uma lista de compras com cinco itens usando quantidades em alemão.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Na padaria alemã: pães, doces e pedidos',
      focus: 'Use "Ich hätte gern..." (eu gostaria) ou "Ich nehme..." (eu vou levar), formas bem mais educadas do que "Ich will...".',
      examples: [
        { target: 'Ich hätte gern vier Vollkornbrötchen und eine Brezel.', pt: 'Eu gostaria de quatro pãezinhos integrais e um pretzel.' },
        { target: 'Könnten Sie das Bauernbrot bitte schneiden?', pt: 'A senhora poderia fatiar o pão rústico, por favor?' },
        { target: 'Sind in diesem Gebäck Nüsse oder Mandeln?', pt: 'Há nozes ou amêndoas neste doce?' },
        { target: 'Darf ich noch zwei Croissants für später einpacken lassen?', pt: 'Posso pedir para embalar mais dois croissants para mais tarde?' },
        { target: 'Das wäre alles, vielen Dank.', pt: 'Isso seria tudo, muito obrigado.' }
      ],
      exercise: 'Escreva um pedido completo em uma padaria com dois tipos de pão, uma bebida e o pedido de fatiar.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Restaurante: reserva, mesa e cardápio',
      focus: 'Peça "die Speisekarte" (cardápio) e informe alergias ou preferências alimentares com clareza antes de pedir.',
      examples: [
        { target: 'Haben Sie noch einen Tisch für zwei Personen frei?', pt: 'Vocês ainda têm uma mesa livre para duas pessoas?' },
        { target: 'Können wir bitte draußen auf der Terrasse sitzen?', pt: 'Podemos sentar lá fora no terraço, por favor?' },
        { target: 'Was können Sie heute besonders empfehlen?', pt: 'O que você pode recomendar especialmente hoje?' },
        { target: 'Ich bin Vegetarier und esse kein Fleisch.', pt: 'Eu sou vegetariano e não como carne.' },
        { target: 'Wäre es möglich, das Gericht ohne Knoblauch zu bekommen?', pt: 'Seria possível pedir o prato sem alho?' }
      ],
      exercise: 'Faça o pedido de uma entrada, prato principal e uma restrição alimentar em voz alta.'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pagando a conta, divisão e gorjeta',
      focus: 'Na Alemanha, você não deixa gorjeta na mesa: diz diretamente o valor arredondado ao pagar ("Stimmt so" ou "Machen Sie zwanzig").',
      examples: [
        { target: 'Entschuldigung, wir möchten gern zahlen.', pt: 'Com licença, gostaríamos de pagar.' },
        { target: 'Zahlen Sie zusammen oder getrennt?', pt: 'Vocês pagam junto ou separado?' },
        { target: 'Machen Sie bitte achtzehn Euro, der Rest ist für Sie.', pt: 'Faça dezoito euros, por favor; o resto é para você.' },
        { target: 'Stimmt so, vielen Dank für den netten Service.', pt: 'Pode ficar com o troco, muito obrigado pelo ótimo atendimento.' },
        { target: 'Könnte ich eine Quittung für die Firma bekommen?', pt: 'Poderia me dar um recibo para a empresa?' }
      ],
      exercise: 'Pratique arredondar uma conta de 13,40 EUR para 15 EUR e outra de 27,80 EUR para 30 EUR.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Gostos, sabores e receitas simples',
      focus: 'Adjetivos de sabor como scharf (apimentado), salzig (salgado), sauer (azedo), süß (doce) e lecker (delicioso) descrevem pratos com naturalidade.',
      examples: [
        { target: 'Die Suppe schmeckt hervorragend und ist leicht scharf.', pt: 'A sopa está excelente e levemente apimentada.' },
        { target: 'Mir fehlt in dieser Soße noch etwas Salz.', pt: 'Para mim ainda falta um pouco de sal neste molho.' },
        { target: 'Ich trinke morgens am liebsten ungesüßten Filterkaffee.', pt: 'De manhã eu prefiro beber café coado sem açúcar.' },
        { target: 'Erst brät man die Zwiebeln in Olivenöl an.', pt: 'Primeiro se refoga a cebola no azeite de oliva.' },
        { target: 'Der Kuchen ist außen knusprig und innen weich.', pt: 'O bolo está crocante por fora e macio por dentro.' }
      ],
      exercise: 'Explique em três frases um prato brasileiro que você gosta, citando sabor e textura.'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras de roupas, tamanhos e provador',
      focus: 'Use "passen" (servir no tamanho) e "stehen" (ficar bem em alguém), ambos com pronome no dativo (Es passt mir gut).',
      examples: [
        { target: 'Haben Sie diese Jacke auch eine Nummer größer?', pt: 'Vocês têm esta jaqueta em um tamanho maior também?' },
        { target: 'Wo sind hier die Umkleidekabinen?', pt: 'Onde ficam os provadores aqui?' },
        { target: 'Diese Hose passt mir leider nicht an der Hüfte.', pt: 'Esta calça infelizmente não serve no meu quadril.' },
        { target: 'Dunkelblau steht dir wirklich ausgezeichnet.', pt: 'Azul-escuro fica realmente excelente em você.' },
        { target: 'Ich schaue mich erst einmal nur ein bisschen um.', pt: 'Por enquanto vou apenas dar uma olhada.' }
      ],
      exercise: 'Simule pedir outra cor e outro tamanho para uma camisa que ficou apertada.'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, descontos e comparação de produtos',
      focus: 'Use o comparativo com "-er + als" (günstiger als) e o superlativo com "am -sten" (am besten, am teuersten).',
      examples: [
        { target: 'Dieses Modell ist deutlich günstiger als das andere.', pt: 'Este modelo é claramente mais barato que o outro.' },
        { target: 'Gibt es auf reduzierte Ware noch Garantie?', pt: 'Ainda há garantia em produtos em promoção?' },
        { target: 'Am besten gefällt mir die leichtere Variante.', pt: 'A que mais me agrada é a versão mais leve.' },
        { target: 'Der Unterschied beim Preis lohnt sich hier nicht.', pt: 'A diferença no preço não compensa aqui.' },
        { target: 'Sind die Schuhe aus echtem Leder gefertigt?', pt: 'Os sapatos são feitos de couro legítimo?' }
      ],
      exercise: 'Compare dois produtos que você usa com frequência dizendo qual é mais barato, melhor ou mais prático.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Trocas, devoluções e nota fiscal',
      focus: 'Guarde sempre o "Kassenbon" (cupom fiscal) para trocas ("umtauschen") ou devoluções ("zurückgeben") em loja física ou online.',
      examples: [
        { target: 'Ich möchte diesen Pullover gern gegen eine kleinere Größe umtauschen.', pt: 'Gostaria de trocar este suéter por um tamanho menor.' },
        { target: 'Hier ist der Kassenbon von letzter Woche.', pt: 'Aqui está a nota fiscal da semana passada.' },
        { target: 'Das Ladegerät funktioniert leider nicht mehr richtig.', pt: 'O carregador infelizmente não está mais funcionando direito.' },
        { target: 'Bekomme ich das Geld zurück oder einen Gutschein?', pt: 'Eu recebo o dinheiro de volta ou um vale-compras?' },
        { target: 'Das Rücksendeetikett lag bereits im Paket.', pt: 'A etiqueta de devolução já estava dentro do pacote.' }
      ],
      exercise: 'Escreva uma frase explicando um defeito em um fone de ouvido e pedindo reembolso ou troca.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, conta corrente e transferências',
      focus: 'Palavras úteis do sistema financeiro europeu: Girokonto (conta corrente), Überweisung (transferência), IBAN e Gebühren (taxas).',
      examples: [
        { target: 'Ich möchte ein kostenloses Girokonto eröffnen.', pt: 'Quero abrir uma conta corrente gratuita.' },
        { target: 'Die Überweisung dauert meist ein bis zwei Werktage.', pt: 'A transferência leva normalmente de um a dois dias úteis.' },
        { target: 'Wo finde ich den nächsten Geldautomaten?', pt: 'Onde encontro o caixa eletrônico mais próximo?' },
        { target: 'Bitte prüfen Sie noch einmal die IBAN auf dem Beleg.', pt: 'Por favor, confira novamente o IBAN no comprovante.' },
        { target: 'Bei diesem Tarif fallen keine monatlichen Gebühren an.', pt: 'Neste plano não há cobrança de taxas mensais.' }
      ],
      exercise: 'Formule duas perguntas para fazer ao atendente de um banco antes de abrir uma conta.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Orçamento pessoal, economia e metas financeiras',
      focus: 'Verbos como sparen (economizar), ausgeben (gastar), anlegen (investir) e kündigen (cancelar assinatura) organizam a vida financeira.',
      examples: [
        { target: 'Ich lege jeden Monat einen festen Betrag zurück.', pt: 'Eu guardo todo mês um valor fixo.' },
        { target: 'Wir geben weniger für Lieferessen aus als früher.', pt: 'Gastamos menos com comida por entrega do que antes.' },
        { target: 'Hast du das alte Abo schon rechtzeitig gekündigt?', pt: 'Você já cancelou a assinatura antiga no prazo?' },
        { target: 'Ein kleines Polster gibt im Notfall viel Sicherheit.', pt: 'Uma pequena reserva dá muita segurança em emergências.' },
        { target: 'Am Monatsende prüfe ich alle Ausgaben im Detail.', pt: 'No fim do mês reviso todas as despesas em detalhe.' }
      ],
      exercise: 'Escreva três metas financeiras curtas usando sparen, kündigen e zurücklegen.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedindo e entendendo direções na rua',
      focus: 'Preposições de trajeto: geradeaus (em frente), links abbiegen (virar à esquerda), rechts (direita), an der Ampel (no semáforo).',
      examples: [
        { target: 'Gehen Sie immer geradeaus bis zur großen Kreuzung.', pt: 'Siga sempre em frente até o cruzamento grande.' },
        { target: 'Nach der Apotheke biegen Sie sofort links ab.', pt: 'Depois da farmácia vire imediatamente à esquerda.' },
        { target: 'Die Post liegt direkt gegenüber dem Rathaus.', pt: 'O correio fica bem em frente à prefeitura.' },
        { target: 'Zu Fuß brauchen Sie etwa zwölf Minuten dorthin.', pt: 'A pé você leva cerca de doze minutos até lá.' },
        { target: 'Folgen Sie einfach den Schildern Richtung Altstadt.', pt: 'Siga apenas as placas na direção do centro histórico.' }
      ],
      exercise: 'Explique o caminho a pé da sua casa até a padaria ou mercado mais próximo.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Transporte público: metrô, ônibus e bonde',
      focus: 'Note os prefixos de embarque e troca: einsteigen (entrar), aussteigen (descer), umsteigen (fazer baldeação).',
      examples: [
        { target: 'Mit der U-Bahn bin ich deutlich schneller im Zentrum.', pt: 'De metrô eu chego claramente mais rápido ao centro.' },
        { target: 'Am Hauptbahnhof müssen Sie in die Linie vier umsteigen.', pt: 'Na estação central você precisa trocar para a linha quatro.' },
        { target: 'Vergessen Sie nicht, das Ticket vor der Fahrt zu entwerten.', pt: 'Não esqueça de validar o bilhete antes da viagem.' },
        { target: 'An der übernächsten Haltestelle steigen wir aus.', pt: 'Na parada depois da próxima nós descemos.' },
        { target: 'Die Straßenbahn fährt hier alle zehn Minuten.', pt: 'O bonde passa aqui a cada dez minutos.' }
      ],
      exercise: 'Descreva um trajeto fictício dizendo qual linha pegar, onde trocar e onde descer.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Estação de trem: passagens, plataforma e atrasos',
      focus: 'Nos trens alemães, "Gleis" significa plataforma e "Anschlusszug" é o trem de conexão.',
      examples: [
        { target: 'Einmal nach Köln und zurück, bitte.', pt: 'Ida e volta para Colônia, por favor.' },
        { target: 'Von welchem Gleis fährt der ICE nach Berlin ab?', pt: 'De qual plataforma parte o trem ICE para Berlim?' },
        { target: 'Leider fällt der Zug wegen Bauarbeiten aus.', pt: 'Infelizmente o trem foi cancelado devido a obras.' },
        { target: 'Erreichen wir unseren Anschlusszug in Hannover noch?', pt: 'Ainda conseguimos pegar nosso trem de conexão em Hannover?' },
        { target: 'Für lange Strecken reserviere ich lieber einen Fensterplatz.', pt: 'Para trechos longos prefiro reservar um assento na janela.' }
      ],
      exercise: 'Faça duas perguntas em uma bilheteria: preço da passagem de ida e volta e número da plataforma.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'No aeroporto: check-in, bagagem e portão',
      focus: 'Palavras essenciais: Bordkarte (cartão de embarque), Handgepäck (bagagem de mão), Sicherheitskontrolle (controle de segurança) e Gate.',
      examples: [
        { target: 'Wo gebe ich meinen Koffer für den Flug auf?', pt: 'Onde eu despacho minha mala para o voo?' },
        { target: 'Darf ich diese Tasche als Handgepäck mitnehmen?', pt: 'Posso levar esta bolsa como bagagem de mão?' },
        { target: 'Der Abflug wurde um eine Stunde nach hinten verschoben.', pt: 'A decolagem foi adiada em uma hora.' },
        { target: 'Haben Sie Flüssigkeiten im Rucksack?', pt: 'Você tem líquidos na mochila?' },
        { target: 'Das Einsteigen beginnt in zwanzig Minuten am Gate B4.', pt: 'O embarque começa em vinte minutos no portão B4.' }
      ],
      exercise: 'Escreva uma frase perguntando se sua mochila passa no limite de bagagem de mão.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Imigração, alfândega e documentos de viagem',
      focus: 'Responda com frases curtas e diretas às perguntas padrão sobre motivo da visita, duração e endereço de estadia.',
      examples: [
        { target: 'Ich reise als Tourist für zwei Wochen nach Deutschland.', pt: 'Viajo a turismo para a Alemanha por duas semanas.' },
        { target: 'Hier ist meine Hotelbuchung und das Rückflugticket.', pt: 'Aqui estão minha reserva de hotel e a passagem de volta.' },
        { target: 'Ich habe nichts zu verzollen.', pt: 'Não tenho nada a declarar.' },
        { target: 'Der Aufenthalt ist geschäftlich, ich besuche eine Messe.', pt: 'A estadia é a negócios, vou visitar uma feira.' },
        { target: 'Mein Reisepass ist noch bis nächstes Jahr gültig.', pt: 'Meu passaporte ainda é válido até o ano que vem.' }
      ],
      exercise: 'Pratique responder em voz alta quanto tempo vai ficar e onde vai se hospedar.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Hotel e hospedagem: reservas e pedidos extras',
      focus: 'Peça informações de forma polida com "Könnten Sie..." ou "Ist es möglich, ...?" para late check-out ou travesseiro extra.',
      examples: [
        { target: 'Wäre ein späterer Check-out bis zwölf Uhr möglich?', pt: 'Seria possível fazer um check-out mais tarde até as doze horas?' },
        { target: 'Könnten wir ein ruhiges Zimmer zum Hof bekommen?', pt: 'Poderíamos ficar com um quarto silencioso virado para o pátio?' },
        { target: 'Die Klimaanlage reagiert nicht auf die Fernbedienung.', pt: 'O ar-condicionado não responde ao controle remoto.' },
        { target: 'Gibt es hier einen Raum für unser Gepäck nach dem Check-out?', pt: 'Existe aqui uma sala para nossa bagagem após o check-out?' },
        { target: 'Ich bräuchte bitte noch ein zweites Kopfkissen.', pt: 'Eu precisaria de mais um travesseiro, por favor.' }
      ],
      exercise: 'Redija uma mensagem curta para a recepção pedindo para guardar sua mala após o check-out.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Aluguel de carro, trânsito e estacionamento',
      focus: 'No trânsito alemão, "Parkhaus" é estacionamento coberto, "Stau" é engarrafamento e "Umleitung" é desvio.',
      examples: [
        { target: 'Wir haben auf der Autobahn leider eine Stunde im Stau gestanden.', pt: 'Infelizmente ficamos uma hora parados no trânsito na rodovia.' },
        { target: 'Vollkasko ohne Selbstbeteiligung wäre mir lieber.', pt: 'Eu preferiria seguro total sem franquia.' },
        { target: 'An der nächsten Tankstelle müssen wir unbedingt tanken.', pt: 'No próximo posto precisamos obrigatoriamente abastecer.' },
        { target: 'Darf man an dieser Stelle nur mit Parkschein parken?', pt: 'Só pode estacionar neste lugar com tíquete de estacionamento?' },
        { target: 'Ich bringe den Wagen morgen früh vollgetankt zurück.', pt: 'Devolvo o carro amanhã de manhã com o tanque cheio.' }
      ],
      exercise: 'Escreva três cuidados ao alugar um carro em alemão usando tanken, Parkhaus e Stau.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Previsão do tempo e roupas adequadas',
      focus: 'Frases climáticas quase sempre usam o sujeito impessoal "es": Es regnet, Es schneit, Es ist windig.',
      examples: [
        { target: 'Heute soll es am Nachmittag kräftig regnen.', pt: 'Hoje deve chover forte à tarde.' },
        { target: 'Morgen sinken die Temperaturen unter null Grad.', pt: 'Amanhã as temperaturas caem abaixo de zero grau.' },
        { target: 'Im Norden weht heute ein ziemlich kalter Wind.', pt: 'No norte sopra hoje um vento bem frio.' },
        { target: 'Nimm sicherheitshalber einen Regenschirm mit.', pt: 'Leve um guarda-chuva por precaução.' },
        { target: 'Die Sonne kommt endlich hinter den Wolken hervor.', pt: 'O sol está finalmente saindo de trás das nuvens.' }
      ],
      exercise: 'Descreva o clima de hoje na sua cidade e que roupa você recomendaria.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Turismo, museus e passeios culturais',
      focus: 'Pergunte sobre ingresso ("Eintritt"), guia de áudio ("Audioguide") e horários de funcionamento ("Öffnungszeiten").',
      examples: [
        { target: 'Bis wann hat das Museum heute geöffnet?', pt: 'Até que horas o museu fica aberto hoje?' },
        { target: 'Gibt es den Audioguide auch auf Portugiesisch?', pt: 'Existe audioguia também em português?' },
        { target: 'Mit dem Studierendenausweis erhalten Sie eine Ermäßigung.', pt: 'Com a carteirinha de estudante você recebe desconto.' },
        { target: 'Darf man in dieser Ausstellung ohne Blitz fotografieren?', pt: 'Pode fotografar sem flash nesta exposição?' },
        { target: 'Der Stadtrundgang beginnt um vierzehn Uhr am Marktplatz.', pt: 'O passeio a pé pela cidade começa às catorze horas na praça do mercado.' }
      ],
      exercise: 'Crie duas perguntas para fazer na entrada de um museu ou ponto turístico.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Imprevistos de viagem e objetos perdidos',
      focus: 'Se perder algo, procure o "Fundbüro" (achados e perdidos) e descreva cor, marca e onde viu por último.',
      examples: [
        { target: 'Mein Koffer ist leider nicht auf dem Gepäckband angekommen.', pt: 'Minha mala infelizmente não chegou na esteira de bagagem.' },
        { target: 'Ich habe meinen schwarzen Schirm in der S-Bahn vergessen.', pt: 'Esqueci meu guarda-chuva preto no trem urbano.' },
        { target: 'Könnten Sie die Verlustmeldung per E-Mail schicken?', pt: 'Poderia enviar o registro de perda por e-mail?' },
        { target: 'Mein Handy hat fast keinen Akku mehr.', pt: 'Meu celular não tem quase mais bateria.' },
        { target: 'Zum Glück habe ich eine Kopie meines Passes gespeichert.', pt: 'Felizmente eu salvei uma cópia do meu passaporte.' }
      ],
      exercise: 'Descreva a perda de uma mochila dizendo cor, conteúdo e em qual linha você a deixou.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e dizendo onde dói',
      focus: 'Use a expressão fixa "Mein ... tut weh" (singular) ou "Meine ... tun weh" (plural), ou simplesmente "Ich habe Kopfschmerzen".',
      examples: [
        { target: 'Seit heute Morgen habe ich starke Kopfschmerzen.', pt: 'Desde hoje de manhã estou com muita dor de cabeça.' },
        { target: 'Mein linker Knöchel tut beim Laufen weh.', pt: 'Meu tornozelo esquerdo dói ao caminhar.' },
        { target: 'Ich habe mir gestern den Rücken verletzt.', pt: 'Ontem eu machuquei as costas.' },
        { target: 'Meine Augen brennen nach zu viel Bildschirmzeit.', pt: 'Meus olhos ardem depois de tempo demais em frente à tela.' },
        { target: 'Haben Sie auch Fieber oder Schüttelfrost?', pt: 'Você também tem febre ou calafrios?' }
      ],
      exercise: 'Diga três sintomas diferentes em alemão alternando "Ich habe ...schmerzen" e "... tut weh".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Na farmácia: remédios com e sem receita',
      focus: 'Diferencie "rezeptfrei" (venda livre) e "rezeptpflichtig" (com receita), além da posologia ("dreimal täglich").',
      examples: [
        { target: 'Haben Sie etwas Rezeptfreies gegen Halsschmerzen?', pt: 'Você tem algo sem receita para dor de garganta?' },
        { target: 'Wie oft am Tag muss ich diese Tabletten nehmen?', pt: 'Quantas vezes por dia preciso tomar estes comprimidos?' },
        { target: 'Bitte nehmen Sie das Medikament immer nach dem Essen.', pt: 'Por favor, tome o medicamento sempre após as refeições.' },
        { target: 'Gibt es bekannte Nebenwirkungen bei diesen Tropfen?', pt: 'Existem efeitos colaterais conhecidos nessas gotas?' },
        { target: 'Welche Apotheke hat heute Nacht Notdienst?', pt: 'Qual farmácia está de plantão hoje à noite?' }
      ],
      exercise: 'Simule pedir um remédio sem receita para dor de estômago e perguntar como tomar.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Marcando consulta no médico ou dentista',
      focus: 'No sistema alemão, informe se você tem seguro público ("gesetzlich versichert") ou privado ("privat versichert").',
      examples: [
        { target: 'Ich bräuchte bitte kurzfristig einen Termin beim Hausarzt.', pt: 'Eu precisaria de uma consulta rápida com o clínico geral.' },
        { target: 'Ich bin gesetzlich krankenversichert.', pt: 'Eu tenho plano de saúde público.' },
        { target: 'Seit drei Tagen habe ich einen trockenen Husten.', pt: 'Há três dias estou com uma tosse seca.' },
        { target: 'Mir ist heute ein kleines Stück vom Zahn abgebrochen.', pt: 'Hoje lascou um pedacinho do meu dente.' },
        { target: 'Soll ich meine Versichertenkarte und den Impfpass mitbringen?', pt: 'Devo levar meu cartão do seguro e a carteira de vacinação?' }
      ],
      exercise: 'Escreva uma frase marcando consulta no dentista por sensibilidade no dente.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Atestado médico e aviso ao trabalho',
      focus: 'Em empresas alemãs, chama-se o atestado de "Krankschreibung" ou "AU-Bescheinigung", e avisa-se logo pela manhã.',
      examples: [
        { target: 'Ich melde mich heute leider krank und bleibe im Bett.', pt: 'Hoje infelizmente aviso que estou doente e fico na cama.' },
        { target: 'Die Ärztin hat mich bis einschließlich Mittwoch krankgeschrieben.', pt: 'A médica me deu atestado até quarta-feira inclusive.' },
        { target: 'Ich habe die elektronische Meldung bereits veranlasst.', pt: 'Já providenciei o envio eletrônico do atestado.' },
        { target: 'Wichtige Aufgaben hat mein Kollege Daniel übernommen.', pt: 'Meu colega Daniel assumiu as tarefas importantes.' },
        { target: 'Ich wünsche dir eine schnelle und gute Besserung!', pt: 'Desejo a você uma rápida e boa recuperação!' }
      ],
      exercise: 'Redija uma mensagem curta avisando sua liderança que você está gripado hoje.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Emergências reais e pedido de ajuda',
      focus: 'Na Alemanha e na Europa, o telefone geral de emergência/bombeiros/ambulância é 112 e o da polícia é 110.',
      examples: [
        { target: 'Bitte rufen Sie sofort einen Krankenwagen!', pt: 'Por favor, chame uma ambulância imediatamente!' },
        { target: 'Es hat einen Unfall an der Ecke gegeben.', pt: 'Aconteceu um acidente na esquina.' },
        { target: 'Die Person ist ansprechbar, aber leicht verwirrt.', pt: 'A pessoa está consciente, mas levemente confusa.' },
        { target: 'Wo finde ich hier einen Erste-Hilfe-Kasten?', pt: 'Onde encontro um kit de primeiros socorros aqui?' },
        { target: 'Bleiben Sie bitte bei mir, bis Hilfe eintrifft.', pt: 'Fique comigo, por favor, até a ajuda chegar.' }
      ],
      exercise: 'Treine falar em voz alta o seu endereço completo e o motivo de uma emergência.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, energia e gerenciamento de estresse',
      focus: 'Use expressões reflexivas como "sich ausruhen" (descansar), "sich entspannen" (relaxar) e "sich konzentrieren" (concentrar-se).',
      examples: [
        { target: 'Nach einer langen Woche muss ich mich gründlich ausruhen.', pt: 'Depois de uma semana longa preciso descansar bem.' },
        { target: 'Wenn ich zu wenig schlafe, kann ich mich kaum konzentrieren.', pt: 'Quando durmo pouco, mal consigo me concentrar.' },
        { target: 'Ein kurzer Spaziergang baut bei mir Stress sofort ab.', pt: 'Uma caminhada curta reduz imediatamente o estresse em mim.' },
        { target: 'Abends lege ich das Handy rechtzeitig weg.', pt: 'À noite eu guardo o celular na hora certa.' },
        { target: 'Atemübungen helfen mir, wieder ruhiger zu werden.', pt: 'Exercícios de respiração me ajudam a ficar mais calmo.' }
      ],
      exercise: 'Escreva duas coisas que tiram sua energia e duas que ajudam você a recarregar.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Esportes, academia e hábitos saudáveis',
      focus: 'Note a combinação: usamos "machen" ou "treiben" com Sport, e verbos específicos para atividades (joggen, schwimmen, radeln).',
      examples: [
        { target: 'Ich gehe dreimal pro Woche ins Fitnessstudio.', pt: 'Eu vou à academia três vezes por semana.' },
        { target: 'Vor dem Training wärme ich mich zehn Minuten auf.', pt: 'Antes do treino eu me aqueço por dez minutos.' },
        { target: 'Meine Knie schmerzen nach dem Joggen auf Asphalt.', pt: 'Meus joelhos doem depois de correr no asfalto.' },
        { target: 'Nach dem Sport trinke ich viel stilles Wasser.', pt: 'Depois do esporte eu bebo muita água sem gás.' },
        { target: 'Welchen Vereinssport probierst du diesen Monat aus?', pt: 'Qual esporte de clube você vai testar este mês?' }
      ],
      exercise: 'Descreva sua rotina semanal de movimento físico em três frases.'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Alergias e restrições no dia a dia',
      focus: 'A preposição fixa é "allergisch gegen + acusativo" (alérgico a): allergisch gegen Nüsse, gegen Pollen.',
      examples: [
        { target: 'Ich bin leider stark allergisch gegen Erdnüsse.', pt: 'Infelizmente sou fortemente alérgico a amendoim.' },
        { target: 'Im Frühling habe ich oft Heuschnupfen.', pt: 'Na primavera eu costumo ter rinite alérgica.' },
        { target: 'Verträgst du Laktose oder brauchst du eine Alternative?', pt: 'Você tolera lactose ou precisa de uma alternativa?' },
        { target: 'Bitte prüfen Sie die Inhaltsstoffe auf der Verpackung.', pt: 'Por favor, verifique os ingredientes na embalagem.' },
        { target: 'Für Notfälle habe ich immer mein Spray in der Tasche.', pt: 'Para emergências sempre tenho meu spray na bolsa.' }
      ],
      exercise: 'Formule uma frase educada explicando uma alergia ou restrição alimentar a um anfitrião.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Dando conselhos práticos com sollte e imperativo',
      focus: 'Use o Konjunktiv II "du solltest" ou "Sie sollten" para dar conselhos leves, em vez de ordens rígidas.',
      examples: [
        { target: 'Du solltest wirklich mehr Pausen am Tag einplanen.', pt: 'Você deveria mesmo planejar mais pausas durante o dia.' },
        { target: 'Trink bitte warmen Tee mit etwas Ingwer.', pt: 'Beba chá quente com um pouco de gengibre, por favor.' },
        { target: 'An deiner Stelle würde ich das noch einmal abklären lassen.', pt: 'No seu lugar eu mandaria verificar isso mais uma vez.' },
        { target: 'Ruh dich heute einfach aus und schalt den Laptop aus.', pt: 'Apenas descanse hoje e desligue o notebook.' },
        { target: 'Sie sollten die Salbe nur dünn auftragen.', pt: 'Você deveria aplicar a pomada apenas em camada fina.' }
      ],
      exercise: 'Dê três conselhos gentis a um amigo que está trabalhando demais e dormindo mal.'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Seguro, boletim e imprevistos com documentos',
      focus: 'Situações burocráticas pedem verbos precisos: melden (comunicar), sperren lassen (bloquear cartão), beantragen (solicitar).',
      examples: [
        { target: 'Ich musste meine Kreditkarte sofort sperren lassen.', pt: 'Tive que mandar bloquear meu cartão de crédito imediatamente.' },
        { target: 'Wann kann ich die Verlustbescheinigung abholen?', pt: 'Quando posso retirar o comprovante de perda?' },
        { target: 'Deckt meine Versicherung auch Schäden im Ausland ab?', pt: 'Meu seguro também cobre danos no exterior?' },
        { target: 'Bitte heben Sie alle Rechnungen für die Erstattung auf.', pt: 'Por favor, guarde todas as notas fiscais para o reembolso.' },
        { target: 'Ich habe den Vorfall heute früh bereits online gemeldet.', pt: 'Eu já comuniquei o ocorrido online hoje cedo.' }
      ],
      exercise: 'Escreva duas frases dizendo o que faria primeiro se perdesse a carteira em viagem.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Organizando estudos e falando de aprendizado',
      focus: 'Conecte causas com "weil", empurrando o verbo conjugado obrigatoriamente para o final da oração subordinada.',
      examples: [
        { target: 'Ich lerne täglich zwanzig Minuten, weil Kontinuität zählt.', pt: 'Estudo vinte minutos por dia porque constância importa.' },
        { target: 'Morgens merke ich mir neue Wörter besonders leicht.', pt: 'De manhã eu memorizo palavras novas com muita facilidade.' },
        { target: 'Ich schreibe schwierige Verben direkt in ganzen Sätzen auf.', pt: 'Anoto verbos difíceis diretamente em frases completas.' },
        { target: 'Das Hören fällt mir viel leichter als am Anfang.', pt: 'Ouvir está bem mais fácil para mim do que no começo.' },
        { target: 'Am Sonntag wiederhole ich alle Notizen der Woche.', pt: 'No domingo reviso todas as anotações da semana.' }
      ],
      exercise: 'Escreva uma frase com "weil" explicando por que você está aprendendo alemão.'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Aulas, cursos e dúvidas ao professor',
      focus: 'Use "könnten Sie erklären" e "meinen Sie damit" para esclarecer conceitos sem travar durante a aula.',
      examples: [
        { target: 'Könnten Sie den Unterschied zwischen diesen beiden Fällen erklären?', pt: 'Você poderia explicar a diferença entre estes dois casos?' },
        { target: 'Ich habe die Hausaufgabe fast fertig, aber Punkt vier ist unklar.', pt: 'Quase terminei a tarefa, mas o item quatro não está claro.' },
        { target: 'Haben wir dafür ein konkretes Beispiel aus dem Alltag?', pt: 'Temos um exemplo concreto do dia a dia para isso?' },
        { target: 'Darf ich das noch einmal in eigenen Worten zusammenfassen?', pt: 'Posso resumir isso mais uma vez com minhas próprias palavras?' },
        { target: 'Wann ist der nächste Abgabetermin für den Aufsatz?', pt: 'Quando é o próximo prazo de entrega da redação?' }
      ],
      exercise: 'Formule duas perguntas que você faria em uma aula ao vivo sobre uma regra confusa.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, arquivos e atalhos do dia a dia',
      focus: 'Verbos de informática em alemão: speichern (salvar), löschen (apagar), herunterladen (baixar), hochladen (subir), drucken (imprimir).',
      examples: [
        { target: 'Speichere die Tabelle bitte lokal und in der Cloud.', pt: 'Salve a planilha localmente e na nuvem, por favor.' },
        { target: 'Ich lade die neue PDF-Datei gerade herunter.', pt: 'Estou baixando o novo arquivo PDF agora.' },
        { target: 'Aus Versehen habe ich den falschen Entwurf gelöscht.', pt: 'Sem querer eu apaguei o rascunho errado.' },
        { target: 'Der Drucker verbindet sich nicht mit meinem Laptop.', pt: 'A impressora não se conecta ao meu notebook.' },
        { target: 'Bitte schicke mir den Link zum gemeinsamen Ordner.', pt: 'Por favor, me envie o link para a pasta compartilhada.' }
      ],
      exercise: 'Explique o passo a passo de salvar e enviar um documento usando três verbos de informática.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Internet, Wi-Fi e problemas técnicos',
      focus: 'Diga claramente o que falhou com "hängt" (travou), "bricht ab" (cai) e "funktioniert nicht" (não funciona).',
      examples: [
        { target: 'Die Verbindung bricht während des Gesprächs ständig ab.', pt: 'A conexão cai o tempo todo durante a conversa.' },
        { target: 'Hast du den Router schon einmal neu gestartet?', pt: 'Você já reiniciou o roteador uma vez?' },
        { target: 'Mein Mikrofon scheint im Browser stummgeschaltet zu sein.', pt: 'Meu microfone parece estar mutado no navegador.' },
        { target: 'Die Seite lädt heute extrem langsam.', pt: 'A página está carregando extremamente devagar hoje.' },
        { target: 'Ich schalte kurz die Kamera aus, damit der Ton stabil bleibt.', pt: 'Vou desligar a câmera rapidinho para o áudio ficar estável.' }
      ],
      exercise: 'Escreva duas frases avisando em uma chamada que sua internet está instável.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança digital, senhas e privacidade',
      focus: 'Na Alemanha, privacidade (Datenschutz) é tema central. Domine Passwort, Zwei-Faktor-Authentifizierung e Berechtigungen.',
      examples: [
        { target: 'Verwende für jedes Konto ein langes, eigenes Passwort.', pt: 'Use uma senha longa e própria para cada conta.' },
        { target: 'Ich habe die Zwei-Faktor-Authentifizierung überall aktiviert.', pt: 'Ativei a autenticação em dois fatores em todo lugar.' },
        { target: 'Klicke niemals auf verdächtige Links in unbekannten E-Mails.', pt: 'Nunca clique em links suspeitos em e-mails desconhecidos.' },
        { target: 'Diese App verlangt zu viele Zugriffsrechte.', pt: 'Este aplicativo pede permissões de acesso demais.' },
        { target: 'Das automatische Backup läuft jeden Abend um elf.', pt: 'O backup automático roda toda noite às onze.' }
      ],
      exercise: 'Liste três boas práticas de segurança digital em alemão.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais, conteúdo e foco online',
      focus: 'Construa orações com "dass" (que), lembrando novamente do verbo conjugado no final da subordinada.',
      examples: [
        { target: 'Ich merke, dass ich ohne Benachrichtigungen ruhiger arbeite.', pt: 'Percebo que trabalho com mais calma sem notificações.' },
        { target: 'Viele Kanäle teilen kurze, wirklich hilfreiche Tipps.', pt: 'Muitos canais compartilham dicas curtas e realmente úteis.' },
        { target: 'Er hat das Video geteilt und kurz kommentiert.', pt: 'Ele compartilhou o vídeo e comentou brevemente.' },
        { target: 'Ich begrenze meine Bildschirmzeit abends bewusst.', pt: 'Eu limito conscientemente meu tempo de tela à noite.' },
        { target: 'Gute Quellen prüfe ich vor dem Teilen immer doppelt.', pt: 'Eu sempre verifico duas vezes boas fontes antes de compartilhar.' }
      ],
      exercise: 'Escreva duas frases com "Ich finde, dass..." sobre uso saudável de redes sociais.'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e ferramentas de apoio',
      focus: 'Use "um ... zu + infinitivo" para expressar finalidade ("para fazer algo") em frases de produtividade.',
      examples: [
        { target: 'Ich nutze Sprachmodelle, um Texte schneller zu gliedern.', pt: 'Uso modelos de linguagem para estruturar textos mais rápido.' },
        { target: 'Automatisierung spart Zeit bei wiederkehrenden Berichten.', pt: 'Automação economiza tempo em relatórios recorrentes.' },
        { target: 'Die Ergebnisse müssen wir natürlich kritisch gegenprüfen.', pt: 'Precisamos naturalmente revisar criticamente os resultados.' },
        { target: 'Ein klares Beispiel hilft dem System, den Ton zu treffen.', pt: 'Um exemplo claro ajuda o sistema a acertar o tom.' },
        { target: 'So bleibt mehr Raum für strategische Entscheidungen.', pt: 'Assim sobra mais espaço para decisões estratégicas.' }
      ],
      exercise: 'Explique uma forma útil de usar tecnologia para estudar idiomas usando "um ... zu".'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Lendo notícias, artigos e podcasts',
      focus: 'Aprenda a resumir ideias lidas ou ouvidas usando "Laut dem Artikel..." (segundo o artigo) e "Im Podcast geht es um...".',
      examples: [
        { target: 'In dieser Folge geht es um nachhaltiges Bauen.', pt: 'Neste episódio o assunto é construção sustentável.' },
        { target: 'Laut dem Bericht steigen die Zahlen im zweiten Quartal.', pt: 'Segundo o relatório, os números sobem no segundo trimestre.' },
        { target: 'Ich höre morgens beim Kochen einen kurzen Nachrichtenüberblick.', pt: 'Ouço de manhã enquanto cozinho um breve resumo de notícias.' },
        { target: 'Die Hauptaussage lässt sich in zwei Sätzen fassen.', pt: 'A ideia principal pode ser resumida em duas frases.' },
        { target: 'Man sollte immer auf das Datum einer Studie achten.', pt: 'Deve-se sempre prestar atenção à data de um estudo.' }
      ],
      exercise: 'Resuma em duas frases o tema de um vídeo ou artigo que você viu nesta semana.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e relatando bugs',
      focus: 'Descreva um problema com sequência clara: o que aconteceu, em qual sistema e quais passos reproduzem o erro.',
      examples: [
        { target: 'Nach dem Update startet die Anwendung nicht mehr.', pt: 'Depois da atualização o aplicativo não inicia mais.' },
        { target: 'Ich habe einen Screenshot der Fehlermeldung angehängt.', pt: 'Anexei uma captura de tela da mensagem de erro.' },
        { target: 'Das Problem tritt nur auf dem Mobiltelefon auf.', pt: 'O problema ocorre apenas no celular.' },
        { target: 'Könnten Sie das Ticket bitte priorisieren?', pt: 'Você poderia priorizar o chamado, por favor?' },
        { target: 'Ein Zurücksetzen der Einstellungen hat es gelöst.', pt: 'Restaurar as configurações resolveu.' }
      ],
      exercise: 'Redija um relato curto de erro técnico dizendo aparelho, erro e anexo.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Estudo autônomo e metas trimestrais',
      focus: 'Use "wenn" (se/quando) para definir planos condicionais de estudo com o verbo no final da cláusula condicional.',
      examples: [
        { target: 'Wenn ich morgens übe, schaffe ich mein Ziel zuverlässiger.', pt: 'Quando pratico de manhã, cumpro minha meta com mais constância.' },
        { target: 'Bis Ende Juni möchte ich flüssige Alltagsgespräche führen.', pt: 'Até o fim de junho quero conduzir conversas fluidas do dia a dia.' },
        { target: 'Kleine wöchentliche Tests zeigen mir echte Fortschritte.', pt: 'Pequenos testes semanais me mostram progressos reais.' },
        { target: 'Ich konzentriere mich jetzt stärker auf Hörverständnis.', pt: 'Agora estou me concentrando mais em compreensão auditiva.' },
        { target: 'Fehler gehören dazu, solange man daraus lernt.', pt: 'Erros fazem parte, contanto que se aprenda com eles.' }
      ],
      exercise: 'Escreva uma meta de alemão para os próximos 90 dias usando uma cláusula com "wenn".'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentando sua função e responsabilidades',
      focus: 'Use "zuständig sein für + acusativo" (ser responsável por) e "sich kümmern um + acusativo" (cuidar de).',
      examples: [
        { target: 'Ich bin für die Koordination der Lieferanten zuständig.', pt: 'Sou responsável pela coordenação dos fornecedores.' },
        { target: 'In meiner Rolle kümmere ich mich um die Qualitätsprüfung.', pt: 'No meu cargo eu cuido da verificação de qualidade.' },
        { target: 'Ich arbeite eng mit dem Vertrieb und der Technik zusammen.', pt: 'Trabalho em estreita parceria com vendas e tecnologia.' },
        { target: 'Unser Team besteht aktuell aus sieben Fachkräften.', pt: 'Nossa equipe é composta atualmente por sete profissionais.' },
        { target: 'Ich leite das wöchentliche Statusmeeting am Dienstag.', pt: 'Eu conduzo a reunião semanal de status na terça-feira.' }
      ],
      exercise: 'Escreva duas frases explicando sua área e suas principais responsabilidades.'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrindo e conduzindo uma reunião',
      focus: 'Em empresas alemãs, reuniões valorizam pauta objetiva (Agenda), respeito ao tempo (Zeitrahmen) e próximos passos claros.',
      examples: [
        { target: 'Schön, dass alle pünktlich dazugeschaltet sind.', pt: 'Que bom que todos se conectaram pontualmente.' },
        { target: 'Lassen Sie uns kurz die heutige Tagesordnung durchgehen.', pt: 'Vamos passar rapidamente pela pauta de hoje.' },
        { target: 'Wir haben insgesamt fünfundvierzig Minuten zur Verfügung.', pt: 'Temos um total de quarenta e cinco minutos disponíveis.' },
        { target: 'Ziel dieses Termins ist eine klare Entscheidung.', pt: 'O objetivo desta reunião é uma decisão clara.' },
        { target: 'Bevor wir starten: Gibt es noch Ergänzungen zur Agenda?', pt: 'Antes de começarmos: há algum acréscimo à pauta?' }
      ],
      exercise: 'Abra uma reunião simulada cumprimentando a equipe e dizendo objetivo e duração.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Participando, interrompendo com respeito e concordando',
      focus: 'Aprenda fórmulas elegantes para entrar na conversa sem parecer brusco: "Darf ich kurz einhaken?" e "Da stimme ich zu".',
      examples: [
        { target: 'Darf ich an dieser Stelle kurz einhaken?', pt: 'Posso interromper rapidamente neste ponto?' },
        { target: 'Da stimme ich Ihnen vollkommen zu.', pt: 'Concordo plenamente com você nisso.' },
        { target: 'Ich sehe das ähnlich, hätte aber noch einen Hinweis.', pt: 'Vejo isso de forma parecida, mas teria mais uma observação.' },
        { target: 'Könnten wir diesen Punkt später separat vertiefen?', pt: 'Poderíamos aprofundar este ponto depois separadamente?' },
        { target: 'Danke für die gute Zusammenfassung der bisherigen Punkte.', pt: 'Obrigado pelo bom resumo dos pontos até agora.' }
      ],
      exercise: 'Escreva uma forma educada de concordar parcialmente e sugerir um detalhe extra.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Status de projeto, prazos e entregas',
      focus: 'Domine expressões de gestão: im Zeitplan liegen (estar no prazo), sich verzögern (atrasar) e abschließen (concluir).',
      examples: [
        { target: 'Der erste Meilenstein liegt voll im Zeitplan.', pt: 'O primeiro marco está totalmente dentro do cronograma.' },
        { target: 'Die Freigabe verzögert sich leider bis Donnerstag.', pt: 'A aprovação infelizmente vai atrasar até quinta-feira.' },
        { target: 'Wir haben den Testlauf erfolgreich abgeschlossen.', pt: 'Concluímos o teste com sucesso.' },
        { target: 'Der nächste Schritt hängt noch von den Daten aus dem Lager ab.', pt: 'O próximo passo ainda depende dos dados do depósito.' },
        { target: 'Bis Monatsende möchten wir die Migration finalisieren.', pt: 'Até o fim do mês queremos finalizar a migração.' }
      ],
      exercise: 'Dê uma atualização de status de um projeto real em três frases: feito, em andamento e pendente.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'E-mails corporativos claros e diretos',
      focus: 'Diferencie saudações formais ("Sehr geehrte Damen und Herren") e semi-formais ("Liebe Frau..." / "Hallo Herr..."), encerrando com "Mit freundlichen Grüßen".',
      examples: [
        { target: 'Im Anhang finden Sie die überarbeitete Präsentation.', pt: 'Em anexo você encontra a apresentação revisada.' },
        { target: 'Vielen Dank für Ihre schnelle Rückmeldung gestern.', pt: 'Muito obrigado pelo seu retorno rápido ontem.' },
        { target: 'Könnten Sie mir das Dokument bis Freitag zukommen lassen?', pt: 'Você poderia me encaminhar o documento até sexta-feira?' },
        { target: 'Ich halte Sie über alle weiteren Schritte auf dem Laufenden.', pt: 'Vou manter você informado sobre todos os próximos passos.' },
        { target: 'Bei Fragen stehe ich jederzeit gern zur Verfügung.', pt: 'Em caso de dúvidas estou à disposição a qualquer momento.' }
      ],
      exercise: 'Escreva um e-mail curto de quatro linhas enviando um arquivo revisado para aprovação.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Delegando tarefas e definindo prioridades',
      focus: 'Na hora de delegar, seja específico sobre responsável, critério de pronto e prazo final ("bis spätestens...").',
      examples: [
        { target: 'Könntest du die Tabellen bis morgen Mittag aktualisieren?', pt: 'Você poderia atualizar as planilhas até amanhã ao meio-dia?' },
        { target: 'Dieses Thema hat diese Woche oberste Priorität.', pt: 'Este tema tem prioridade máxima nesta semana.' },
        { target: 'Bitte stimme die Änderungen vorher kurz mit Julia ab.', pt: 'Por favor, alinhe as mudanças rapidamente antes com a Julia.' },
        { target: 'Wer übernimmt die Protokollerstellung für heute?', pt: 'Quem assume a ata da reunião de hoje?' },
        { target: 'Gib mir bitte Bescheid, sobald der Entwurf steht.', pt: 'Me avise por favor assim que o rascunho estiver pronto.' }
      ],
      exercise: 'Delegue uma tarefa hipotética citando ação, colega envolvido e prazo.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Feedback construtivo para colegas',
      focus: 'Na cultura alemã, feedback direto é bem visto quando foca no comportamento ou entrega observável, não na pessoa.',
      examples: [
        { target: 'Die Struktur deiner Folien war ausgesprochen übersichtlich.', pt: 'A estrutura dos seus slides ficou extremamente organizada.' },
        { target: 'Beim nächsten Mal wäre ein früheres Update sehr hilfreich.', pt: 'Da próxima vez uma atualização mais cedo ajudaria muito.' },
        { target: 'Mir hat gefallen, wie ruhig du die Rückfragen beantwortet hast.', pt: 'Gostei de como você respondeu às perguntas com calma.' },
        { target: 'Ich schlage vor, die Einleitung noch etwas kürzer zu fassen.', pt: 'Sugiro deixar a introdução ainda um pouco mais curta.' },
        { target: 'Danke für die Offenheit, ich setze das direkt um.', pt: 'Obrigado pela franqueza, vou aplicar isso imediatamente.' }
      ],
      exercise: 'Escreva um feedback com um ponto forte concreto e uma sugestão de melhoria.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentando números, metas e indicadores',
      focus: 'Verbos úteis para dados: steigen (subir), sinken (cair), zunehmen (aumentar), betragen (totalizar) e bleiben (permanecer).',
      examples: [
        { target: 'Unser Umsatz ist im Vergleich zum Vorjahr um zwölf Prozent gestiegen.', pt: 'Nosso faturamento subiu doze por cento em comparação ao ano anterior.' },
        { target: 'Die Bearbeitungszeit sank im Durchschnitt auf zwei Tage.', pt: 'O tempo de processamento caiu em média para dois dias.' },
        { target: 'Die Kundenzufriedenheit liegt konstant bei über neunzig Prozent.', pt: 'A satisfação dos clientes se mantém constante acima de noventa por cento.' },
        { target: 'Wie man im Diagramm sieht, wächst dieser Kanal stetig.', pt: 'Como se vê no gráfico, este canal cresce de forma contínua.' },
        { target: 'Die Gesamtkosten betragen exakt vierzehntausend Euro.', pt: 'Os custos totais somam exatamente catorze mil euros.' }
      ],
      exercise: 'Crie duas frases comentando a evolução de uma métrica (subida e queda).'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Trabalho híbrido, fuso horário e home office',
      focus: 'Alinhe disponibilidade claramente usando "erreichbar sein" (estar acessível), "Zeitzone" (fuso horário) e "Abwesenheit" (ausência).',
      examples: [
        { target: 'Aufgrund der Zeitverschiebung bin ich ab vierzehn Uhr MEZ online.', pt: 'Devido ao fuso horário estou online a partir das catorze horas CET.' },
        { target: 'Am Mittwoch arbeite ich planmäßig im Homeoffice.', pt: 'Na quarta-feira trabalho conforme planejado em home office.' },
        { target: 'Meine Abwesenheitsnotiz ist für nächste Woche bereits aktiv.', pt: 'Minha mensagem de ausência já está ativa para a semana que vem.' },
        { target: 'Für schnelle Rückfragen erreichst du mich am besten im Chat.', pt: 'Para dúvidas rápidas você me encontra melhor no chat.' },
        { target: 'Ich schließe meinen Arbeitstag heute um siebzehn Uhr ab.', pt: 'Encerro meu dia de trabalho hoje às dezessete horas.' }
      ],
      exercise: 'Escreva uma mensagem curta definindo seu horário de atendimento considerando fuso horário.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerrando reuniões com ata e próximos passos',
      focus: 'Feche qualquer chamada confirmando quem faz o quê e até quando, evitando mal-entendidos pós-reunião.',
      examples: [
        { target: 'Ich fasse unsere drei Ergebnisse noch einmal kurz zusammen.', pt: 'Vou resumir nossos três resultados mais uma vez rapidamente.' },
        { target: 'Das Protokoll geht euch noch heute Nachmittag per Mail zu.', pt: 'A ata chega para vocês ainda hoje à tarde por e-mail.' },
        { target: 'Markus prüft die Kosten und meldet sich bis Mittwoch.', pt: 'Markus verifica os custos e dá retorno até quarta-feira.' },
        { target: 'Unser Folgetermin findet genau in zwei Wochen statt.', pt: 'Nossa reunião de acompanhamento acontece exatamente daqui a duas semanas.' },
        { target: 'Vielen Dank für die produktive Zusammenarbeit heute.', pt: 'Muito obrigado pela colaboração produtiva hoje.' }
      ],
      exercise: 'Escreva três linhas de ata final: resumo da decisão, responsável e data do próximo encontro.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Resumo profissional e currículo em alemão',
      focus: 'No currículo alemão (Lebenslauf), frases são diretas e no passado ou infinitivo nominalizado sem excesso de adjetivos vagos.',
      examples: [
        { target: 'Ich verfüge über fünf Jahre Erfahrung in der Softwareentwicklung.', pt: 'Possuo cinco anos de experiência em desenvolvimento de software.' },
        { target: 'In meiner letzten Position leitete ich ein interdisziplinäres Team.', pt: 'No meu último cargo liderei uma equipe interdisciplinar.' },
        { target: 'Zu meinen Schwerpunkten zählen Automatisierung und Prozessoptimierung.', pt: 'Entre meus focos estão automação e otimização de processos.' },
        { target: 'Ich habe ein abgeschlossenes Studium im Bereich Wirtschaft.', pt: 'Tenho formação superior concluída na área de economia.' },
        { target: 'Referenzen und Arbeitsproben sende ich auf Wunsch gern mit.', pt: 'Envio referências e amostras de trabalho com prazer se desejado.' }
      ],
      exercise: 'Redija três frases objetivas de apresentação para o topo do seu currículo ou LinkedIn.'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Respondendo perguntas clássicas de entrevista',
      focus: 'Estruture respostas com a sequência Situação, Ação e Resultado usando conectores como "zunächst", "daraufhin" e "dadurch".',
      examples: [
        { target: 'Meine größte Stärke ist es, komplexe Probleme ruhig zu strukturieren.', pt: 'Meu maior ponto forte é estruturar problemas complexos com calma.' },
        { target: 'Ich arbeite aktiv daran, noch schneller Entscheidungen zu treffen.', pt: 'Trabalho ativamente para tomar decisões ainda mais rápido.' },
        { target: 'Zunächst analysierte ich den Engpass und sprach mit dem Team.', pt: 'Primeiro analisei o gargalo e conversei com a equipe.' },
        { target: 'Dadurch konnten wir die Fehlerquote innerhalb eines Monats halbieren.', pt: 'Com isso conseguimos cortar a taxa de erro pela metade em um mês.' },
        { target: 'Eine offene Fehlerkultur ist mir bei einem Arbeitgeber sehr wichtig.', pt: 'Uma cultura aberta ao erro é muito importante para mim em uma empresa.' }
      ],
      exercise: 'Conte uma conquista profissional real em três frases usando zunächst, daraufhin e dadurch.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Perguntas inteligentes para fazer ao recrutador',
      focus: 'Fazer boas perguntas mostra senioridade e preparo real para a vaga.',
      examples: [
        { target: 'Wie sieht der Erfolg in dieser Rolle nach sechs Monaten aus?', pt: 'Como se mede o sucesso nesta função depois de seis meses?' },
        { target: 'Welche Herausforderungen stehen für das Team aktuell im Vordergrund?', pt: 'Quais desafios estão em primeiro plano para a equipe atualmente?' },
        { target: 'Wie läuft der Einarbeitungsprozess in den ersten Wochen ab?', pt: 'Como funciona o processo de integração nas primeiras semanas?' },
        { target: 'Welche Möglichkeiten zur fachlichen Weiterbildung gibt es?', pt: 'Quais oportunidades de desenvolvimento profissional existem?' },
        { target: 'Wie sind die nächsten Schritte im Bewerbungsverfahren geplant?', pt: 'Como estão planejados os próximos passos no processo seletivo?' }
      ],
      exercise: 'Escolha e personalize duas perguntas que você faria no fim de uma entrevista real.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Conversando sobre salário, valor/hora e benefícios',
      focus: 'Use "Gehaltsvorstellung" (pretensão salarial) para CLT e "Stundensatz" (valor por hora) ou "Tagessatz" para projetos freelance.',
      examples: [
        { target: 'Meine Gehaltsvorstellung liegt zwischen sechzig- und fünfundsechzigtausend Euro brutto.', pt: 'Minha pretensão salarial fica entre sessenta e sessenta e cinco mil euros brutos.' },
        { target: 'Für freiberufliche Projekte berechne ich einen festen Tagessatz.', pt: 'Para projetos freelancer eu cobro uma diária fixa.' },
        { target: 'Spielt das Gesamtpaket inklusive Weiterbildungsbudget eine Rolle?', pt: 'O pacote total incluindo verba para cursos faz diferença?' },
        { target: 'Bei langfristiger Zusammenarbeit komme ich Ihnen beim Paketpreis entgegen.', pt: 'Em parcerias de longo prazo posso ajustar o preço do pacote.' },
        { target: 'Wann könnte ich frühestens in die Position einsteigen?', pt: 'Qual seria a data mais cedo para eu assumir o cargo?' }
      ],
      exercise: 'Formule uma resposta firme e cordial para a pergunta sobre pretensão salarial ou valor/hora.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Prospecção e primeira mensagem para clientes',
      focus: 'Mensagens curtas que mostram uma observação específica sobre o negócio do cliente geram muito mais resposta.',
      examples: [
        { target: 'Ich verfolge Ihr Produkt schon länger und finde den Ansatz überzeugend.', pt: 'Acompanho seu produto há bastante tempo e acho a abordagem convincente.' },
        { target: 'Mir ist aufgefallen, dass die mobile Ladezeit noch Potenzial bietet.', pt: 'Notei que o tempo de carregamento no celular ainda tem potencial de melhoria.' },
        { target: 'Gern schicke ich Ihnen eine kurze unverbindliche Einschätzung.', pt: 'Com prazer envio uma breve avaliação sem compromisso.' },
        { target: 'Hätten Sie nächste Woche fünfzehn Minuten für ein Kennenlernen?', pt: 'Você teria quinze minutos na semana que vem para nos conhecermos?' },
        { target: 'Kein Problem, falls das Thema aktuell nicht auf Ihrer Liste steht.', pt: 'Sem problema se o tema não estiver na sua lista neste momento.' }
      ],
      exercise: 'Escreva uma mensagem de prospecção de três linhas oferecendo sua principal habilidade.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Alinhamento de escopo, entregáveis e limites',
      focus: 'Deixe claro o que está incluído ("enthalten") e o que fica fora do orçamento ("nicht im Umfang enthalten").',
      examples: [
        { target: 'Im vereinbarten Paket sind zwei Korrekturschleifen enthalten.', pt: 'No pacote combinado estão incluídas duas rodadas de revisão.' },
        { target: 'Zusätzliche Funktionen rechnen wir separat nach Aufwand ab.', pt: 'Funcionalidades adicionais faturamos separadamente conforme esforço.' },
        { target: 'Die finalen Texte benötige ich bis Montag, damit wir starten können.', pt: 'Preciso dos textos finais até segunda-feira para podermos começar.' },
        { target: 'Ich halte den aktuellen Stand transparent im gemeinsamen Board fest.', pt: 'Registro o andamento atual de forma transparente no quadro compartilhado.' },
        { target: 'Passt dieser Projektumfang zu Ihren Erwartungen?', pt: 'Este escopo de projeto corresponde às suas expectativas?' }
      ],
      exercise: 'Escreva três itens definindo entregáveis, número de revisões e regra para extras.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Negociando prazos e objeções de preço',
      focus: 'Defenda valor sem baixar preço imediatamente: ofereça ajustar escopo ou prazo quando o orçamento for limitado.',
      examples: [
        { target: 'Den genannten Preis kann ich aufgrund des Umfangs leider nicht halten.', pt: 'Infelizmente não consigo manter o preço citado por causa do escopo.' },
        { target: 'Wenn wir mit Phase eins starten, bleiben wir im Budget.', pt: 'Se começarmos pela fase um, ficamos dentro do orçamento.' },
        { target: 'Für eine schnellere Lieferung müsste ich die Wochenenden freihalten.', pt: 'Para uma entrega mais rápida eu precisaria reservar os fins de semana.' },
        { target: 'Alternativ können wir den Start um zwei Wochen verschieben.', pt: 'Alternativamente podemos adiar o início em duas semanas.' },
        { target: 'Mir ist wichtig, dass die Qualität am Ende stimmt.', pt: 'Para mim é importante que a qualidade no final esteja certa.' }
      ],
      exercise: 'Responda com calma a um cliente que achou sua proposta cara, propondo versão reduzida.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contratos, confidencialidade e faturamento',
      focus: 'Vocabulário indispensável para prestação internacional: Rechnung (fatura), Zahlungsziel (prazo de pagamento), Geheimhaltungsvereinbarung (NDA).',
      examples: [
        { target: 'Ich sende Ihnen die Rechnung mit einem Zahlungsziel von vierzehn Tagen.', pt: 'Envio a fatura com prazo de pagamento de catorze dias.' },
        { target: 'Die Geheimhaltungsvereinbarung habe ich geprüft und unterschrieben.', pt: 'Revisei e assinei o acordo de confidencialidade.' },
        { target: 'Bitte überweisen Sie den Betrag auf das angegebene Konto.', pt: 'Por favor, transfira o valor para a conta indicada.' },
        { target: 'Nach Zahlungseingang erhalten Sie umgehend eine Bestätigung.', pt: 'Após o recebimento do pagamento você recebe imediatamente uma confirmação.' },
        { target: 'Bei Projektstart vereinbaren wir fünfzig Prozent Anzahlung.', pt: 'No início do projeto combinamos cinquenta por cento de sinal.' }
      ],
      exercise: 'Escreva um e-mail curto enviando uma fatura e lembrando a data de vencimento.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Lidando com reclamações de cliente com profissionalismo',
      focus: 'Reconheça o impacto primeiro, assuma responsabilidade pelo próximo passo e ofereça prazo realista de correção.',
      examples: [
        { target: 'Es tut mir sehr leid, dass hier eine Verzögerung entstanden ist.', pt: 'Sinto muito que tenha ocorrido um atraso aqui.' },
        { target: 'Ich verstehe Ihren Ärger und kümmere mich sofort darum.', pt: 'Entendo sua frustração e estou cuidando disso imediatamente.' },
        { target: 'Bis siebzehn Uhr erhalten Sie die korrigierte Fassung.', pt: 'Até as dezessete horas você recebe a versão corrigida.' },
        { target: 'Damit das nicht wieder passiert, habe ich eine zusätzliche Prüfung eingebaut.', pt: 'Para que isso não aconteça de novo, incluí uma checagem extra.' },
        { target: 'Vielen Dank für Ihr offenes Feedback und Ihre Geduld.', pt: 'Muito obrigado pelo seu feedback franco e pela sua paciência.' }
      ],
      exercise: 'Escreva uma resposta em três passos para um cliente insatisfeito com um erro de entrega.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Networking, indicações e parcerias recorrentes',
      focus: 'Use "weiterempfehlen" (indicar), "in Kontakt bleiben" (manter contato) e "zusammenarbeiten" (colaborar) para construir rede.',
      examples: [
        { target: 'Lassen Sie uns gern über LinkedIn in Kontakt bleiben.', pt: 'Vamos manter contato com prazer pelo LinkedIn.' },
        { target: 'Wenn Sie jemanden für Design brauchen, empfehle ich Sie gern weiter.', pt: 'Se precisar de alguém para design, indico você com prazer.' },
        { target: 'Die Zusammenarbeit hat mir großen Spaß gemacht.', pt: 'Foi um grande prazer trabalhar junto.' },
        { target: 'Dürfte ich Ihr Projekt als Referenz in meinem Portfolio nennen?', pt: 'Eu poderia citar seu projeto como referência no meu portfólio?' },
        { target: 'Ich melde mich nächsten Monat noch einmal mit einem kurzen Update.', pt: 'Entro em contato novamente no próximo mês com uma atualização breve.' }
      ],
      exercise: 'Redija uma mensagem pedindo autorização para incluir um projeto concluído no seu portfólio.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressando opiniões com nuances',
      focus: 'Vá além de "Ich denke" usando "Meiner Meinung nach", "Ich habe den Eindruck" e "Aus meiner Sicht".',
      examples: [
        { target: 'Meiner Meinung nach sollte man Qualität vor Tempo stellen.', pt: 'Na minha opinião deve-se priorizar qualidade antes de velocidade.' },
        { target: 'Aus meiner Sicht fehlt dem Konzept noch eine klare Zielgruppe.', pt: 'Do meu ponto de vista ainda falta um público-alvo claro ao conceito.' },
        { target: 'Ich habe den Eindruck, dass beide Seiten kompromissbereit sind.', pt: 'Tenho a impressão de que ambos os lados estão dispostos a ceder.' },
        { target: 'Einerseits spart das Geld, andererseits kostet es viel Zeit.', pt: 'Por um lado isso economiza dinheiro, por outro custa muito tempo.' },
        { target: 'Im Großen und Ganzen bin ich mit dem Ergebnis sehr zufrieden.', pt: 'De modo geral estou muito satisfeito com o resultado.' }
      ],
      exercise: 'Dê sua opinião sobre trabalho remoto usando "einerseits ... andererseits ...".'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contrastando ideias com obwohl e trotzdem',
      focus: '"obwohl" é subordinativa (verbo no fim); "trotzdem" é advérbio conectivo (verbo logo após na 2a posição).',
      examples: [
        { target: 'Obwohl es stark regnete, sind alle pünktlich erschienen.', pt: 'Embora chovesse forte, todos compareceram pontualmente.' },
        { target: 'Ich war sehr müde; trotzdem habe ich die Lektion beendet.', pt: 'Eu estava muito cansado; mesmo assim concluí a lição.' },
        { target: 'Obwohl das Thema komplex ist, wirkt es jetzt viel klarer.', pt: 'Embora o tema seja complexo, parece agora muito mais claro.' },
        { target: 'Der Weg war weit, trotzdem hat sich der Ausflug gelohnt.', pt: 'O caminho era longo, mesmo assim o passeio valeu a pena.' },
        { target: 'Sie nahm den Auftrag an, obwohl die Frist knapp war.', pt: 'Ela aceitou o trabalho embora o prazo fosse apertado.' }
      ],
      exercise: 'Reescreva uma frase com "obwohl" transformando-a em uma frase equivalente com "trotzdem".'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses e cenários com Konjunktiv II',
      focus: 'Para imaginar situações irreais ou desejar algo educadamente, use "wäre", "hätte", "könnte" ou "würde + infinitivo".',
      examples: [
        { target: 'Wenn ich mehr Freizeit hätte, würde ich ein Instrument lernen.', pt: 'Se eu tivesse mais tempo livre, aprenderia um instrumento.' },
        { target: 'Ohne deine Hilfe wäre ich heute nicht fertig geworden.', pt: 'Sem a sua ajuda eu não teria terminado hoje.' },
        { target: 'Das könnte eine wirklich spannende Chance für uns sein.', pt: 'Isso poderia ser uma chance realmente empolgante para nós.' },
        { target: 'An deiner Stelle würde ich das Angebot ruhig prüfen.', pt: 'No seu lugar eu analisaria a proposta com calma.' },
        { target: 'Wäre es nicht sinnvoll, erst einen Prototyp zu testen?', pt: 'Não seria sensato testar primeiro um protótipo?' }
      ],
      exercise: 'Complete a frase "Wenn ich ein Jahr frei hätte, ..." com duas ideias pessoais.'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contando histórias no passado com naturalidade',
      focus: 'Combine marcadores narrativos (damals, plötzlich, am Ende) com Perfekt na fala e Präteritum para sein/haben/modais.',
      examples: [
        { target: 'Damals wohnte ich noch in einer kleinen Studenten-WG.', pt: 'Naquela época eu ainda morava em uma pequena república estudantil.' },
        { target: 'Plötzlich fiel im ganzen Viertel der Strom aus.', pt: 'De repente acabou a energia no bairro inteiro.' },
        { target: 'Zuerst wussten wir nicht recht, was wir tun sollten.', pt: 'A princípio não sabíamos direito o que deveríamos fazer.' },
        { target: 'Zum Glück hatte mein Mitbewohner noch Kerzen im Schrank.', pt: 'Por sorte meu colega de apartamento ainda tinha velas no armário.' },
        { target: 'Am Ende lachten wir den ganzen Abend über das Chaos.', pt: 'No final rimos a noite inteira da bagunça.' }
      ],
      exercise: 'Conte uma situação inesperada que aconteceu com você em quatro frases usando plötzlich e am Ende.'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Humor sutil, ironia leve e expressões idiomáticas',
      focus: 'Expressões figuradas tornam sua fala autêntica: "Daumen drücken" (torcer), "auf dem Holzweg sein" (estar enganado), "ins kalte Wasser springen" (se jogar no desafio).',
      examples: [
        { target: 'Ich drücke dir für das Gespräch morgen fest die Daumen!', pt: 'Estou torcendo muito por você na conversa de amanhã!' },
        { target: 'In diesem Job musste ich am Anfang ins kalte Wasser springen.', pt: 'Neste emprego tive que cair direto no desafio logo no início.' },
        { target: 'Das kostet ja nicht die Welt, probieren wir es aus.', pt: 'Isso não custa os olhos da cara, vamos testar.' },
        { target: 'Alles halb so wild, das kriegen wir schnell hin.', pt: 'Não é nada tão grave, resolvemos isso rapidinho.' },
        { target: 'Du hast mit dieser Einschätzung den Nagel auf den Kopf getroffen.', pt: 'Você acertou em cheio com essa avaliação.' }
      ],
      exercise: 'Use "Daumen drücken" e "alles halb so wild" em duas situações diferentes.'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Ganhando tempo para pensar sem travar',
      focus: 'Em vez de ficar em silêncio, use preenchimentos naturais como "Lassen Sie mich kurz überlegen", "Gute Frage" e "Wie soll ich sagen".',
      examples: [
        { target: 'Das ist eine gute Frage, lassen Sie mich kurz überlegen.', pt: 'Essa é uma boa pergunta, deixe-me pensar rapidamente.' },
        { target: 'Wie soll ich es am besten ausdrücken? Es kommt auf den Kontext an.', pt: 'Como expressar isso melhor? Depende do contexto.' },
        { target: 'Ehrlich gesagt habe ich darüber noch gar nicht so nachgedacht.', pt: 'Sinceramente eu nem tinha pensado muito sobre isso ainda.' },
        { target: 'Mir fehlt gerade das genaue Wort, ich meine so etwas wie Vertrauen.', pt: 'Está me faltando agora a palavra exata, quero dizer algo como confiança.' },
        { target: 'Wenn ich das kurz einordnen darf, sehe ich zwei Ebenen.', pt: 'Se me permite contextualizar rapidamente, vejo dois níveis.' }
      ],
      exercise: 'Grave uma resposta improvisada de 30 segundos começando com "Das ist eine gute Frage...".'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Debates, argumentos e concessões',
      focus: 'Reconheça o ponto do outro com "Zwar ... aber ..." antes de apresentar seu contra-argumento lógico.',
      examples: [
        { target: 'Zwar ist die Methode älter, aber sie liefert verlässliche Daten.', pt: 'Embora o método seja mais antigo, ele entrega dados confiáveis.' },
        { target: 'Ich verstehe Ihr Argument, sehe aber ein klares Risiko.', pt: 'Entendo seu argumento, mas vejo um risco claro.' },
        { target: 'Belege sprechen in diesem Fall deutlich gegen diese Annahme.', pt: 'As evidências falam neste caso claramente contra essa suposição.' },
        { target: 'Darüber hinaus sollten wir auch langfristige Kosten bedenken.', pt: 'Além disso deveríamos considerar também os custos de longo prazo.' },
        { target: 'Können wir uns auf einen realistischen Mittelweg einigen?', pt: 'Podemos chegar a um meio-termo realista?' }
      ],
      exercise: 'Defenda um ponto de vista sobre um tema atual usando "zwar ... aber ..." e "darüber hinaus".'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Diferenças regionais: Alemanha, Áustria e Suíça',
      focus: 'No sul e na Áustria dizem "Grüß Gott" e "Servus", na Suíça "Grüezi" (sem usar ß, sempre "ss"). O alemão padrão (Hochdeutsch) conecta todos.',
      examples: [
        { target: 'In Bayern hört man zur Begrüßung oft ein freundliches Servus.', pt: 'Na Baviera ouve-se com frequência um simpático Servus como cumprimento.' },
        { target: 'In der Schweiz verwendet man statt ß durchgehend ein doppeltes s.', pt: 'Na Suíça usa-se continuamente ss duplo no lugar de ß.' },
        { target: 'In Österreich heißen Tomaten meistens Paradeiser und Brötchen Semmeln.', pt: 'Na Áustria tomates costumam se chamar Paradeiser e pãezinhos Semmeln.' },
        { target: 'Trotz verschiedener Dialekte verstehen alle das Hochdeutsche.', pt: 'Apesar dos diferentes dialetos, todos entendem o alemão padrão.' },
        { target: 'Jede Region pflegt ihren eigenen Charme und Sprachrhythmus.', pt: 'Cada região preserva seu próprio charme e ritmo de fala.' }
      ],
      exercise: 'Anote três diferenças de vocabulário ou saudação entre Alemanha, Áustria e Suíça.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Discurso indireto e relatando o que disseram',
      focus: 'Na fala cotidiana, relate conversas usando "Sie sagte, dass..." ou "Er meinte, er komme..." com foco em clareza.',
      examples: [
        { target: 'Meine Kollegin meinte, dass das Budget bereits genehmigt wurde.', pt: 'Minha colega disse que o orçamento já foi aprovado.' },
        { target: 'Der Kunde hat bestätigt, er brauche keine weiteren Änderungen.', pt: 'O cliente confirmou que não precisa de mais alterações.' },
        { target: 'Er fragte mich, ob ich nächste Woche nach Düsseldorf fahre.', pt: 'Ele me perguntou se eu vou para Düsseldorf na semana que vem.' },
        { target: 'Die Nachbarin erzählte, die Straße werde bald saniert.', pt: 'A vizinha contou que a rua logo será reformada.' },
        { target: 'Ich habe verstanden, dass wir morgen früher starten.', pt: 'Entendi que vamos começar mais cedo amanhã.' }
      ],
      exercise: 'Relate em duas frases uma mensagem que você recebeu hoje usando "er/sie sagte, dass..." e "ob".'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Plano contínuo de fluência e autonomia real',
      focus: 'Consolidar um idioma exige uso real semanal: escuta ativa, leitura de temas de interesse, escrita curta e conversas com nativos.',
      examples: [
        { target: 'Heute kann ich mich auf Deutsch klar und sicher ausdrücken.', pt: 'Hoje consigo me expressar em alemão de forma clara e segura.' },
        { target: 'Ab jetzt schaue ich jeden Freitag eine Serie auf Deutsch.', pt: 'A partir de agora assisto toda sexta a uma série em alemão.' },
        { target: 'Ich suche mir einen Sprachtandem-Partner für wöchentliche Gespräche.', pt: 'Vou procurar um parceiro de intercâmbio linguístico para conversas semanais.' },
        { target: 'Neue Wörter lerne ich nur noch direkt im Kontext.', pt: 'Palavras novas eu agora aprendo apenas diretamente no contexto.' },
        { target: 'Das nächste große Ziel ist eine echte Präsentation ohne Notizen.', pt: 'A próxima grande meta é uma apresentação real sem anotações.' }
      ],
      exercise: 'Escreva um compromisso de cinco linhas em alemão com sua rotina de manutenção para o próximo mês.'
    }
  ]
};
