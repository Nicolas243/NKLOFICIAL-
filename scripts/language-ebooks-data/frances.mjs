export default {
  slug: 'frances',
  name: 'Francês',
  nativeName: 'Français',
  title: 'Francês para ganhar possibilidades',
  audio: 'french',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia de pronúncia, nasais e liaisons para brasileiros',
    intro: 'O francês assusta pela diferença entre escrita e fala, mas segue regras bem regulares. Ao dominar consoantes finais mudas, vogais nasais e ligações sonoras, sua compreensão dá um salto imediato.',
    points: [
      {
        label: 'Consoantes finais geralmente mudas',
        example: 'petit / beaucoup / temps / rendez-vous / prix',
        tip: 'Na maioria das palavras francesas, d, s, t, x, p e z no final não são pronunciados. Uma exceção prática é a regra "CaReFuL": c, r, f e l finais costumam soar (sac, soir, neuf, hôtel), exceto infinitivos em -er (parler = parlê).'
      },
      {
        label: 'Diferença crucial entre u e ou',
        example: 'tu / tout | rue / roue | vu / vous',
        tip: 'O "ou" francês equivale ao u do português (tout = tu). Já o "u" isolado exige fazer biquinho de u enquanto tenta falar a vogal i.'
      },
      {
        label: 'Vogais nasais limpas e distintas',
        example: 'bon / banc / bien / lundi / matin',
        tip: 'Evite pronunciar o m ou o n no fim da sílaba como consoante separada. Em "bon" (som nasal fechado), "blanc" (nasal aberto) e "matin" (nasal esticado), a vogal carrega a nasalidade sozinha.'
      },
      {
        label: 'O r gutural suave',
        example: 'merci / Paris / travailler / bonjour / projet',
        tip: 'O r francês é feito no fundo da garganta, como um sopro leve próximo ao rr carioca suave em "carro", mas com bem menos força e sem vibrar a ponta da língua.'
      },
      {
        label: 'Liaisons e elisões (j’ai, l’hôtel, vous avez)',
        example: 'les amis (lezami) / un hôtel (unotel) / nous avons (nuzavon)',
        tip: 'Quando uma palavra termina em consoante muda e a próxima começa por vogal ou h mudo, a consoante ganha som e liga as duas palavras. Já a elisão corta a vogal final com apóstrofo: "le ami" vira "l’ami".'
      },
      {
        label: 'Polidez obrigatória: bonjour antes de qualquer pedido',
        example: 'Bonjour, je voudrais... / Merci, bonne journée !',
        tip: 'Na cultura francófona, entrar em uma loja ou puxar assunto sem começar com "Bonjour" (ou "Bonsoir") soa abrupto. Sempre abra com saudação e feche com "Bonne journée" ou "Bonne soirée".'
      },
      {
        label: 'Registro formal com vous',
        example: 'Vous travaillez à Lyon ? / Pouvez-vous répéter ?',
        tip: '"Vous" serve tanto para plural quanto para tratamento formal individual (clientes, recrutadores, desconhecidos). Só mude para "tu" quando houver abertura clara.'
      },
      {
        label: 'Falsos amigos que causam confusão',
        example: 'attendre (esperar), entendre (ouvir), bureau (escritório)',
        tip: 'Cuidado: "rester" é ficar/permanecer, "demander" é pedir ou perguntar, "déjeuner" é almoço, "dîner" é jantar, "actuellement" é atualmente e "librairie" é livraria.'
      }
    ]
  },
  dialogues: [
    {
      title: 'Apresentação e networking profissional',
      context: 'Dois profissionais conversando durante um fórum de tecnologia e produto em Lyon.',
      lines: [
        { speaker: 'Camille', target: 'Bonjour ! Je m’appelle Camille, je gère l’équipe produit dans une entreprise ici à Lyon.', pt: 'Bom dia! Me chamo Camille, gerencio a equipe de produto em uma empresa aqui em Lyon.' },
        { speaker: 'Henrique', target: 'Enchanté, Camille. Je suis Henrique et je travaille comme designer indépendant depuis le Brésil.', pt: 'Muito prazer, Camille. Sou Henrique e trabalho como designer independente do Brasil.' },
        { speaker: 'Camille', target: 'Vous collaborez déjà avec des clients francophones ?', pt: 'Você já colabora com clientes francófonos?' },
        { speaker: 'Henrique', target: 'Oui, surtout avec des startups à Paris et à Montréal qui refont leur parcours client.', pt: 'Sim, sobretudo com startups em Paris e Montreal que estão refazendo sua jornada do cliente.' },
        { speaker: 'Camille', target: 'Justement, nous cherchons un regard externe pour simplifier notre application mobile.', pt: 'Justamente estamos buscando um olhar externo para simplificar nosso aplicativo mobile.' },
        { speaker: 'Henrique', target: 'Quelle belle coïncidence. On peut échanger nos profils LinkedIn pour que je vous envoie mon portfolio ?', pt: 'Que boa coincidência. Podemos trocar perfis no LinkedIn para eu te enviar meu portfólio?' },
        { speaker: 'Camille', target: 'Avec plaisir ! Écrivez-moi demain matin et nous calerons un court appel.', pt: 'Com prazer! Me escreva amanhã de manhã e marcamos uma chamada curta.' }
      ]
    },
    {
      title: 'Café, restaurante e compras',
      context: 'Pedido de almoço rápido em um bistrô parisiense perto do trabalho.',
      lines: [
        { speaker: 'Client', target: 'Bonjour, est-ce que vous avez une table libre pour deux personnes ?', pt: 'Bom dia, vocês têm uma mesa livre para duas pessoas?' },
        { speaker: 'Serveur', target: 'Bonjour, oui tout à fait. Installez-vous près de la fenêtre au fond.', pt: 'Bom dia, sim, com certeza. Podem se acomodar perto da janela ao fundo.' },
        { speaker: 'Client', target: 'Merci beaucoup. Quelle est la formule du midi aujourd’hui ?', pt: 'Muito obrigado. Qual é o menu executivo do meio-dia hoje?' },
        { speaker: 'Serveur', target: 'Nous proposons une soupe de courge suivie d’un filet de saumon ou d’une tarte aux légumes.', pt: 'Oferecemos uma sopa de abóbora seguida de filé de salmão ou torta de legumes.' },
        { speaker: 'Client', target: 'Je vais prendre la tarte aux légumes et une carafe d’eau, s’il vous plaît.', pt: 'Vou querer a torta de legumes e uma jarra de água, por favor.' },
        { speaker: 'Serveur', target: 'Parfait. Vous souhaitez un café ou un dessert après le repas ?', pt: 'Perfeito. Deseja um café ou uma sobremesa depois da refeição?' },
        { speaker: 'Client', target: 'Juste un allongé avec l’addition à la fin, merci et bon courage pour le service.', pt: 'Apenas um café mais longo com a conta no final, obrigado e bom serviço.' }
      ]
    },
    {
      title: 'Entrevista de trabalho remoto para cliente internacional',
      context: 'Primeira entrevista por vídeo com uma diretora de operações sediada em Montreal.',
      lines: [
        { speaker: 'Recruteuse', target: 'Bonjour Gabriel, merci d’être présent à l’heure. Pouvez-vous résumer votre parcours récent ?', pt: 'Bom dia Gabriel, obrigada por estar presente no horário. Pode resumir sua trajetória recente?' },
        { speaker: 'Gabriel', target: 'Depuis quatre ans, j’accompagne des équipes distribuées en mode entièrement asynchrone.', pt: 'Há quatro anos acompanho equipes distribuídas em modo inteiramente assíncrono.' },
        { speaker: 'Recruteuse', target: 'Comment évitez-vous les malentendus quand les collègues sont sur d’autres fuseaux horaires ?', pt: 'Como você evita mal-entendidos quando os colegas estão em outros fusos horários?' },
        { speaker: 'Gabriel', target: 'Je rédige un compte rendu clair après chaque point et je confirme les échéances par écrit.', pt: 'Redijo uma ata clara após cada alinhamento e confirmo os prazos por escrito.' },
        { speaker: 'Recruteuse', target: 'Quelle est votre disponibilité hebdomadaire et votre fonctionnement tarifaire ?', pt: 'Qual é a sua disponibilidade semanal e como você cobra?' },
        { speaker: 'Gabriel', target: 'Je peux consacrer vingt heures par semaine dès lundi prochain sur un forfait mensuel défini.', pt: 'Posso dedicar vinte horas por semana a partir da próxima segunda em um pacote mensal definido.' },
        { speaker: 'Recruteuse', target: 'C’est très clair. Je vous partage le cahier des charges dans l’après-midi.', pt: 'Está muito claro. Compartilho o escopo técnico com você hoje à tarde.' }
      ]
    },
    {
      title: 'Resolvendo um imprevisto ou pedindo esclarecimento',
      context: 'Troca rápida por vídeo após identificar uma divergência em uma planilha enviada ao cliente.',
      lines: [
        { speaker: 'Claire', target: 'Désolée de t’interrompre, Julien, mais j’ai repéré un écart dans le rapport de mai.', pt: 'Desculpe te interromper, Julien, mas identifiquei uma divergência no relatório de maio.' },
        { speaker: 'Julien', target: 'Dis-moi tout, qu’est-ce qui ne correspond pas exactement ?', pt: 'Me diga tudo, o que não está batendo exatamente?' },
        { speaker: 'Claire', target: 'Le total de la deuxième feuille semble exclure les commandes annulées.', pt: 'O total da segunda aba parece excluir os pedidos cancelados.' },
        { speaker: 'Julien', target: 'Bien vu, je vérifie la formule dans mon fichier source tout de suite.', pt: 'Bem observado, vou verificar a fórmula no meu arquivo original agora mesmo.' },
        { speaker: 'Claire', target: 'Si tu veux, je partage mon écran pour te montrer la cellule exacte.', pt: 'Se quiser, compartilho minha tela para te mostrar a célula exata.' },
        { speaker: 'Julien', target: 'Merci, j’ai compris l’erreur : un filtre est resté actif lors de l’export.', pt: 'Obrigado, entendi o erro: um filtro ficou ativo durante a exportação.' },
        { speaker: 'Claire', target: 'Parfait, renvoie-moi la version corrigée avant seize heures pour qu’on reste dans les temps.', pt: 'Perfeito, reenvie a versão corrigida antes das dezesseis horas para ficarmos no prazo.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional com envio de proposta',
      target: 'Objet : Proposition de collaboration pour [Nom du projet]\n\nBonjour [Prénom],\n\nJe vous remercie pour notre échange d’aujourd’hui. Comme convenu, vous trouverez en pièce jointe ma proposition détaillée comprenant le périmètre, le calendrier de livraison et le budget global pour [objectif principal].\n\nLa mission s’organise en deux étapes : un diagnostic initial durant la première semaine, puis la mise en œuvre complète sur les trois semaines suivantes. Une révision finale ainsi que la documentation de passation sont incluses.\n\nSi cette approche vous convient, il vous suffit de répondre à ce message afin de confirmer la date de démarrage.\n\nBien cordialement,\n[Votre nom]',
      pt: 'Assunto: Proposta de colaboração para [Nome do projeto]\n\nOlá [Nome],\n\nAgradeço pela nossa conversa de hoje. Conforme combinado, você encontrará em anexo minha proposta detalhada contendo o escopo, o cronograma de entrega e o orçamento global para [objetivo principal].\n\nO trabalho se organiza em duas etapas: um diagnóstico inicial durante a primeira semana e, em seguida, a implementação completa nas três semanas seguintes. Uma revisão final e a documentação de entrega estão incluídas.\n\nSe esta abordagem atender às suas expectativas, basta responder a esta mensagem para confirmar a data de início.\n\nAtenciosamente,\n[Seu nome]'
    },
    {
      title: 'Mensagem curta para cliente ou recrutador',
      target: 'Bonjour [Prénom], ravi d’entrer en contact. J’ai vu que votre équipe recherche un renfort sur [domaine ou besoin]. J’accompagne depuis [X] ans des entreprises francophones et brésiliennes pour [résultat concret]. Voici mon portfolio : [lien]. Si cela résonne avec vos priorités, je suis disponible pour un court appel de quinze minutes cette semaine.',
      pt: 'Bom dia [Nome], prazer em entrar em contato. Vi que sua equipe está buscando reforço em [área ou necessidade]. Acompanho há [X] anos empresas francófonas e brasileiras para [resultado concreto]. Aqui está meu portfólio: [link]. Se isso conversar com suas prioridades, estou disponível para uma breve chamada de quinze minutos esta semana.'
    },
    {
      title: 'Apresentação pessoal para perfil ou entrevista',
      target: 'Je suis [Votre nom], spécialiste en [votre domaine] avec une expérience solide auprès d’équipes à distance. J’accorde une grande importance à la clarté écrite, au respect des délais et aux résultats mesurables. Je parle portugais couramment, français opérationnel avancé et anglais professionnel, ce qui facilite les projets internationaux. Je reste ouvert aux missions ciblées et aux collaborations durables.',
      pt: 'Sou [Seu nome], especialista em [sua área] com experiência sólida junto a equipes remotas. Dou grande importância à clareza escrita, ao cumprimento de prazos e a resultados mensuráveis. Falo português fluente, francês operacional avançado e inglês profissional, o que facilita projetos internacionais. Sigo aberto a projetos direcionados e colaborações duradouras.'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Cumprimentos formais e informais',
      focus: 'Em francês sempre abra qualquer interação com "bonjour" (dia) ou "bonsoir" (fim de tarde/noite); "salut" é apenas para pessoas próximas.',
      examples: [
        { target: 'Bonjour, comment allez-vous aujourd’hui ?', pt: 'Bom dia, como você está hoje?' },
        { target: 'Salut, ça va bien depuis hier ?', pt: 'Oi, tudo bem desde ontem?' },
        { target: 'Bonsoir madame, puis-je vous aider ?', pt: 'Boa noite senhora, posso ajudar?' },
        { target: 'Au revoir et très bonne journée à vous.', pt: 'Até logo e ótimo dia para você.' },
        { target: 'Bonne soirée, à demain matin sans faute.', pt: 'Boa noite, até amanhã de manhã sem falta.' }
      ],
      exercise: 'Pratique alternar "bonjour", "salut", "bonne journée" e "bonne soirée" em voz alta.'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Dizer nome, sobrenome e origem',
      focus: 'Note a elisão em "je m’appelle" e a diferença entre "nom" (sobrenome) e "prénom" (primeiro nome).',
      examples: [
        { target: 'Je m’appelle Lucas et mon nom de famille est Mendes.', pt: 'Me chamo Lucas e meu sobrenome é Mendes.' },
        { target: 'Je viens de Recife, sur la côte nord-est du Brésil.', pt: 'Venho de Recife, no litoral nordeste do Brasil.' },
        { target: 'J’habite actuellement à Florianópolis près de la mer.', pt: 'Moro atualmente em Florianópolis perto do mar.' },
        { target: 'Enchanté de faire enfin votre connaissance.', pt: 'Muito prazer em finalmente conhecer você.' },
        { target: 'Vous êtes originaire de quelle région exactement ?', pt: 'Você é natural de qual região exatamente?' }
      ],
      exercise: 'Escreva quatro frases usando "prénom", "nom", "je viens de" e "j’habite à".'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo être: identidade e profissão',
      focus: 'Não use artigo indefinido antes da profissão após "être": diga "je suis ingénieur" (nunca "je suis un ingénieur").',
      examples: [
        { target: 'Je suis chef de projet dans une agence digitale.', pt: 'Sou gerente de projetos em uma agência digital.' },
        { target: 'Nous sommes prêts à démarrer la réunion.', pt: 'Estamos prontos para começar a reunião.' },
        { target: 'Ma sœur est architecte et vit à Bordeaux.', pt: 'Minha irmã é arquiteta e mora em Bordeaux.' },
        { target: 'Vous êtes vraiment attentif aux détails.', pt: 'Você é realmente atento aos detalhes.' },
        { target: 'Cette étape est essentielle pour la suite.', pt: 'Esta etapa é essencial para a sequência.' }
      ],
      exercise: 'Monte três frases apresentando sua profissão e a de dois conhecidos sem artigo.'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo avoir, idade e necessidades básicas',
      focus: 'Idade, fome, sede, calor, frio, medo e pressa usam sempre "avoir" em francês: "j’ai trente ans", "j’ai faim".',
      examples: [
        { target: 'J’ai vingt-neuf ans et je travaille depuis huit ans.', pt: 'Tenho vinte e nove anos e trabalho há oito anos.' },
        { target: 'Nous avons besoin d’une heure supplémentaire.', pt: 'Precisamos de uma hora adicional.' },
        { target: 'Tu as un stylo disponible sur ton bureau ?', pt: 'Você tem uma caneta disponível na sua mesa?' },
        { target: 'J’ai un peu froid près de cette fenêtre ouverte.', pt: 'Estou com um pouco de frio perto desta janela aberta.' },
        { target: 'Ils ont beaucoup d’expérience avec les clients étrangers.', pt: 'Eles têm muita experiência com clientes estrangeiros.' }
      ],
      exercise: 'Escreva cinco frases verdadeiras usando "j’ai" para idade, necessidade e sensação física.'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Apresentar coisas e lugares com il y a',
      focus: '"Il y a" funciona no singular e no plural (não varia). Em fala rápida, soa quase como "y’a".',
      examples: [
        { target: 'Il y a une boulangerie excellente au bout de la rue.', pt: 'Há uma padaria excelente no fim da rua.' },
        { target: 'Il y a plusieurs salles calmes au premier étage.', pt: 'Há várias salas calmas no primeiro andar.' },
        { target: 'Il n’y a pas encore de réponse dans ma boîte.', pt: 'Ainda não há resposta na minha caixa de entrada.' },
        { target: 'Est-ce qu’il y a un ascenseur ici ?', pt: 'Há um elevador aqui?' },
        { target: 'Il y a beaucoup de monde devant la gare.', pt: 'Há muita gente na frente da estação.' }
      ],
      exercise: 'Descreva quatro coisas que existem e duas que não existem no seu bairro.'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Números, telefones e soletração',
      focus: 'Na França os telefones são lidos em cinco pares de dois dígitos. Atenção aos números 70 (soixante-dix), 80 (quatre-vingts) e 90 (quatre-vingt-dix).',
      examples: [
        { target: 'Mon numéro commence par zéro six, quarante-deux.', pt: 'Meu número começa com zero seis, quarenta e dois.' },
        { target: 'Pourriez-vous épeler votre nom de famille, s’il vous plaît ?', pt: 'Poderia soletrar seu sobrenome, por favor?' },
        { target: 'Mon adresse mail contient un tiret bas et une arobase.', pt: 'Meu e-mail contém um underline e um arroba.' },
        { target: 'Le rendez-vous aura lieu dans la salle soixante-quinze.', pt: 'O encontro acontecerá na sala setenta e cinco.' },
        { target: 'Le montant total atteint quatre-vingt-douze euros.', pt: 'O valor total chega a noventa e dois euros.' }
      ],
      exercise: 'Soletrar seu e-mail completo e dizer os números 72, 84 e 96 em voz alta.'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Cortesia essencial: s’il vous plaît e de rien',
      focus: 'Mude "s’il vous plaît" (formal) para "s’il te plaît" (informal). Para responder a "merci", varie entre "de rien", "je vous en prie" e "avec plaisir".',
      examples: [
        { target: 'Un verre d’eau plate, s’il vous plaît.', pt: 'Um copo de água sem gás, por favor.' },
        { target: 'Merci infiniment pour votre patience hier.', pt: 'Muito obrigado pela sua paciência ontem.' },
        { target: 'Je vous en prie, c’est tout à fait normal.', pt: 'Por nada, é totalmente normal.' },
        { target: 'Excusez-moi, est-ce que cette place est libre ?', pt: 'Com licença, este lugar está livre?' },
        { target: 'Pardon pour la gêne occasionnée ce matin.', pt: 'Desculpe pelo transtorno causado hoje de manhã.' }
      ],
      exercise: 'Pratique quatro trocas entre pedido educado, agradecimento e resposta cordial.'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Pedir para repetir e falar mais devagar',
      focus: 'Não finja que entendeu em ligações rápidas: use "plus lentement" e "reformuler" com segurança.',
      examples: [
        { target: 'Pourriez-vous parler un peu plus lentement, s’il vous plaît ?', pt: 'Poderia falar um pouco mais devagar, por favor?' },
        { target: 'Désolé, je n’ai pas bien saisi la dernière phrase.', pt: 'Desculpe, não entendi bem a última frase.' },
        { target: 'Que signifie exactement cette expression courante ?', pt: 'O que significa exatamente esta expressão comum?' },
        { target: 'Pouvez-vous reformuler avec des mots plus simples ?', pt: 'Pode reformular com palavras mais simples?' },
        { target: 'Parfait, là c’est limpide pour moi.', pt: 'Perfeito, agora ficou cristalino para mim.' }
      ],
      exercise: 'Repita em voz alta três frases diferentes para pedir esclarecimento.'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Quando usar tu ou vous',
      focus: 'Na dúvida profissional, comece sempre por "vous". Só mude quando o outro sugerir "on peut se tutoyer".',
      examples: [
        { target: 'Est-ce qu’on peut se tutoyer si cela vous convient ?', pt: 'Podemos nos tratar por "tu" se for confortável para você?' },
        { target: 'Vous préférez recevoir les notes avant lundi ?', pt: 'Você prefere receber as anotações antes de segunda?' },
        { target: 'Tu as déjà relu la deuxième page du contrat ?', pt: 'Você já releu a segunda página do contrato?' },
        { target: 'Merci à vous tous pour votre implication constante.', pt: 'Obrigado a todos vocês pelo envolvimento constante.' },
        { target: 'Je vous tiens au courant dès demain matin.', pt: 'Mantenho você informado já amanhã de manhã.' }
      ],
      exercise: 'Converta duas frases de "tu" para "vous" ajustando verbo e possessivo.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Artigos e contrações du, des, au, aux',
      focus: 'Em francês "de + le" vira "du", "de + les" vira "des", "à + le" vira "au" e "à + les" vira "aux". Nunca diga "de le" nem "à le".',
      examples: [
        { target: 'Je vais au bureau tôt pour préparer le dossier.', pt: 'Vou ao escritório cedo para preparar o dossiê.' },
        { target: 'Le ton du message reste professionnel et chaleureux.', pt: 'O tom da mensagem permanece profissional e acolhedor.' },
        { target: 'Elle parle souvent aux partenaires canadiens.', pt: 'Ela fala frequentemente com os parceiros canadenses.' },
        { target: 'La qualité des images change toute la page.', pt: 'A qualidade das imagens muda a página inteira.' },
        { target: 'L’hôtel se situe juste à côté de la gare.', pt: 'O hotel fica bem ao lado da estação.' }
      ],
      exercise: 'Escreva cinco frases empregando corretamente "au", "aux", "du", "des" e "de la".'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Horas exatas, meias e minutos',
      focus: 'Use "il est..." sempre no singular, e diga a palavra "heures" (com ligação em "huit heures" ou "deux heures").',
      examples: [
        { target: 'Il est huit heures et quart du matin.', pt: 'São oito e quinze da manhã.' },
        { target: 'La conférence débute à quatorze heures trente.', pt: 'A conferência começa às catorze e trinta.' },
        { target: 'Il est midi moins dix, allons bientôt déjeuner.', pt: 'São dez para o meio-dia, vamos almoçar em breve.' },
        { target: 'Le train arrive à vingt et une heures précises.', pt: 'O trem chega às vinte e uma horas em ponto.' },
        { target: 'À quelle heure fermez-vous le vendredi soir ?', pt: 'A que horas vocês fecham na sexta à noite?' }
      ],
      exercise: 'Diga em voz alta cinco horários do seu dia usando o formato 24h comum na França.'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana e rotina semanal',
      focus: 'Os dias se escrevem com minúscula. Use "le lundi" para hábito (todas as segundas) e apenas "lundi" para a próxima segunda.',
      examples: [
        { target: 'Lundi prochain j’anime un atelier en ligne.', pt: 'Na próxima segunda conduzo uma oficina online.' },
        { target: 'Le mercredi je cours dans le parc avant huit heures.', pt: 'Às quartas corro no parque antes das oito.' },
        { target: 'Le vendredi après-midi je classe tous mes fichiers.', pt: 'À sexta à tarde organizo todos os meus arquivos.' },
        { target: 'Tu es disponible mardi en fin de matinée ?', pt: 'Você está disponível terça no fim da manhã?' },
        { target: 'Le week-end je coupe totalement les notifications pro.', pt: 'No fim de semana desligo totalmente as notificações profissionais.' }
      ],
      exercise: 'Monte sua semana de segunda a sexta diferenciando dias pontuais e recorrentes.'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses, datas e estações do ano',
      focus: 'Use "en" antes das estações ("en été, en hiver, en automne"), exceto "au printemps" (na primavera).',
      examples: [
        { target: 'Le lancement officiel aura lieu le quinze octobre.', pt: 'O lançamento oficial acontecerá em quinze de outubro.' },
        { target: 'Au printemps les journées deviennent très agréables.', pt: 'Na primavera os dias ficam muito agradáveis.' },
        { target: 'En août beaucoup de bureaux tournent au ralenti.', pt: 'Em agosto muitos escritórios funcionam em ritmo reduzido.' },
        { target: 'Mon abonnement se termine le premier décembre.', pt: 'Minha assinatura termina em primeiro de dezembro.' },
        { target: 'En hiver il fait nuit dès dix-sept heures ici.', pt: 'No inverno escurece já às dezessete horas aqui.' }
      ],
      exercise: 'Escreva quatro datas importantes do ano mencionando mês e estação.'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Verbos pronominais da rotina diária',
      focus: 'Ações reflexivas exigem pronome duplo: "je me réveille", "je me lève", "je me couche".',
      examples: [
        { target: 'Je me réveille vers six heures et demie sans stress.', pt: 'Acordo por volta das seis e meia sem estresse.' },
        { target: 'Je me lève aussitôt pour faire chauffer le café.', pt: 'Levanto imediatamente para aquecer o café.' },
        { target: 'Elle se prépare tranquillement avant de sortir.', pt: 'Ela se arruma tranquilamente antes de sair.' },
        { target: 'Nous nous couchons rarement après vingt-trois heures.', pt: 'Raramente vamos dormir depois das vinte e três horas.' },
        { target: 'Je ne me souviens plus du code d’accès.', pt: 'Não me lembro mais do código de acesso.' }
      ],
      exercise: 'Descreva cinco passos da sua rotina diária com verbos pronominais.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Advérbios de frequência',
      focus: 'Coloque o advérbio logo depois do verbo conjugado: "je lis souvent", "je ne regarde jamais".',
      examples: [
        { target: 'J’écoute souvent des émissions françaises en marchant.', pt: 'Ouço frequentemente programas franceses caminhando.' },
        { target: 'Je ne bois jamais de café après seize heures.', pt: 'Nunca tomo café depois das dezesseis horas.' },
        { target: 'Parfois nous travaillons depuis une bibliothèque calme.', pt: 'Às vezes trabalhamos de uma biblioteca calma.' },
        { target: 'Il vérifie toujours son agenda la veille au soir.', pt: 'Ele sempre verifica a agenda na véspera à noite.' },
        { target: 'Je prends rarement l’avion pour de courts trajets.', pt: 'Raramente pego avião para trajetos curtos.' }
      ],
      exercise: 'Escreva cinco frases reais usando toujours, souvent, parfois, rarement e jamais.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Futuro próximo com aller + infinitif',
      focus: 'A estrutura "aller + infinitivo" é extremamente usada na fala para expressar planos próximos e intenções imediatas.',
      examples: [
        { target: 'Je vais réviser ce vocabulaire pendant trente minutes.', pt: 'Vou revisar este vocabulário durante trinta minutos.' },
        { target: 'Nous allons publier la nouvelle version dès lundi.', pt: 'Vamos publicar a nova versão já na segunda.' },
        { target: 'Qu’est-ce que tu vas faire après ton cours ?', pt: 'O que você vai fazer depois da sua aula?' },
        { target: 'Ils vont déménager dans un quartier plus vert.', pt: 'Eles vão se mudar para um bairro mais verde.' },
        { target: 'Ce soir je ne vais pas ouvrir mon ordinateur.', pt: 'Hoje à noite não vou abrir meu computador.' }
      ],
      exercise: 'Liste quatro ações concretas para os próximos dias com "je vais" e "nous allons".'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcar, confirmar e remarcar encontros',
      focus: 'Use "prendre rendez-vous", "confirmer", "reporter" (adiar) e "avancer" (adiantar) com clareza.',
      examples: [
        { target: 'Est-ce qu’on peut fixer un rendez-vous jeudi matin ?', pt: 'Podemos marcar um encontro quinta de manhã?' },
        { target: 'Je confirme notre créneau de quinze heures demain.', pt: 'Confirmo nosso horário das quinze horas amanhã.' },
        { target: 'Je dois malheureusement reporter notre appel à mardi.', pt: 'Infelizmente preciso adiar nossa chamada para terça.' },
        { target: 'Serait-il possible d’avancer la réunion d’une heure ?', pt: 'Seria possível adiantar a reunião em uma hora?' },
        { target: 'Je viens de vous envoyer l’invitation par courriel.', pt: 'Acabei de enviar o convite por e-mail.' }
      ],
      exercise: 'Redija uma mensagem curta remarcando uma reunião de terça para quarta.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Duração com depuis, pendant e dans',
      focus: '"Depuis" liga o passado ao presente; "pendant" mede duração fechada; "dans" indica daqui a quanto tempo.',
      examples: [
        { target: 'J’étudie le français depuis presque un an.', pt: 'Estudo francês há quase um ano.' },
        { target: 'J’ai travaillé à Bruxelles pendant six mois.', pt: 'Trabalhei em Bruxelas durante seis meses.' },
        { target: 'Le train part dans exactement dix minutes.', pt: 'O trem parte daqui a exatamente dez minutos.' },
        { target: 'Il attend une confirmation depuis hier midi.', pt: 'Ele espera uma confirmação desde ontem ao meio-dia.' },
        { target: 'La formation complète dure environ huit semaines.', pt: 'A formação completa dura cerca de oito semanas.' }
      ],
      exercise: 'Crie três frases contrastando "depuis", "pendant" e "dans".'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Falar do clima com il fait e il pleut',
      focus: 'Para o tempo meteorológico use sujeito impessoal "il": "il fait beau", "il fait froid", "il pleut", "il neige".',
      examples: [
        { target: 'Il fait très doux cet après-midi malgré le vent.', pt: 'Está muito ameno esta tarde apesar do vento.' },
        { target: 'Il pleut sans arrêt depuis tôt ce matin.', pt: 'Está chovendo sem parar desde cedo hoje de manhã.' },
        { target: 'La météo annonce vingt-huit degrés samedi prochain.', pt: 'A previsão anuncia vinte e oito graus no próximo sábado.' },
        { target: 'Le ciel reste gris mais la visibilité est bonne.', pt: 'O céu segue cinza, mas a visibilidade está boa.' },
        { target: 'S’il fait beau dimanche, nous irons marcher au lac.', pt: 'Se fizer sol domingo, iremos caminhar no lago.' }
      ],
      exercise: 'Descreva o clima de hoje e o clima típico da sua estação favorita.'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Atrasos, feriados e avisos rápidos',
      focus: 'Memorize "en retard", "en avance", "jour férié" e "je vous prie de m’excuser pour ce retard".',
      examples: [
        { target: 'Désolé pour le retard, la ligne de métro était bloquée.', pt: 'Desculpe pelo atraso, a linha de metrô estava bloqueada.' },
        { target: 'Je suis arrivé dix minutes en avance au café.', pt: 'Cheguei dez minutos adiantado ao café.' },
        { target: 'Lundi prochain est un jour férié dans tout le pays.', pt: 'Segunda próxima é feriado no país inteiro.' },
        { target: 'Le bus accuse près d’un quart d’heure de retard.', pt: 'O ônibus está com quase quinze minutos de atraso.' },
        { target: 'Je préviens toujours dès qu’un imprévu survient.', pt: 'Sempre aviso assim que surge algum imprevisto.' }
      ],
      exercise: 'Escreva dois avisos breves: um sobre atraso de dez minutos e outro sobre feriado.'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e mobiliário',
      focus: 'Vocabulário doméstico: "salon", "cuisine", "chambre" (quarto), "salle de bain", "bureau" (escritório/mesa).',
      examples: [
        { target: 'La cuisine est lumineuse et donne sur une petite cour.', pt: 'A cozinha é iluminada e dá para um pequeno pátio.' },
        { target: 'J’ai installé un bureau ergonomique dans la deuxième chambre.', pt: 'Instalei uma escrivaninha ergonômica no segundo quarto.' },
        { target: 'Les clés restent souvent sur le meuble de l’entrée.', pt: 'As chaves costumam ficar no móvel da entrada.' },
        { target: 'Le salon dispose d’un grand canapé gris confortable.', pt: 'A sala dispõe de um grande sofá cinza confortável.' },
        { target: 'Il manque encore une lampe chaude près du fauteuil.', pt: 'Ainda falta uma luminária quente perto da poltrona.' }
      ],
      exercise: 'Descreva seu espaço de trabalho em casa citando quatro móveis ou objetos.'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas e organização',
      focus: 'Expressões frequentes: "faire la vaisselle" (lavar louça), "faire la lessive" (lavar roupa), "sortir les poubelles" e "passer l’aspirateur".',
      examples: [
        { target: 'C’est mon tour de sortir les poubelles ce soir.', pt: 'É minha vez de tirar o lixo hoje à noite.' },
        { target: 'J’ai lancé une lessive de linge clair ce matin.', pt: 'Coloquei uma lavagem de roupa clara hoje de manhã.' },
        { target: 'Après le dîner nous rangeons toujours la cuisine ensemble.', pt: 'Depois do jantar sempre arrumamos a cozinha juntos.' },
        { target: 'Il faudra passer l’aspirateur dans le couloir principal.', pt: 'Vai ser preciso passar o aspirador no corredor principal.' },
        { target: 'Tu peux arroser les plantes du balcon avant de partir ?', pt: 'Você pode regar as plantas da varanda antes de sair?' }
      ],
      exercise: 'Monte uma lista de quatro tarefas domésticas para dividir na semana.'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família, parentes e estado civil',
      focus: 'Conheça "parents" (pais), "proches" (familiares/próximos), "beaux-parents" (sogros) e "conjoint" (cônjuge/parceiro).',
      examples: [
        { target: 'Mes parents habitent près du centre et nous visitent souvent.', pt: 'Meus pais moram perto do centro e nos visitam frequentemente.' },
        { target: 'J’ai deux frères cadets et une nièce très curieuse.', pt: 'Tenho dois irmãos mais novos e uma sobrinha muito curiosa.' },
        { target: 'Mon conjoint et moi avons adopté un chat récemment.', pt: 'Meu parceiro e eu adotamos um gato recentemente.' },
        { target: 'Ses beaux-parents préparent une grande fête familiale.', pt: 'Os sogros dele estão preparando uma grande festa em família.' },
        { target: 'Je suis célibataire mais très entouré par mes amis.', pt: 'Estou solteiro, mas muito cercado pelos meus amigos.' }
      ],
      exercise: 'Apresente quatro pessoas da sua família dizendo vínculo, profissão e cidade.'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrever aparência e personalidade',
      focus: 'Use "être" para adjetivos (calme, fiable, drôle) e "avoir" para olhos e cabelo (les cheveux bouclés, les yeux verts).',
      examples: [
        { target: 'Elle a les cheveux bouclés et un regard très vif.', pt: 'Ela tem cabelos cacheados e um olhar muito vivo.' },
        { target: 'C’est quelqu’un de patient, sincère et très méthodique.', pt: 'É alguém paciente, sincero e muito metódico.' },
        { target: 'Mon responsable est direct mais toujours bienveillant.', pt: 'Meu gestor é direto, mas sempre gentil.' },
        { target: 'Son cousin est vraiment drôle quand il raconte ses voyages.', pt: 'O primo dele é realmente engraçado quando conta suas viagens.' },
        { target: 'Il porte des lunettes fines et une veste marine.', pt: 'Ele usa óculos finos e um blazer azul-marinho.' }
      ],
      exercise: 'Descreva um colega de confiança usando três qualidades e dois traços físicos.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Gostos e preferências com aimer e préférer',
      focus: 'Para coisas e atividades use "j’aime bien" (gosto bastante), "j’adore" (adoro) ou "je préfère" — cuidado: "j’aime" sozinho para pessoas pode soar romântico.',
      examples: [
        { target: 'J’aime beaucoup marcher tôt le dimanche matin.', pt: 'Gosto muito de caminhar cedo no domingo de manhã.' },
        { target: 'Nous adorons les documentaires sur l’architecture moderne.', pt: 'Adoramos documentários sobre arquitetura moderna.' },
        { target: 'Je préfère lire en version papier avant de dormir.', pt: 'Prefiro ler em versão impressa antes de dormir.' },
        { target: 'Est-ce que tu apprécies la cuisine libanaise ?', pt: 'Você aprecia culinária libanesa?' },
        { target: 'Je n’aime pas tellement les endroits trop bruyants.', pt: 'Não gosto muito de lugares barulhentos demais.' }
      ],
      exercise: 'Escreva cinco frases com j’aime beaucoup, j’adore, je préfère e je n’aime pas tellement.'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convidar, aceitar e recusar com delicadeza',
      focus: 'Combine "ça te dit de..." (você anima de...), "avec plaisir !" e "je ne peux pas cette fois" com outra sugestão.',
      examples: [
        { target: 'Ça te dit de dîner à la maison samedi soir ?', pt: 'Anima jantar lá em casa sábado à noite?' },
        { target: 'Avec grand plaisir, j’apporte le dessert si tu veux.', pt: 'Com grande prazer, levo a sobremesa se você quiser.' },
        { target: 'Merci pour l’invitation, je suis déjà pris ce soir-là.', pt: 'Obrigado pelo convite, já estou ocupado nessa noite.' },
        { target: 'On remet ça à la semaine prochaine volontiers ?', pt: 'Deixamos para a próxima semana com prazer?' },
        { target: 'Je te confirme demain matin dès que je vérifie.', pt: 'Confirmo amanhã de manhã assim que eu checar.' }
      ],
      exercise: 'Simule um convite e duas respostas diferentes: uma aceitando e outra propondo nova data.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Aluguel, apartamento e vizinhança',
      focus: 'Vocabulário essencial: "loyer" (aluguel), "charges comprises", "dépôt de garantie" (caução), "propriétaire" e "bail" (contrato).',
      examples: [
        { target: 'Je cherche un deux-pièces clair proche du tramway.', pt: 'Procuro um apartamento de um quarto iluminado perto do bonde.' },
        { target: 'Le loyer mensuel inclut déjà l’eau et les charges.', pt: 'O aluguel mensal já inclui água e condomínio.' },
        { target: 'Le propriétaire demande un dépôt de garantie avant remise.', pt: 'O proprietário pede uma caução antes da entrega.' },
        { target: 'Nous signons le bail officiel mardi prochain.', pt: 'Assinaremos o contrato oficial na próxima terça.' },
        { target: 'Les voisins de l’immeuble sont calmes et respectueux.', pt: 'Os vizinhos do prédio são calmos e respeitosos.' }
      ],
      exercise: 'Escreva quatro perguntas importantes antes de alugar um apartamento.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Reparos e imprevistos domésticos',
      focus: 'Termos úteis: "fuite d’eau" (vazamento), "plombier" (encanador), "ampoule grillée", "serrure" (fechadura) e "panne".',
      examples: [
        { target: 'Il y a une petite fuite d’eau sous l’évier.', pt: 'Há um pequeno vazamento embaixo da pia da cozinha.' },
        { target: 'L’ampoule du couloir a grillé hier soir.', pt: 'A lâmpada do corredor queimou ontem à noite.' },
        { target: 'Le chauffage central reste en panne depuis ce matin.', pt: 'O aquecimento central continua com defeito desde hoje de manhã.' },
        { target: 'Il faut contacter un plombier rapidement cette semaine.', pt: 'É preciso contatar um encanador rapidamente esta semana.' },
        { target: 'La serrure d’entrée coince quand il fait humide.', pt: 'A fechadura da entrada emperra quando está úmido.' }
      ],
      exercise: 'Redija um aviso curto ao proprietário reportando um defeito e pedindo reparo.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Emoções, reações e empatia',
      focus: 'Vá além de "je suis content": use "soulagé" (aliviado), "fier" (orgulhoso), "déçu" (decepcionado) e "inquiet" (preocupado).',
      examples: [
        { target: 'Je suis très soulagé d’avoir terminé ce dossier.', pt: 'Estou muito aliviado de ter concluído este processo.' },
        { target: 'Je me sens fier du chemin parcouru cette année.', pt: 'Sinto-me orgulhoso do caminho percorrido este ano.' },
        { target: 'J’étais un peu inquiet en attendant la réponse.', pt: 'Eu estava um pouco preocupado esperando a resposta.' },
        { target: 'Nous sommes déçus par le retard imprévu du fournisseur.', pt: 'Estamos decepcionados com o atraso inesperado do fornecedor.' },
        { target: 'Quelle bonne nouvelle, ça me fait vraiment plaisir !', pt: 'Que boa notícia, isso me deixa realmente feliz!' }
      ],
      exercise: 'Conte três momentos recentes ligando cada um a uma emoção precisa.'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Parabenizar, agradecer e desejar o melhor',
      focus: 'Use "félicitations", "bon courage" (força/bom trabalho), "bon rétablissement" (melhoras) e "tous mes vœux".',
      examples: [
        { target: 'Félicitations pour cette nouvelle étape professionnelle !', pt: 'Parabéns por esta nova etapa profissional!' },
        { target: 'Je vous souhaite un prompt rétablissement cette semaine.', pt: 'Desejo a você uma rápida recuperação esta semana.' },
        { target: 'Bon courage pour les préparatifs de votre présentation.', pt: 'Força nos preparativos da sua apresentação.' },
        { target: 'Merci chaleureusement pour votre soutien précieux.', pt: 'Obrigado calorosamente pelo seu apoio precioso.' },
        { target: 'Joyeux anniversaire et belle réussite dans vos projets !', pt: 'Feliz aniversário e muito sucesso nos seus projetos!' }
      ],
      exercise: 'Escreva três mensagens curtas: parabéns, desejo de melhora e agradecimento.'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pedir no café, bistrô ou padaria',
      focus: 'Na França, "une carafe d’eau" é água filtrada gratuita da casa; "pourboire" é gorjeta; "je voudrais" é mais polido que "je veux".',
      examples: [
        { target: 'Je voudrais un croissant frais et un café crème.', pt: 'Gostaria de um croissant fresco e um café com leite.' },
        { target: 'Pouvez-vous nous apporter la carte des vins, s’il vous plaît ?', pt: 'Pode nos trazer a carta de vinhos, por favor?' },
        { target: 'Comme plat principal je choisis le bœuf bourguignon.', pt: 'Como prato principal escolho o boeuf bourguignon.' },
        { target: 'C’était délicieux, nous laissons un petit pourboire.', pt: 'Estava delicioso, vamos deixar uma pequena gorjeta.' },
        { target: 'L’addition quand vous avez un moment, merci.', pt: 'A conta quando você tiver um momento, obrigado.' }
      ],
      exercise: 'Monte o roteiro completo de um pedido do café da manhã até a conta.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Alergias e restrições alimentares',
      focus: 'Termos diretos: "allergique à", "sans gluten", "sans lactose", "végétarien" e "fruits à coque" (castanhas).',
      examples: [
        { target: 'Je suis allergique aux fruits de mer, y en a-t-il ici ?', pt: 'Sou alérgico a frutos do mar, tem aqui?' },
        { target: 'Ce dessert contient-il du lactose ou des noix ?', pt: 'Esta sobremesa contém lactose ou nozes?' },
        { target: 'Avez-vous une option végétarienne à la carte ?', pt: 'Vocês têm uma opção vegetariana no cardápio?' },
        { target: 'Je préfère un assaisonnement très doux sans piment.', pt: 'Prefiro um tempero bem suave sem pimenta.' },
        { target: 'Merci d’avoir vérifié la liste des ingrédients.', pt: 'Obrigado por ter verificado a lista de ingredientes.' }
      ],
      exercise: 'Escreva duas frases educadas informando alergia ou restrição alimentar.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Supermercado, feira e quantidades',
      focus: 'Use "de" sem artigo após medidas: "un kilo de pommes", "une bouteille d’eau", "une douzaine d’œufs".',
      examples: [
        { target: 'Je prends cinq cents grammes de fraises bien mûres.', pt: 'Vou levar quinhentos gramas de morangos bem maduros.' },
        { target: 'Il me faut une douzaine d’œufs et du pain complet.', pt: 'Preciso de uma dúzia de ovos e pão integral.' },
        { target: 'Dans quel rayon se trouve l’huile d’olive ?', pt: 'Em qual corredor fica o azeite de oliva?' },
        { target: 'J’apporte toujours mon propre sac réutilisable.', pt: 'Sempre levo minha própria sacola reutilizável.' },
        { target: 'Vérifie la date limite avant d’aller en caisse.', pt: 'Confere a data de validade antes de ir ao caixa.' }
      ],
      exercise: 'Escreva uma lista de compras com oito itens usando "de" após quantidades.'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Roupas, calçados e provador',
      focus: 'Diferencie "taille" (roupa), "pointure" (calçado), "cabine d’essayage" (provador) e "serré/ample" (apertado/largo).',
      examples: [
        { target: 'Avez-vous cette chemise en taille moyenne couleur noire ?', pt: 'Você tem esta camisa no tamanho médio cor preta?' },
        { target: 'Puis-je essayer ces bottes en pointure quarante ?', pt: 'Posso experimentar estas botas no número quarenta?' },
        { target: 'Où se trouve la cabine d’essayage, s’il vous plaît ?', pt: 'Onde fica o provador, por favor?' },
        { target: 'Ce manteau est légèrement trop ample aux épaules.', pt: 'Este casaco está ligeiramente largo demais nos ombros.' },
        { target: 'La matière semble souple et facile à entretenir.', pt: 'O tecido parece maleável e fácil de cuidar.' }
      ],
      exercise: 'Simule pedir um número maior e perguntar o prazo de troca.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, liquidação e comparações',
      focus: 'Use "soldes" (liquidação), "remise" (desconto), "ça vaut le coup" (vale a pena) e "plus... que".',
      examples: [
        { target: 'Combien coûte ce modèle après la remise appliquée ?', pt: 'Quanto custa este modelo após o desconto aplicado?' },
        { target: 'La deuxième option reste plus durable que la première.', pt: 'A segunda opção continua mais durável que a primeira.' },
        { target: 'Les soldes d’été démarrent vers la fin du mois.', pt: 'As liquidações de verão começam perto do fim do mês.' },
        { target: 'Ça ne vaut pas le coup de payer la livraison express.', pt: 'Não vale a pena pagar pela entrega expressa.' },
        { target: 'Le rapport qualité-prix me paraît tout à fait juste.', pt: 'A relação custo-benefício me parece totalmente justa.' }
      ],
      exercise: 'Compare dois serviços usando "plus... que", "moins... que" e "ça vaut le coup".'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pagamento, recibo e nota fiscal',
      focus: 'Distinga "espèces" (dinheiro), "sans contact" (aproximação), "ticket de caisse" e "facture".',
      examples: [
        { target: 'Vous acceptez la carte bancaire ou uniquement les espèces ?', pt: 'Vocês aceitam cartão ou apenas dinheiro vivo?' },
        { target: 'Je peux régler en sans contact avec mon téléphone.', pt: 'Posso pagar por aproximação com meu celular.' },
        { target: 'Voici un billet de cinquante, gardez la monnaie.', pt: 'Aqui está uma nota de cinquenta, fique com o troco.' },
        { target: 'J’ai besoin d’une facture nominative pour ma comptabilité.', pt: 'Preciso de uma nota fiscal nominal para minha contabilidade.' },
        { target: 'Conservez le ticket de caisse en cas d’échange.', pt: 'Guarde o cupom fiscal em caso de troca.' }
      ],
      exercise: 'Pratique pagar e solicitar "facture" enviada por e-mail.'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Trocas, reembolso e garantia',
      focus: 'Mantenha firmeza e educação com "défectueux", "remboursement", "avoir" (crédito em loja) e "garantie".',
      examples: [
        { target: 'J’ai acheté ce chargeur hier mais il ne marche pas.', pt: 'Comprei este carregador ontem, mas ele não funciona.' },
        { target: 'Je souhaite un remboursement plutôt qu’un avoir en magasin.', pt: 'Desejo um reembolso em vez de crédito na loja.' },
        { target: 'L’article est arrivé abîmé dans son emballage.', pt: 'O item chegou danificado na embalagem.' },
        { target: 'J’ai apporté la preuve d’achat et la boîte complète.', pt: 'Trouxe o comprovante de compra e a caixa completa.' },
        { target: 'Cette réparation est-elle couverte par la garantie légale ?', pt: 'Este reparo é coberto pela garantia legal?' }
      ],
      exercise: 'Escreva um pedido objetivo de troca para um produto com defeito.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras online e rastreio',
      focus: 'Termos práticos: "panier" (carrinho), "livraison gratuite", "numéro de suivi" e "colis" (pacote).',
      examples: [
        { target: 'Mon panier affiche une erreur avec le code promo.', pt: 'Meu carrinho mostra um erro com o cupom.' },
        { target: 'La livraison gratuite s’applique dès soixante euros.', pt: 'O frete grátis vale a partir de sessenta euros.' },
        { target: 'Selon le numéro de suivi, le colis arrive demain.', pt: 'Segundo o código de rastreio, o pacote chega amanhã.' },
        { target: 'Si je suis absent, déposez-le chez le gardien.', pt: 'Se eu estiver ausente, deixe com o porteiro.' },
        { target: 'Je consulte toujours les avis vérifiés avant d’acheter.', pt: 'Sempre consulto as avaliações verificadas antes de comprar.' }
      ],
      exercise: 'Redija uma mensagem curta ao suporte consultando o prazo de entrega.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, câmbio e transferências',
      focus: 'Conheça "virement" (transferência), "taux de change", "frais" (taxas), "solde" e "distributeur".',
      examples: [
        { target: 'Je dois effectuer un virement international avant vendredi.', pt: 'Devo fazer uma transferência internacional antes de sexta.' },
        { target: 'Quel est le taux de change réel aujourd’hui ?', pt: 'Qual é a taxa de câmbio real hoje?' },
        { target: 'Le distributeur applique parfois des frais élevés.', pt: 'O caixa eletrônico aplica às vezes taxas altas.' },
        { target: 'J’ai vérifié mon solde et le paiement apparaît déjà.', pt: 'Verifiquei meu saldo e o pagamento já aparece.' },
        { target: 'J’utilise un compte multidevise pour limiter les coûts.', pt: 'Uso uma conta multimoeda para limitar os custos.' }
      ],
      exercise: 'Explique em três frases como você gerencia recebimentos internacionais.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Orçamento pessoal e economia',
      focus: 'Use "budget", "dépenses fixes", "revenus", "épargner" (poupar) e "épargne de précaution".',
      examples: [
        { target: 'Chaque mois je compare mes revenus et mes dépenses fixes.', pt: 'Todo mês comparo minhas receitas e despesas fixas.' },
        { target: 'J’épargne automatiquement vingt pour cent dès la paie reçue.', pt: 'Poupo automaticamente vinte por cento assim que recebo.' },
        { target: 'Une épargne de précaution apporte une vraie tranquillité.', pt: 'Uma reserva de emergência traz uma verdadeira tranquilidade.' },
        { target: 'J’évite le crédit inutile pour rester serein.', pt: 'Evito crédito desnecessário para ficar tranquilo.' },
        { target: 'Mon budget annuel prévoit aussi la formation continue.', pt: 'Meu orçamento anual prevê também a formação contínua.' }
      ],
      exercise: 'Escreva quatro frases resumindo suas metas simples de organização financeira.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedir e dar direções',
      focus: 'Expressões básicas: "allez tout droit", "tournez à gauche", "traversez la place" e "au coin de la rue".',
      examples: [
        { target: 'Allez tout droit puis tournez à la deuxième droite.', pt: 'Vá reto e depois vire na segunda à direita.' },
        { target: 'La librairie se trouve juste face à la mairie.', pt: 'A livraria fica bem em frente à prefeitura.' },
        { target: 'Traversez le pont et continuez le long du quai.', pt: 'Atravesse a ponte e siga ao longo do cais.' },
        { target: 'C’est facile à rejoindre à pied depuis ici ?', pt: 'É fácil chegar a pé a partir daqui?' },
        { target: 'Au coin de la rue vous verrez une façade bleue.', pt: 'Na esquina você verá uma fachada azul.' }
      ],
      exercise: 'Explique o trajeto da sua casa até a estação ou praça mais próxima.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Metrô, trem e correspondências',
      focus: 'Vocabulário prático: "station", "quai" (plataforma), "correspondance" (baldeação), "aller-retour" e "composter".',
      examples: [
        { target: 'À quelle station dois-je faire correspondance vers la ligne quatre ?', pt: 'Em qual estação devo fazer baldeação para a linha quatro?' },
        { target: 'J’ai pris un billet aller-retour sur l’application.', pt: 'Comprei um bilhete de ida e volta no aplicativo.' },
        { target: 'Le TGV pour Marseille part du quai numéro huit.', pt: 'O trem de alta velocidade para Marselha sai da plataforma oito.' },
        { target: 'Le dernier métro passe autour d’une heure le week-end.', pt: 'O último metrô passa por volta de uma hora no fim de semana.' },
        { target: 'Vous pouvez recharger votre carte à la borne.', pt: 'Você pode recarregar seu cartão no totem.' }
      ],
      exercise: 'Simule perguntar qual linha pegar e onde fazer baldeação.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Táxi, trânsito e rodovias',
      focus: 'Use "embouteillage" (congestionamento), "péage" (pedágio), "autoroute" e "déposez-moi ici".',
      examples: [
        { target: 'Vous pouvez me déposer devant l’entrée latérale, merci.', pt: 'Pode me deixar em frente à entrada lateral, obrigado.' },
        { target: 'Il y a un gros embouteillage près du périphérique.', pt: 'Há um grande congestionamento perto do anel viário.' },
        { target: 'Le chauffeur a suivi l’itinéraire indiqué sur l’écran.', pt: 'O motorista seguiu a rota indicada na tela.' },
        { target: 'L’autoroute va plus vite mais comporte un péage.', pt: 'A rodovia é mais rápida, mas tem pedágio.' },
        { target: 'Le trajet vers l’aéroport fonctionne-t-il au forfait ?', pt: 'O trajeto até o aeroporto funciona com tarifa fixa?' }
      ],
      exercise: 'Crie três frases rápidas para falar com um motorista em viagem.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Aeroporto, check-in e bagagem',
      focus: 'Memorize "carte d’embarquement", "bagage cabine", "enregistrer la valise" (despachar) e "porte d’embarquement".',
      examples: [
        { target: 'Je dois enregistrer une valise de vingt kilos.', pt: 'Preciso despachar uma mala de vinte quilos.' },
        { target: 'Mon bagage cabine respecte exactement le gabarit demandé.', pt: 'Minha bagagem de mão respeita exatamente a medida exigida.' },
        { target: 'À quelle heure commence l’embarquement vers Lisbonne ?', pt: 'A que horas começa o embarque para Lisboa?' },
        { target: 'Gardez votre passeport et votre carte d’embarquement prêts.', pt: 'Mantenha seu passaporte e seu cartão de embarque prontos.' },
        { target: 'L’écran annonce désormais la porte dix-neuf.', pt: 'O painel anuncia agora o portão dezenove.' }
      ],
      exercise: 'Peça educadamente no balcão um assento próximo ao corredor.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Imigração e controle de passaporte',
      focus: 'Responda de forma concisa: motivo, duração, endereço e passagem de retorno.',
      examples: [
        { target: 'Je viens pour le tourisme et un séminaire professionnel.', pt: 'Venho a turismo e para um seminário profissional.' },
        { target: 'Je reste en France pendant onze jours au total.', pt: 'Fico na França durante onze dias no total.' },
        { target: 'Voici ma réservation d’hôtel et mon billet retour.', pt: 'Aqui estão minha reserva de hotel e minha passagem de volta.' },
        { target: 'Je dispose d’une assurance voyage couvrant tout le séjour.', pt: 'Disponho de um seguro viagem cobrindo toda a estadia.' },
        { target: 'Je n’ai rien de particulier à déclarer à la douane.', pt: 'Não tenho nada de particular a declarar na alfândega.' }
      ],
      exercise: 'Treine responder às quatro perguntas clássicas de entrada na fronteira.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Hotel, check-in e serviços',
      focus: 'Use "réservation au nom de", "petit-déjeuner inclus", "consigne" (guarda-volumes) e "clé électronique".',
      examples: [
        { target: 'J’ai une réservation confirmée au nom de Clara Ribeiro.', pt: 'Tenho uma reserva confirmada em nome de Clara Ribeiro.' },
        { target: 'Le petit-déjeuner est-il inclus dans notre tarif ?', pt: 'O café da manhã está incluído na nossa diária?' },
        { target: 'Pourriez-vous garder nos bagages jusqu’à dix-sept heures ?', pt: 'Poderiam guardar nossas bagagens até as dezessete horas?' },
        { target: 'La climatisation de la chambre fait un bruit inhabituel.', pt: 'O ar-condicionado do quarto faz um barulho incomum.' },
        { target: 'À quelle heure faut-il libérer la chambre demain ?', pt: 'A que horas é preciso desocupar o quarto amanhã?' }
      ],
      exercise: 'Escreva três perguntas para fazer ao chegar na recepção de um hotel.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Aluguel de carro e condução',
      focus: 'Termos úteis: "permis de conduire", "boîte automatique", "plein d’essence" e "état des lieux" (vistoria).',
      examples: [
        { target: 'Je recherche une voiture compacte avec boîte automatique.', pt: 'Procuro um carro compacto com câmbio automático.' },
        { target: 'Nous préférons une assurance complète sans franchise.', pt: 'Preferimos um seguro completo sem franquia.' },
        { target: 'Il faut rendre le véhicule avec le plein d’essence.', pt: 'É preciso devolver o veículo com o tanque cheio.' },
        { target: 'J’ai pris des photos pendant l’état des lieux initial.', pt: 'Tirei fotos durante a vistoria inicial.' },
        { target: 'Où se situe la station-service la plus proche ?', pt: 'Onde fica o posto de combustível mais próximo?' }
      ],
      exercise: 'Liste três cuidados antes de retirar um carro alugado em francês.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Museus, arquitetura e passeios',
      focus: 'Combine "billets coupe-file", "horaires d’ouverture", "visite guidée" e "quartier historique".',
      examples: [
        { target: 'Mieux vaut réserver des billets coupe-file en ligne.', pt: 'Melhor reservar ingressos fura-fila online.' },
        { target: 'Le musée ferme chaque mardi pour entretien.', pt: 'O museu fecha toda terça-feira para manutenção.' },
        { target: 'Nous aimerions suivre une visite guidée du quartier ancien.', pt: 'Gostaríamos de fazer uma visita guiada do bairro histórico.' },
        { target: 'Ce belvédère offre une vue dégagée sur toute la ville.', pt: 'Este mirante oferece uma vista aberta da cidade inteira.' },
        { target: 'J’adore flâner dans les petits passages couverts.', pt: 'Adoro passear pelas pequenas passagens cobertas.' }
      ],
      exercise: 'Descreva um roteiro cultural de uma tarde em uma cidade francófona.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Bagagem perdida e voo atrasado',
      focus: 'Vocabulário exato: "tapis roulant" (esteira), "bagage égaré", "correspondance manquée" e "attestation de retard".',
      examples: [
        { target: 'Ma valise n’est pas apparue sur le tapis indiqué.', pt: 'Minha mala não apareceu na esteira indicada.' },
        { target: 'J’ai manqué ma correspondance suite au retard initial.', pt: 'Perdi minha conexão devido ao atraso inicial.' },
        { target: 'Pouvez-vous fournir une attestation écrite pour mon assurance ?', pt: 'Podem fornecer uma declaração escrita para meu seguro?' },
        { target: 'La compagnie prend-elle en charge l’hôtel ce soir ?', pt: 'A companhia aérea assume o hotel esta noite?' },
        { target: 'J’ai déjà déposé le dossier avec mon étiquette bagage.', pt: 'Já abri o processo com minha etiqueta de bagagem.' }
      ],
      exercise: 'Escreva um pedido firme no balcão da companhia aérea sobre atraso de voo.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Segurança e mobilidade na cidade',
      focus: 'Pergunte sobre áreas tranquilas à noite e deslocamento prático sem soar receoso demais.',
      examples: [
        { target: 'Est-il agréable de rentrer à pied ici tard le soir ?', pt: 'É tranquilo voltar a pé por aqui tarde da noite?' },
        { target: 'Garde toujours une copie numérique de tes papiers.', pt: 'Guarde sempre uma cópia digital dos seus documentos.' },
        { target: 'Aux heures de pointe prévois vingt minutes de marge.', pt: 'No horário de pico preveja vinte minutos de folga.' },
        { target: 'Privilégie les taxis officiels ou applications reconnues.', pt: 'Priorize táxis oficiais ou aplicativos reconhecidos.' },
        { target: 'La piste cyclable traverse désormais tout le centre.', pt: 'A ciclovia agora atravessa todo o centro.' }
      ],
      exercise: 'Escreva três orientações úteis para um brasileiro que visita Paris pela primeira vez.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e descrever dor',
      focus: 'Use sempre "avoir mal à / au / à la / aux": "j’ai mal à la tête", "j’ai mal au dos", "j’ai mal aux pieds".',
      examples: [
        { target: 'J’ai mal au dos depuis que je travaille assis longtemps.', pt: 'Estou com dor nas costas desde que trabalho sentado por muito tempo.' },
        { target: 'J’ai mal aux yeux après huit heures devant l’écran.', pt: 'Meus olhos doem depois de oito horas na frente da tela.' },
        { target: 'Je ressens une gêne légère à l’épaule droite.', pt: 'Sinto um leve incômodo no ombro direito.' },
        { target: 'Je me suis tordu la cheville en descendant du bus.', pt: 'Torci o tornozelo ao descer do ônibus.' },
        { target: 'Mon poignet reste sensible depuis la chute d’hier.', pt: 'Meu pulso segue sensível desde a queda de ontem.' }
      ],
      exercise: 'Crie cinco frases empregando "j’ai mal au", "à la" e "aux".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sintomas na consulta médica',
      focus: 'Relate duração e sinais claros: "fièvre", "toux sèche", "vertiges" (tontura), "frissons" e "maux de gorge".',
      examples: [
        { target: 'J’ai de la fièvre et une toux sèche depuis mardi.', pt: 'Estou com febre e tosse seca desde terça.' },
        { target: 'J’éprouve des vertiges quand je me relève brusquement.', pt: 'Sinto tonturas quando me levanto bruscamente.' },
        { target: 'Le mal de gorge m’empêche d’avaler confortablement.', pt: 'A dor de garganta me impede de engolir confortavelmente.' },
        { target: 'J’ai eu des frissons toute la nuit dernière.', pt: 'Tive calafrios a noite passada inteira.' },
        { target: 'Le médecin a demandé une prise de sang rapide.', pt: 'O médico pediu um exame de sangue rápido.' }
      ],
      exercise: 'Descreva um quadro gripal completo em quatro frases para o médico.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Farmácia, receita e modo de uso',
      focus: 'Receita médica em francês é "ordonnance" (não "recette", que é culinária); comprimido é "comprimé" e xarope é "sirop".',
      examples: [
        { target: 'Faut-il une ordonnance pour obtenir ce médicament ?', pt: 'Precisa de receita médica para obter este remédio?' },
        { target: 'Prenez un comprimé matin et soir pendant cinq jours.', pt: 'Tome um comprimido manhã e noite por cinco dias.' },
        { target: 'Avez-vous un sirop doux pour calmer la toux ?', pt: 'Vocês têm um xarope suave para acalmar a tosse?' },
        { target: 'Respectez la posologie indiquée sur la notice.', pt: 'Respeite a posologia indicada na bula.' },
        { target: 'Appliquez cette crème deux fois par jour localement.', pt: 'Aplique este creme duas vezes por dia localmente.' }
      ],
      exercise: 'Simule comprar um analgésico e confirmar a frequência correta de uso.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Urgência médica e seguro viagem',
      focus: 'Na França, "urgences" é pronto-socorro; 15 é o SAMU local e 112 funciona em toda a Europa.',
      examples: [
        { target: 'Je dois me rendre aux urgences sans attendre.', pt: 'Preciso ir ao pronto-socorro sem esperar.' },
        { target: 'Appelez une ambulance immédiatement, il ne répond plus.', pt: 'Chame uma ambulância imediatamente, ele não responde mais.' },
        { target: 'Voici mon attestation d’assurance maladie internationale.', pt: 'Aqui está minha apólice de seguro saúde internacional.' },
        { target: 'Merci de fournir un reçu détaillé pour le remboursement.', pt: 'Obrigado por fornecer um recibo detalhado para o reembolso.' },
        { target: 'L’hôpital le plus proche assure une garde permanente.', pt: 'O hospital mais próximo mantém plantão permanente.' }
      ],
      exercise: 'Escreva um roteiro curto para acionar assistência médica do seguro.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, pausas e equilíbrio mental',
      focus: 'Vocabulário atual: "repos", "épuisement" (esgotamento), "déconnecter" e "poser des limites".',
      examples: [
        { target: 'Un sommeil régulier transforme ma concentration quotidienne.', pt: 'Um sono regular transforma minha concentração diária.' },
        { target: 'Je ressens un épuisement mental après trop de réunions.', pt: 'Sinto esgotamento mental depois de reuniões demais.' },
        { target: 'Des pauses courtes réduisent nettement la fatigue visuelle.', pt: 'Pausas curtas reduzem nitidamente o cansaço visual.' },
        { target: 'J’éteins mon écran principal une heure avant de dormir.', pt: 'Desligo minha tela principal uma hora antes de dormir.' },
        { target: 'Poser des limites claires protège la qualité de travail.', pt: 'Estabelecer limites claros protege a qualidade do trabalho.' }
      ],
      exercise: 'Anote três hábitos práticos que preservam sua energia na semana.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Esporte, nutrição e constância',
      focus: 'Use "entraînement", "étirements" (alongamento), "hydratation", "régularité" e "cuisine maison".',
      examples: [
        { target: 'Je m’entraîne trois fois par semaine sans brûler les étapes.', pt: 'Treino três vezes por semana sem pular etapas.' },
        { target: 'Pense aux étirements après chaque séance intense.', pt: 'Pense no alongamento depois de cada sessão intensa.' },
        { target: 'Bien s’hydrater soutient la vigilance toute la journée.', pt: 'Hidratar-se bem sustenta a atenção o dia todo.' },
        { target: 'Je privilégie une cuisine maison simple avec légumes frais.', pt: 'Priorizo comida caseira simples com legumes frescos.' },
        { target: 'La régularité apporte plus que l’intensité ponctuelle.', pt: 'A regularidade traz mais que a intensidade pontual.' }
      ],
      exercise: 'Descreva em quatro frases sua rotina real ou desejada de atividade física.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Dentista e cuidados preventivos',
      focus: 'Termos úteis: "détartrage" (limpeza), "gencives", "plombage" (obturação), "carie" e "sensibilité".',
      examples: [
        { target: 'Je voudrais réserver un détartrage de contrôle.', pt: 'Gostaria de agendar uma limpeza de revisão.' },
        { target: 'Je sens une sensibilité sur une molaire au froid.', pt: 'Sinto uma sensibilidade em um molar com coisas geladas.' },
        { target: 'Mon ancien plombage semble toujours parfaitement en place.', pt: 'Minha obturação antiga parece seguir perfeitamente no lugar.' },
        { target: 'Le dentiste conseille le fil dentaire chaque soir.', pt: 'O dentista recomenda o fio dental toda noite.' },
        { target: 'Nous avons fixé la prochaine vérification dans six mois.', pt: 'Marcamos a próxima revisão para daqui a seis meses.' }
      ],
      exercise: 'Escreva um pedido breve de encaixe rápido em um consultório dentário.'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Perda de documentos ou cartão',
      focus: 'Use "faire opposition" (bloquear cartão), "déclaration de perte", "commissariat" e "consulat".',
      examples: [
        { target: 'J’ai perdu mon portefeuille, je dois faire opposition immédiatement.', pt: 'Perdi minha carteira, preciso bloquear os cartões imediatamente.' },
        { target: 'Je me rends au commissariat déposer une déclaration de perte.', pt: 'Vou à delegacia registrar uma declaração de perda.' },
        { target: 'Le consulat délivre un laissez-passer en cas d’urgence.', pt: 'O consulado emite uma autorização temporária em caso de urgência.' },
        { target: 'Heureusement je garde un scan sécurisé de mon passeport.', pt: 'Felizmente guardo uma cópia segura do meu passaporte.' },
        { target: 'Où se trouve le bureau des objets trouvés ici ?', pt: 'Onde fica o setor de achados e perdidos aqui?' }
      ],
      exercise: 'Monte três passos práticos ao perceber a perda do passaporte.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Queda de energia, internet e falhas técnicas',
      focus: 'Avise rápido usando "coupure de courant", "partage de connexion" (hotspot) e "redémarrer".',
      examples: [
        { target: 'Une coupure de courant touche tout mon quartier actuellement.', pt: 'Uma queda de energia atinge todo meu bairro atualmente.' },
        { target: 'Je bascule sur le partage de connexion de mon téléphone.', pt: 'Vou passar para a internet roteada do meu celular.' },
        { target: 'L’écran reste noir malgré le redémarrage forcé.', pt: 'A tela continua preta apesar da reinicialização forçada.' },
        { target: 'Dès que le réseau revient, je vous transmets les fichiers.', pt: 'Assim que a rede voltar, transmito os arquivos.' },
        { target: 'Mon casque sans fil n’est plus détecté par l’appel.', pt: 'Meu fone sem fio não está mais sendo detectado pela chamada.' }
      ],
      exercise: 'Escreva um aviso curto para sua equipe se a internet cair antes de uma reunião.'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Pedir ajuda com serenidade',
      focus: 'Em situações tensas, frases estruturadas transmitem calma e aceleram a colaboração.',
      examples: [
        { target: 'Excusez-moi, je rencontre un souci et cherche un conseil rapide.', pt: 'Desculpe, estou com um problema e busco orientação rápida.' },
        { target: 'Vers quelle personne dois-je me tourner pour régler cela ?', pt: 'A qual pessoa devo recorrer para resolver isso?' },
        { target: 'Restons calmes et traitons chaque détail dans l’ordre.', pt: 'Vamos manter a calma e tratar cada detalhe em ordem.' },
        { target: 'Pouvez-vous confirmer cette consigne par écrit, merci ?', pt: 'Pode confirmar esta orientação por escrito, obrigado?' },
        { target: 'Tout est rentré dans l’ordre grâce à votre aide rapide.', pt: 'Tudo voltou ao normal graças à sua ajuda rápida.' }
      ],
      exercise: 'Pratique pedir ajuda objetiva em um cenário inesperado.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Estratégias para aprender francês de verdade',
      focus: 'Use "réviser", "noter", "s’entraîner à voix haute", "faire des erreurs" e "gagner en aisance".',
      examples: [
        { target: 'Je révise vingt minutes par jour plutôt qu’une fois par semaine.', pt: 'Reviso vinte minutos por dia em vez de uma vez por semana.' },
        { target: 'Je note les tournures utiles directement dans leur contexte.', pt: 'Anoto as expressões úteis diretamente em seu contexto.' },
        { target: 'Faire des erreurs ne me bloque plus lorsque je discute.', pt: 'Errar não me trava mais quando estou conversando.' },
        { target: 'Écouter la radio francophone habitue l’oreille aux liaisons.', pt: 'Ouvir rádio francófona acostuma o ouvido às ligações sonoras.' },
        { target: 'Je gagne progressivement en aisance à chaque échange.', pt: 'Ganho progressivamente mais desenvoltura a cada conversa.' }
      ],
      exercise: 'Descreva três hábitos práticos que sustentam seu estudo semanal.'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Cursos online, prazos e certificados',
      focus: 'Termos úteis: "module", "devoir", "date limite", "évaluation" e "attestation de réussite".',
      examples: [
        { target: 'La formation mêle vidéos courtes et ateliers en direct.', pt: 'A formação mistura vídeos curtos e oficinas ao vivo.' },
        { target: 'La date limite pour déposer le devoir approche vendredi.', pt: 'O prazo final para enviar o trabalho chega na sexta.' },
        { target: 'J’ai validé le test final avec une excellente note.', pt: 'Fui aprovado no teste final com uma excelente nota.' },
        { target: 'Ce certificat complète utilement mon profil en ligne.', pt: 'Este certificado complementa utilmente meu perfil online.' },
        { target: 'Le tuteur répond toujours vite aux questions du forum.', pt: 'O tutor sempre responde rápido às perguntas do fórum.' }
      ],
      exercise: 'Conte sobre um curso recente citando tema, carga horária e resultado.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, pastas e arquivos',
      focus: 'Vocabulário digital: "dossier" (pasta), "fichier" (arquivo), "supprimer" (apagar), "écran" (tela) e "pièce jointe" (anexo).',
      examples: [
        { target: 'Range les versions propres dans le dossier partagé.', pt: 'Organize as versões limpas na pasta compartilhada.' },
        { target: 'Attention à ne pas supprimer le fichier original.', pt: 'Atenção para não apagar o arquivo original.' },
        { target: 'Mon ordinateur portable affiche bientôt batterie faible.', pt: 'Meu notebook está mostrando bateria fraca.' },
        { target: 'Actualise ton écran pour voir la mise à jour.', pt: 'Atualize sua tela para ver a atualização.' },
        { target: 'La pièce jointe dépasse la taille autorisée ici.', pt: 'O anexo ultrapassa o tamanho permitido aqui.' }
      ],
      exercise: 'Use dossier, fichier, supprimer, écran e pièce jointe em uma frase cada.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Videochamadas e microfones',
      focus: 'Frases essenciais: "tu es coupé / en muet", "partager mon écran", "ça fige" (está travando) e "reprendre".',
      examples: [
        { target: 'Je crois que ton micro est coupé, on ne t’entend pas.', pt: 'Acho que seu microfone está mudo, não estamos te ouvindo.' },
        { target: 'Je vais partager mon écran pour présenter la maquette.', pt: 'Vou compartilhar minha tela para apresentar o protótipo.' },
        { target: 'Ton image fige parfois, essaie de couper la caméra.', pt: 'Sua imagem trava às vezes, tente desligar a câmera.' },
        { target: 'Est-ce que ça vous dérange si j’enregistre la session ?', pt: 'Vocês se incomodam se eu gravar a sessão?' },
        { target: 'Reprenons tranquillement le deuxième point de la liste.', pt: 'Vamos retomar tranquilamente o segundo ponto da lista.' }
      ],
      exercise: 'Treine quatro falas de controle técnico para o início de uma chamada.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança digital e golpes online',
      focus: 'Use "arnaque" (golpe), "mot de passe", "double authentification", "lien suspect" e "sauvegarde" (backup).',
      examples: [
        { target: 'Ne clique jamais sur un lien suspect envoyé par SMS.', pt: 'Nunca clique em um link suspeito enviado por SMS.' },
        { target: 'J’ai activé la double authentification sur mes comptes clés.', pt: 'Ativei a autenticação em dois fatores nas minhas contas principais.' },
        { target: 'Ce mail alarmiste ressemble clairement à une arnaque.', pt: 'Este e-mail alarmista parece claramente um golpe.' },
        { target: 'Je lance une sauvegarde automatique sur le nuage chaque dimanche.', pt: 'Faço um backup automático na nuvem todo domingo.' },
        { target: 'Un gestionnaire aide à créer des mots de passe uniques.', pt: 'Um gerenciador ajuda a criar senhas únicas.' }
      ],
      exercise: 'Escreva três boas práticas de segurança digital em francês.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais, portfólio e presença online',
      focus: 'Vocabulário profissional: "publication", "portée" (alcance), "lien", "portfolio" e "communauté".',
      examples: [
        { target: 'Je publie une analyse concise chaque mardi sur LinkedIn.', pt: 'Publico uma análise concisa toda terça no LinkedIn.' },
        { target: 'J’ai actualisé le lien de mon portfolio dans ma biographie.', pt: 'Atualizei o link do meu portfólio na minha bio.' },
        { target: 'Ce billet pratique a connu une portée inattendue.', pt: 'Esta publicação prática teve um alcance inesperado.' },
        { target: 'Répondre aux commentaires nourrit une vraie communauté.', pt: 'Responder aos comentários nutre uma comunidade de verdade.' },
        { target: 'Un contenu concret convainc davantage qu’un slogan vide.', pt: 'Um conteúdo concreto convence mais que um slogan vazio.' }
      ],
      exercise: 'Escreva uma breve legenda para apresentar um novo projeto no LinkedIn.'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e automação',
      focus: 'Termos atuais: "outils d’IA", "automatiser", "consigne précise", "relecture humaine" e "flux de travail".',
      examples: [
        { target: 'J’utilise des outils d’IA pour synthétiser mes notes longues.', pt: 'Uso ferramentas de IA para sintetizar minhas anotações longas.' },
        { target: 'Nous avons automatisé les rappels envoyés aux inscrits.', pt: 'Automatizamos os lembretes enviados aos inscritos.' },
        { target: 'Une consigne précise améliore fortement la qualité obtenue.', pt: 'Uma instrução precisa melhora fortemente a qualidade obtida.' },
        { target: 'La relecture humaine reste indispensable avant toute diffusion.', pt: 'A revisão humana continua indispensável antes de qualquer divulgação.' },
        { target: 'Ces routines fluidifient nettement notre flux de travail.', pt: 'Essas rotinas deixam nosso fluxo de trabalho muito mais fluido.' }
      ],
      exercise: 'Explique como uma ferramenta digital economiza tempo no seu dia.'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Planilhas, métricas e gráficos',
      focus: 'Diga "tableur" (planilha), "ligne", "colonne", "graphique", "indicateur" e "évolution".',
      examples: [
        { target: 'J’ai regroupé les chiffres dans un tableur structuré.', pt: 'Reuni os números em uma planilha estruturada.' },
        { target: 'La deuxième colonne compare la performance au mois dernier.', pt: 'A segunda coluna compara o desempenho ao mês passado.' },
        { target: 'Ce graphique illustre clairement l’évolution des ventes.', pt: 'Este gráfico ilustra claramente a evolução das vendas.' },
        { target: 'Vérifie la formule de la dernière ligne avant partage.', pt: 'Verifique a fórmula da última linha antes de compartilhar.' },
        { target: 'Trois indicateurs suffisent pour piloter cette campagne.', pt: 'Três indicadores bastam para conduzir esta campanha.' }
      ],
      exercise: 'Descreva uma comparação mensal simples usando gráfico ou tabela.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e abertura de chamado',
      focus: 'Seja reproduzível: passos feitos, erro exibido, navegador usado e captura de tela.',
      examples: [
        { target: 'J’ai ouvert un ticket de support avec la capture jointe.', pt: 'Abri um chamado de suporte com a captura anexa.' },
        { target: 'Le bug survient uniquement avec les fichiers lourds.', pt: 'O bug acontece apenas com arquivos pesados.' },
        { target: 'Même sur un autre navigateur le bouton reste inactif.', pt: 'Mesmo em outro navegador o botão permanece inativo.' },
        { target: 'Avez-vous une estimation de délai pour le correctif ?', pt: 'Vocês têm uma estimativa de prazo para a correção?' },
        { target: 'Merci pour votre suivi jusqu’à résolution complète.', pt: 'Obrigado pelo acompanhamento até a resolução completa.' }
      ],
      exercise: 'Redija um relato técnico breve descrevendo um erro e como reproduzi-lo.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'E-mail formal versus mensagem instantânea',
      focus: 'No e-mail use "Objet", "Bonjour [Prénom]" e "Bien cordialement"; no chat vá direto ao ponto com respeito.',
      examples: [
        { target: 'Bonjour Madame Laurent, veuillez trouver ci-joint l’analyse.', pt: 'Bom dia Senhora Laurent, segue em anexo a análise.' },
        { target: 'Je reste à votre écoute pour tout ajustement nécessaire.', pt: 'Fico à disposição para qualquer ajuste necessário.' },
        { target: 'Je t’écris ici rapidement pour valider le créneau.', pt: 'Te escrevo aqui rapidinho para validar o horário.' },
        { target: 'Un objet précis facilite le suivi des échanges.', pt: 'Um assunto preciso facilita o acompanhamento das trocas.' },
        { target: 'Bien cordialement et excellente fin de semaine.', pt: 'Cordialmente e excelente final de semana.' }
      ],
      exercise: 'Adapte uma mesma mensagem para e-mail formal e chat corporativo.'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Descrever seu cargo e responsabilidades',
      focus: 'Use verbos concretos: "piloter" (conduzir), "coordonner", "optimiser", "concevoir" e "accompagner".',
      examples: [
        { target: 'Je pilote des campagnes numériques sur trois marchés.', pt: 'Conduzo campanhas digitais em três mercados.' },
        { target: 'Je veille à optimiser l’expérience d’accueil client.', pt: 'Cuido de otimizar a experiência de boas-vindas ao cliente.' },
        { target: 'Je travaille étroitement avec les équipes produit et finance.', pt: 'Trabalho de perto com as equipes de produto e finanças.' },
        { target: 'J’ai conçu la trame de suivi utilisée chaque semaine.', pt: 'Desenhei o modelo de acompanhamento usado toda semana.' },
        { target: 'J’accompagne les nouveaux membres durant leur intégration.', pt: 'Acompanho os novos membros durante sua integração.' }
      ],
      exercise: 'Descreva sua atuação profissional em quatro frases usando verbos fortes.'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrir e guiar uma reunião produtiva',
      focus: 'Estabeleça "ordre du jour" (pauta), objetivo claro e tempo disponível logo na abertura.',
      examples: [
        { target: 'Merci à tous, nous avons trois points à l’ordre du jour.', pt: 'Obrigado a todos, temos três pontos na pauta.' },
        { target: 'Le but de cette heure est de figer le périmètre.', pt: 'O objetivo desta hora é fechar o escopo.' },
        { target: 'Souhaitez-vous ajouter un sujet avant de commencer ?', pt: 'Vocês desejam acrescentar algum tema antes de começar?' },
        { target: 'Pour tenir le timing, avançons vers le bloc suivant.', pt: 'Para cumprir o tempo, avancemos para o próximo bloco.' },
        { target: 'Gardons ce point technique pour une discussion séparée.', pt: 'Deixemos este ponto técnico para uma discussão separada.' }
      ],
      exercise: 'Escreva a abertura de uma reunião semanal de trinta minutos.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Concordar, discordar e propor alternativas',
      focus: 'Nuance e diplomacia: use "je vous rejoins en partie", "néanmoins" e "et si on testait...".',
      examples: [
        { target: 'Je vous rejoins totalement sur l’urgence de ce chantier.', pt: 'Concordo totalmente com a urgência desta frente.' },
        { target: 'Je comprends l’idée, néanmoins le calendrier paraît serré.', pt: 'Entendo a ideia; no entanto o cronograma parece apertado.' },
        { target: 'Une autre piste serait de lancer d’abord une version simple.', pt: 'Outro caminho seria lançar primeiro uma versão simples.' },
        { target: 'Et si nous validions cette hypothèse avec cinq clients ?', pt: 'E se validássemos esta hipótese com cinco clientes?' },
        { target: 'Ce compromis protège à la fois qualité et délai.', pt: 'Esse meio-termo protege tanto a qualidade quanto o prazo.' }
      ],
      exercise: 'Escreva uma discordância educada seguida de uma alternativa viável.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Atualizar o status de um projeto',
      focus: 'Estruture em feito, em andamento e bloqueios ("point bloquant").',
      examples: [
        { target: 'La première phase est bouclée conformément au planning.', pt: 'A primeira fase está concluída conforme o planejamento.' },
        { target: 'Nous finalisons actuellement l’intégration des paiements.', pt: 'Estamos finalizando atualmente a integração de pagamentos.' },
        { target: 'Un point bloquant subsiste côté validation juridique.', pt: 'Um ponto bloqueador persiste no lado da validação jurídica.' },
        { target: 'Aucun glissement majeur n’est anticipé sur la livraison.', pt: 'Nenhum atraso relevante está previsto para a entrega.' },
        { target: 'Je déposerai le lien de test demain en matinée.', pt: 'Disponibilizarei o link de teste amanhã pela manhã.' }
      ],
      exercise: 'Redija um status semanal curto em três linhas.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Prazos, prioridades e delegação',
      focus: 'Troque pedidos vagos por datas fechadas, responsável explícito e "priorité haute".',
      examples: [
        { target: 'Ce livrable passe en priorité haute pour la clôture.', pt: 'Este entregável passa a prioridade alta para o fechamento.' },
        { target: 'Qui peut se charger de relire la version française ?', pt: 'Quem pode se encarregar de revisar a versão francesa?' },
        { target: 'Il nous faut les chiffres validés avant jeudi midi.', pt: 'Precisamos dos números validados antes de quinta ao meio-dia.' },
        { target: 'Le démarrage des tests dépend de l’accès serveur.', pt: 'O início dos testes depende do acesso ao servidor.' },
        { target: 'Découper la tâche évite les goulets d’étranglement.', pt: 'Dividir a tarefa evita gargalos.' }
      ],
      exercise: 'Monte três ações atribuindo dono, prazo exato e prioridade.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Feedback construtivo e escuta ativa',
      focus: 'Descreva o fato, seu efeito e o ajuste esperado, sem atacar a pessoa.',
      examples: [
        { target: 'Votre synthèse était limpide et très facile à suivre.', pt: 'Sua síntese foi cristalina e muito fácil de acompanhar.' },
        { target: 'La prochaine fois, placer la conclusion en tête aiderait.', pt: 'Da próxima vez, colocar a conclusão no topo ajudaria.' },
        { target: 'J’apprécie beaucoup votre réactivité dans les imprévus.', pt: 'Aprecio muito sua agilidade diante dos imprevistos.' },
        { target: 'Merci pour ce retour franc, j’ajuste déjà le format.', pt: 'Obrigado por este retorno franco, já estou ajustando o formato.' },
        { target: 'Quel point mériterait selon vous une amélioration prioritaire ?', pt: 'Qual ponto mereceria segundo você uma melhoria prioritária?' }
      ],
      exercise: 'Escreva um feedback unindo um ponto forte claro e uma sugestão objetiva.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentar slides e resultados',
      focus: 'Use guias verbais como "sur cette diapositive", "constat principal" e "en conclusion".',
      examples: [
        { target: 'Sur cette diapositive figure la courbe des six derniers mois.', pt: 'Neste slide figura a curva dos últimos seis meses.' },
        { target: 'Le constat principal concerne la baisse du délai moyen.', pt: 'A constatação principal diz respeito à queda do prazo médio.' },
        { target: 'Cela traduit une progression de quinze pour cent.', pt: 'Isso traduz uma progressão de quinze por cento.' },
        { target: 'D’un trimestre à l’autre la tendance reste solide.', pt: 'De um trimestre para o outro a tendência permanece sólida.' },
        { target: 'En conclusion, je recommande de maintenir cet effort ciblé.', pt: 'Em conclusão, recomendo manter este esforço direcionado.' }
      ],
      exercise: 'Narre em voz alta a leitura de um slide fictício com três frases.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerrar e enviar a ata (compte rendu)',
      focus: 'Feche sempre com ações resumidas, responsáveis e data do próximo encontro.',
      examples: [
        { target: 'Avant de clore, résumons rapidement les prochaines actions.', pt: 'Antes de encerrar, vamos resumir rapidamente as próximas ações.' },
        { target: 'Vous envoyez le brouillon et je consolide les chiffres.', pt: 'Você envia o rascunho e eu consolido os números.' },
        { target: 'Je partage le compte rendu écrit d’ici dix minutes.', pt: 'Compartilho a ata escrita dentro de dez minutos.' },
        { target: 'On se retrouve lundi pour approuver l’ensemble.', pt: 'Nos reencontramos na segunda para aprovar tudo.' },
        { target: 'Merci pour la qualité de nos échanges aujourd’hui.', pt: 'Obrigado pela qualidade das nossas trocas hoje.' }
      ],
      exercise: 'Redija uma ata curta com duas decisões, responsáveis e prazos.'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Negociar mudanças de escopo',
      focus: 'Use "hors périmètre initial", "impact sur le calendrier" e "devis complémentaire" (orçamento extra).',
      examples: [
        { target: 'Cette demande sort du périmètre validé au départ.', pt: 'Este pedido sai do escopo validado no início.' },
        { target: 'Nous pouvons l’intégrer en décalant la livraison d’une semaine.', pt: 'Podemos integrá-lo adiando a entrega em uma semana.' },
        { target: 'Je prépare un devis complémentaire pour cette brique précise.', pt: 'Preparo um orçamento complementar para este bloco específico.' },
        { target: 'Formalisons ce changement par écrit avant d’avancer.', pt: 'Formalizemos essa mudança por escrito antes de avançar.' },
        { target: 'Cela préserve la sérénité et la qualité promise.', pt: 'Isso preserva a tranquilidade e a qualidade prometida.' }
      ],
      exercise: 'Responda a uma solicitação fora do escopo propondo duas opções claras.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Assumir erro e apresentar correção',
      focus: 'Responsabilidade direta gera mais respeito do que justificativas longas.',
      examples: [
        { target: 'J’assume cette erreur dans le fichier envoyé hier.', pt: 'Assumo este erro no arquivo enviado ontem.' },
        { target: 'J’ai déjà corrigé la donnée et joint la bonne version.', pt: 'Já corrigi o dado e anexei a versão correta.' },
        { target: 'J’instaure désormais une double relecture avant chaque envoi.', pt: 'Instauro doravante uma dupla revisão antes de cada envio.' },
        { target: 'Il nous faudra vingt-quatre heures pour vérifier la stabilité.', pt: 'Precisaremos de vinte e quatro horas para checar a estabilidade.' },
        { target: 'Merci de m’avoir prévenu immédiatement.', pt: 'Obrigado por ter me avisado imediatamente.' }
      ],
      exercise: 'Escreva um pedido de desculpas profissional em três frases: erro, correção e prevenção.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Responder "parlez-moi de vous"',
      focus: 'Use a sequência presente (atuação), passado (resultado medido) e futuro (aderência à vaga).',
      examples: [
        { target: 'Aujourd’hui j’aide les marques numériques à clarifier leur offre.', pt: 'Hoje ajudo marcas digitais a tornar sua oferta mais clara.' },
        { target: 'Dans mon poste précédent nous avons doublé le taux de rétention.', pt: 'No meu cargo anterior dobramos a taxa de retenção.' },
        { target: 'Je cherche un défi mêlant réflexion et exécution concrète.', pt: 'Busco um desafio unindo reflexão e execução concreta.' },
        { target: 'J’évolue naturellement au sein d’équipes multiculturelles.', pt: 'Atuo naturalmente dentro de equipes multiculturais.' },
        { target: 'Rejoindre une structure en croissance m’enthousiasme beaucoup.', pt: 'Entrar em uma estrutura em crescimento me empolga muito.' }
      ],
      exercise: 'Grave uma apresentação de sessenta segundos respondendo a essa pergunta.'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Valorizar conquistas com números',
      focus: 'Troque adjetivos genéricos por verbo de ação, escopo e impacto quantificado.',
      examples: [
        { target: 'J’ai raccourci le temps de chargement du site de quarante pour cent.', pt: 'Reduzi o tempo de carregamento do site em quarenta por cento.' },
        { target: 'Nous avons supprimé huit heures de reporting manuel par semaine.', pt: 'Eliminamos oito horas de relatório manual por semana.' },
        { target: 'J’ai mené un lancement ayant attiré trois cents clients actifs.', pt: 'Conduzi um lançamento que atraiu trezentos clientes ativos.' },
        { target: 'La satisfaction support a bondi après la refonte du guide.', pt: 'A satisfação do suporte saltou após a revisão do guia.' },
        { target: 'J’ai formé quatre collègues avant le pic d’activité.', pt: 'Treinei quatro colegas antes do pico de atividade.' }
      ],
      exercise: 'Reescreva duas experiências do currículo incluindo resultados numéricos.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pontos fortes e eixos de melhoria',
      focus: 'Apresente um desafio real sempre acompanhado do hábito prático usado para evoluir.',
      examples: [
        { target: 'Ma principale force est de rendre accessibles les sujets complexes.', pt: 'Minha principal força é tornar acessíveis temas complexos.' },
        { target: 'Auparavant j’acceptais trop de tâches sans prioriser assez.', pt: 'Antes eu aceitava tarefas demais sem priorizar o suficiente.' },
        { target: 'Aujourd’hui je bloque chaque matin mes créneaux de focus.', pt: 'Hoje bloqueio toda manhã meus horários de foco.' },
        { target: 'J’apprends vite lorsque je peux tester sur du réel.', pt: 'Aprendo rápido quando posso testar na prática.' },
        { target: 'Je garde la tête froide face aux échéances tendues.', pt: 'Mantenho a cabeça fria diante de prazos apertados.' }
      ],
      exercise: 'Escreva uma resposta equilibrada sobre um ponto forte e um ponto em evolução.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Perguntas estratégicas ao recrutador',
      focus: 'Perguntar sobre critérios de sucesso nos primeiros 90 dias posiciona você como par estratégico.',
      examples: [
        { target: 'Comment définiriez-vous la réussite au bout de quatre-vingt-dix jours ?', pt: 'Como vocês definiriam o sucesso ao fim de noventa dias?' },
        { target: 'Quel obstacle freine actuellement le plus votre équipe ?', pt: 'Qual obstáculo freia atualmente mais sua equipe?' },
        { target: 'Comment organisez-vous les rituels en travail à distance ?', pt: 'Como vocês organizam os rituais no trabalho remoto?' },
        { target: 'Quels outils structurent votre suivi de projets au quotidien ?', pt: 'Quais ferramentas estruturam seu acompanhamento diário?' },
        { target: 'Quelles sont les étapes suivantes après cet entretien ?', pt: 'Quais são as etapas seguintes após esta entrevista?' }
      ],
      exercise: 'Escolha três perguntas e adapte para sua área de atuação.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Remuneração, tarifas e negociação',
      focus: 'Use "taux journalier" (valor diário), "forfait projet" (pacote fechado) e "fourchette salariale".',
      examples: [
        { target: 'Ma fourchette se situe à ce niveau pour un poste à distance.', pt: 'Minha faixa situa-se neste nível para uma vaga remota.' },
        { target: 'Je privilégie un forfait global plutôt qu’un suivi à l’heure.', pt: 'Priorizo um valor fechado em vez de controle por hora.' },
        { target: 'La proposition comprend deux séries de retouches incluses.', pt: 'A proposta inclui duas rodadas de ajustes incluídas.' },
        { target: 'Un tarif ajusté reste envisageable sur une durée trimestrielle.', pt: 'Um valor ajustado é viável em um contrato trimestral.' },
        { target: 'Réglez-vous en euros par virement ou plateforme internationale ?', pt: 'Vocês pagam em euro por transferência ou plataforma internacional?' }
      ],
      exercise: 'Treine dizer seu valor em voz alta de forma serena e objetiva.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Prospectar clientes francófonos',
      focus: 'Personalize a abertura com uma observação real e feche com um convite leve de baixa fricção.',
      examples: [
        { target: 'J’ai découvert votre récent lancement produit et j’ai beaucoup aimé.', pt: 'Descobri seu recente lançamento de produto e gostei muito.' },
        { target: 'J’ai repéré un levier simple pour fluidifier l’inscription mobile.', pt: 'Notei uma alavanca simples para deixar o cadastro mobile mais fluido.' },
        { target: 'J’accompagne des PME francophones sur ce type d’optimisation.', pt: 'Acompanho pequenas e médias empresas francófonas nesse tipo de otimização.' },
        { target: 'Je peux vous transmettre deux pistes concrètes sans engagement.', pt: 'Posso enviar duas ideias concretas sem compromisso.' },
        { target: 'Qui serait le meilleur interlocuteur pour regarder ce sujet ?', pt: 'Quem seria o melhor contato para olhar este assunto?' }
      ],
      exercise: 'Redija uma mensagem de prospecção de cinco linhas para um cliente real.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Reunião de descoberta e briefing',
      focus: 'Pergunte sobre meta, público, referências, restrições técnicas e aprovador final.',
      examples: [
        { target: 'Quel résultat concret souhaitez-vous obtenir en priorité ?', pt: 'Qual resultado concreto vocês desejam obter em prioridade?' },
        { target: 'À quel profil d’utilisateur s’adresse la solution ?', pt: 'Para qual perfil de usuário a solução se destina?' },
        { target: 'Disposez-vous déjà d’une charte graphique définie ?', pt: 'Vocês já dispõem de uma identidade visual definida?' },
        { target: 'Quelle fenêtre de mise en ligne visez-vous idéalement ?', pt: 'Qual janela de lançamento vocês miram idealmente?' },
        { target: 'Qui validera officiellement chaque étape livrée ?', pt: 'Quem validará oficialmente cada etapa entregue?' }
      ],
      exercise: 'Prepare cinco perguntas de briefing para um projeto típico da sua profissão.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contratos, sinal e lembrete de pagamento',
      focus: 'Use "acompte" (sinal), "solde" (saldo), "échéance" (vencimento) e "relance courtoise" (lembrete educado).',
      examples: [
        { target: 'Le projet démarre dès réception de l’acompte convenu.', pt: 'O projeto começa assim que recebermos o sinal combinado.' },
        { target: 'Le solde se règle sous cinq jours ouvrés après livraison.', pt: 'O saldo é quitado em até cinco dias úteis após a entrega.' },
        { target: 'Je vous adresse une relance courtoise pour la facture échue.', pt: 'Envio um lembrete cordial sobre a fatura vencida.' },
        { target: 'Merci de vérifier vos coordonnées fiscales avant émission.', pt: 'Obrigado por checar seus dados fiscais antes da emissão.' },
        { target: 'Les droits d’exploitation s’ouvrent une fois le paiement soldé.', pt: 'Os direitos de uso são liberados após a quitação total.' }
      ],
      exercise: 'Escreva um e-mail educado lembrando o pagamento de uma fatura vencida.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Trabalho assíncrono e fusos horários',
      focus: 'Confirme sempre a diferença entre Brasil e França, Bélgica, Suíça ou Canadá (Quebec).',
      examples: [
        { target: 'Nous avons quatre ou cinq heures de décalage selon la saison.', pt: 'Temos quatro ou cinco horas de diferença conforme a estação.' },
        { target: 'Une courte vidéo commentée remplace souvent une réunion inutile.', pt: 'Um curto vídeo comentado substitui frequentemente uma reunião desnecessária.' },
        { target: 'Vous trouverez mes retours classés dès votre arrivée demain.', pt: 'Você encontrará meus retornos organizados ao chegar amanhã.' },
        { target: 'Notre créneau commun idéal se situe entre quatorze et seize heures.', pt: 'Nosso horário comum ideal fica entre quatorze e dezesseis horas.' },
        { target: 'Cette discipline évite de bloquer l’avancement mutuel.', pt: 'Essa disciplina evita bloquear o avanço mútuo.' }
      ],
      exercise: 'Explique a um cliente em Paris qual é sua melhor janela para chamadas ao vivo.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pedir recomendações e fidelizar clientes',
      focus: 'O melhor momento para pedir um depoimento curto é logo após uma entrega comemorada.',
      examples: [
        { target: 'Je suis ravi du résultat obtenu ensemble sur cette mission.', pt: 'Estou muito feliz com o resultado obtido juntos neste projeto.' },
        { target: 'Auriez-vous deux minutes pour laisser un bref témoignage ?', pt: 'Você teria dois minutos para deixar um breve depoimento?' },
        { target: 'Si un confrère rencontre le même besoin, présentez-nous volontiers.', pt: 'Se um colega tiver a mesma necessidade, pode nos apresentar.' },
        { target: 'La recommandation directe demeure notre meilleur vecteur de confiance.', pt: 'A recomendação direta continua sendo nosso melhor vetor de confiança.' },
        { target: 'Je reste disponible si vous prévoyez une seconde phase.', pt: 'Fico disponível se vocês planejarem uma segunda fase.' }
      ],
      exercise: 'Escreva uma mensagem agradecendo o projeto e pedindo um depoimento curto.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressar opinião com conectores naturais',
      focus: 'Varie com "selon moi", "à vrai dire", "d’un autre côté", "en revanche" (por outro lado) e "au fond".',
      examples: [
        { target: 'Selon moi, la simplicité l’emporte toujours sur le superflu.', pt: 'Na minha opinião, a simplicidade sempre vence o supérfluo.' },
        { target: 'À vrai dire, j’attendais une réaction bien différente.', pt: 'Para falar a verdade, eu esperava uma reação bem diferente.' },
        { target: 'D’un autre côté, il faut mesurer le coût d’entretien.', pt: 'Por outro lado, é preciso medir o custo de manutenção.' },
        { target: 'L’idée séduit vite ; en revanche, la mise en œuvre exige rigueur.', pt: 'A ideia seduz rápido; em compensação, a execução exige rigor.' },
        { target: 'Au fond, chacun cherche avant tout des repères fiables.', pt: 'No fundo, cada um busca antes de tudo referências confiáveis.' }
      ],
      exercise: 'Escreva um parágrafo curto dando sua opinião com três conectores desta lição.'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Narrar no passado: passé composé vs imparfait',
      focus: 'Use "passé composé" para eventos fechados (j’ai choisi, je suis arrivé) e "imparfait" para cenário ou hábito (je travaillais, il pleuvait).',
      examples: [
        { target: 'Alors que je marchais vers la gare, mon téléphone a sonné.', pt: 'Enquanto eu caminhava até a estação, meu telefone tocou.' },
        { target: 'Avant, je travaillais dans un grand bureau bruyant.', pt: 'Antes eu trabalhava em um grande escritório barulhento.' },
        { target: 'L’an dernier j’ai décidé de me reconvertir partiellement.', pt: 'No ano passado decidi fazer uma transição parcial de carreira.' },
        { target: 'Quand je suis entré, l’équipe échangeait déjà depuis dix minutes.', pt: 'Quando entrei, a equipe já estava debatendo há dez minutos.' },
        { target: 'Ce soir-là il pleuvait fort mais personne n’a annulé.', pt: 'Naquela noite chovia forte, mas ninguém cancelou.' }
      ],
      exercise: 'Relate uma história real usando duas ações pontuais e duas descrições no passado.'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Dominar os pronomes y e en na fala',
      focus: '"Y" retoma lugar ou "à quelque chose" (j’y vais); "en" retoma quantidade ou "de quelque chose" (j’en veux deux).',
      examples: [
        { target: 'Je retourne à Montréal cet automne, j’y ai de bons contacts.', pt: 'Volto a Montreal neste outono, tenho bons contatos lá.' },
        { target: 'Combien de copies veux-tu ? J’en imprime cinq aussitôt.', pt: 'Quantas cópias você quer? Imprimo cinco agora.' },
        { target: 'Ne t’inquiète pas, je vais y réfléchir sérieusement.', pt: 'Não se preocupe, vou refletir seriamente sobre isso.' },
        { target: 'De cette proposition, nous en parlerons demain matin.', pt: 'Sobre esta proposta, falaremos dela amanhã de manhã.' },
        { target: 'Tu en as encore besoin ou je peux fermer le lien ?', pt: 'Você ainda precisa disso ou posso fechar o link?' }
      ],
      exercise: 'Escreva duas frases com "y" e duas com "en" ligadas ao seu cotidiano.'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Subjuntivo essencial em recomendações',
      focus: 'Após "il faut que", "je souhaite que" e "bien que" (embora), use o subjuntivo presente.',
      examples: [
        { target: 'Il faut que tu vérifies ce tableau avant impression.', pt: 'É preciso que você confira esta tabela antes de imprimir.' },
        { target: 'Je souhaite que ce déplacement se passe à merveille.', pt: 'Desejo que esta viagem ocorra perfeitamente.' },
        { target: 'Bien que le délai soit court, le rendu reste soigné.', pt: 'Embora o prazo seja curto, a entrega segue bem cuidada.' },
        { target: 'Je ne pense pas qu’ils aient reçu le second mail.', pt: 'Não acho que eles tenham recebido o segundo e-mail.' },
        { target: 'Il vaut mieux que nous confirmions tout par écrit.', pt: 'É melhor que confirmemos tudo por escrito.' }
      ],
      exercise: 'Complete: "Il faut que...", "Bien que..." e "Il vaut mieux que...".'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses elegantes com conditionnel',
      focus: 'Combine "si + imparfait" com "conditionnel présent": "si j’avais..., je ferais...".',
      examples: [
        { target: 'Si j’avais plus de marge, j’engagerais un spécialiste dédié.', pt: 'Se eu tivesse mais margem, contrataria um especialista dedicado.' },
        { target: 'À votre place, j’accepterais ce premier échange sans hésiter.', pt: 'No seu lugar, eu aceitaria essa primeira conversa sem hesitar.' },
        { target: 'Il serait utile de résumer les risques avant de décider.', pt: 'Seria útil resumir os riscos antes de decidir.' },
        { target: 'Si nous partions tôt, nous éviterions toute affluence.', pt: 'Se saíssemos cedo, evitaríamos qualquer movimento excessivo.' },
        { target: 'Je prioriserais d’abord les actions à impact immédiat.', pt: 'Eu priorizaria primeiro as ações de impacto imediato.' }
      ],
      exercise: 'Escreva três hipóteses reais começando com "Si j’avais..." ou "À votre place...".'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressões idiomáticas do dia a dia',
      focus: 'Use expressões vivas: "avoir le coup de main" (ter jeito), "aller droit au but" e "mettre les bouchées doubles".',
      examples: [
        { target: 'Allons droit au but pour préserver votre agenda chargé.', pt: 'Vamos direto ao ponto para preservar sua agenda cheia.' },
        { target: 'Avec la pratique tu vas vite prendre le coup de main.', pt: 'Com a prática você vai rapidamente pegar o jeito.' },
        { target: 'Nous mettons les bouchées doubles pour finir avant vendredi.', pt: 'Estamos acelerando o passo para terminar antes de sexta.' },
        { target: 'Ce choix tombe à point nommé pour notre équipe.', pt: 'Esta escolha veio bem a calhar para nossa equipe.' },
        { target: 'Petit à petit, l’oiseau fait son nid.', pt: 'De grão em grão a galinha enche o papo.' }
      ],
      exercise: 'Encaixe duas expressões idiomáticas em frases sobre sua rotina.'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Debater temas atuais com equilíbrio',
      focus: 'Equilibre argumentos usando "avantage", "limite", "cependant" (contudo) e "à long terme".',
      examples: [
        { target: 'Le travail hybride libère du temps ; cependant il demande autonomie.', pt: 'O trabalho híbrido libera tempo; contudo exige autonomia.' },
        { target: 'Un atout évident reste la réduction des trajets quotidiens.', pt: 'Um trunfo evidente continua sendo a redução dos deslocamentos diários.' },
        { target: 'À long terme, apprendre continuellement crée une avance durable.', pt: 'A longo prazo, aprender continuamente cria uma vantagem duradoura.' },
        { target: 'Chaque innovation apporte aussi son lot de nouveaux défis.', pt: 'Cada inovação traz também sua cota de novos desafios.' },
        { target: 'Tout l’enjeu consiste à préserver un équilibre réaliste.', pt: 'Todo o desafio consiste em preservar um equilíbrio realista.' }
      ],
      exercise: 'Grave um áudio de um minuto defendendo uma ideia com vantagem, limite e conclusão.'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'França, Bélgica, Suíça e Quebec',
      focus: 'A língua francesa varia levemente entre países (septante, nonante, courriel, fin de semaine), mas o núcleo é compartilhado.',
      examples: [
        { target: 'En Belgique et en Suisse on dit souvent septante et nonante.', pt: 'Na Bélgica e na Suíça diz-se frequentemente septante e nonante.' },
        { target: 'Au Québec on privilégie volontiers le mot courriel et fin de semaine.', pt: 'No Quebec prioriza-se com prazer as palavras courriel e fin de semaine.' },
        { target: 'Ces variantes enrichissent l’écoute sans empêcher la compréhension.', pt: 'Essas variantes enriquecem a escuta sem impedir a compreensão.' },
        { target: 'Un français neutre et articulé fonctionne dans toute la francophonie.', pt: 'Um francês neutro e articulado funciona em toda a francofonia.' },
        { target: 'Adapter quelques mots montre du respect pour son interlocuteur.', pt: 'Adaptar algumas palavras mostra respeito pelo interlocutor.' }
      ],
      exercise: 'Compare três termos que mudam entre França e Quebec ou Bélgica.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Falar de livros, cinema e cultura francófona',
      focus: 'Use "intrigue" (enredo), "réalisateur", "bande originale" e "je vous conseille vivement".',
      examples: [
        { target: 'J’ai découvert un film québécois à l’intrigue très touchante.', pt: 'Descobri um filme quebequense com um enredo muito tocante.' },
        { target: 'Ce réalisateur filme les scènes simples avec grande justesse.', pt: 'Este diretor filma cenas simples com grande precisão.' },
        { target: 'La bande originale porte toute l’émotion du récit.', pt: 'A trilha sonora carrega toda a emoção da narrativa.' },
        { target: 'Je vous conseille vivement ce roman contemporain accessible.', pt: 'Recomendo fortemente este romance contemporâneo acessível.' },
        { target: 'Lire en français élargit naturellement la palette d’expressions.', pt: 'Ler em francês amplia naturalmente a paleta de expressões.' }
      ],
      exercise: 'Recomende um filme ou livro em três frases sem revelar o final.'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Seu plano contínuo de fluência ativa',
      focus: 'Fluência verdadeira é presença diária, escuta curiosa e disposição real para dialogar em situações concretas.',
      examples: [
        { target: 'Je peux désormais suivre une réunion professionnelle en français.', pt: 'Agora já consigo acompanhar uma reunião profissional em francês.' },
        { target: 'Je garde le rythme grâce à des échanges réguliers chaque semaine.', pt: 'Mantenho o ritmo graças a trocas regulares toda semana.' },
        { target: 'Chaque hésitation m’indique précisément quoi retravailler demain.', pt: 'Cada hesitação me indica exatamente o que trabalhar novamente amanhã.' },
        { target: 'J’ai appris à parler avec assurance sans attendre la perfection.', pt: 'Aprendi a falar com segurança sem esperar a perfeição.' },
        { target: 'Le français ouvre maintenant des horizons concrets dans ma carrière.', pt: 'O francês abre agora horizontes concretos na minha carreira.' }
      ],
      exercise: 'Escreva seu compromisso de prática ativa de francês para os próximos noventa dias.'
    }
  ]
};
