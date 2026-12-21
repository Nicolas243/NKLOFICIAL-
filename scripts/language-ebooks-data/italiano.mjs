export default {
  slug: 'italiano',
  name: 'Italiano',
  nativeName: 'Italiano',
  title: 'Italiano para ganhar possibilidades',
  audio: 'italian',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia de pronúncia e sons essenciais para brasileiros',
    intro: 'O italiano é fonético e muito previsível: quase tudo se pronuncia exatamente como se escreve. Dominar as consoantes duplas e as vogais finais nítidas transforma sua fala rapidamente.',
    points: [
      {
        label: 'Consoantes duplas (le doppie) mudam o sentido',
        example: 'note / notte | pala / palla | sono / sonno | caro / carro',
        tip: 'Quando duas consoantes iguais aparecem juntas, segure o som por um instante antes de soltar a vogal seguinte. Em "sono" (sou) o n é curto; em "sonno" (sono) o n é alongado.'
      },
      {
        label: 'C e G antes de e/i versus ch e gh',
        example: 'ciao / cena / che / chiaro | giorno / gente / ghiaccio',
        tip: 'Antes de e ou i, c soa como "tch" e g soa como "dj". Para manter o som duro de k ou g de "gato", o italiano insere um h: "che" soa "kê", "chi" soa "ki".'
      },
      {
        label: 'GN, GL e SC antes de e/i',
        example: 'bagno / famiglia / figlio / scegliere / uscire',
        tip: 'GN tem som de "nh" (bagno = bãnho). GL antes de i soa como "lh" (figlio = fílho). SC antes de e/i soa como "x" (uscire = uxire).'
      },
      {
        label: 'Z com som de ts ou dz',
        example: 'grazie / stazione / prezzo / zero / azzurro',
        tip: 'Em italiano o z nunca soa como o z suave de "casa" no português: soa seco como "ts" (grazie = grátsie) ou vibrante como "dz" (zero = dzéro).'
      },
      {
        label: 'Todas as vogais finais são pronunciadas',
        example: 'tempo / caffè / lavoro / domani / cappuccino',
        tip: 'Não reduza o o final para u nem o e final para i. Em "tempo" pronuncie um o limpo e definido; em palavras com acento no final, como "caffè" ou "città", marque a sílaba tônica com firmeza.'
      },
      {
        label: 'Artigos e preposições articuladas',
        example: 'il / lo / la / i / gli / le | nel / sulla / della / agli',
        tip: 'O italiano combina preposição e artigo em uma única palavra: in + il = nel, su + la = sulla, a + gli = agli, di + la = della.'
      },
      {
        label: 'Falsos amigos que pegam brasileiros',
        example: 'burro (manteiga), camera (quarto), caldo (quente), salire (subir)',
        tip: 'Atenção: "macchina" é carro, "stanza" é cômodo, "negozio" é loja, "ufficio" é escritório, "mancia" é gorjeta e "subito" significa imediatamente.'
      },
      {
        label: 'Registro formal com Lei',
        example: 'Come sta? / Può ripetere, per favore?',
        tip: 'Para tratar desconhecidos, clientes ou pessoas mais velhas com respeito, usa-se "Lei" (sempre escrito com maiúscula) e o verbo na terceira pessoa do singular.'
      }
    ]
  },
  dialogues: [
    {
      title: 'Apresentação e networking profissional',
      context: 'Conversa durante o intervalo de um evento de design e inovação em Milão.',
      lines: [
        { speaker: 'Giulia', target: 'Ciao! Sono Giulia, seguo i progetti di prodotto per uno studio qui a Milano.', pt: 'Oi! Sou Giulia, acompanho projetos de produto para um estúdio aqui em Milão.' },
        { speaker: 'Matteo', target: 'Piacere, Giulia. Mi chiamo Matteo e lavoro come consulente digitale dal Brasile.', pt: 'Prazer, Giulia. Me chamo Matteo e trabalho como consultor digital do Brasil.' },
        { speaker: 'Giulia', target: 'Collabori già con aziende italiane o europee?', pt: 'Você já colabora com empresas italianas ou europeias?' },
        { speaker: 'Matteo', target: 'Sì, soprattutto con piccole imprese del settore moda e turismo che vogliono crescere online.', pt: 'Sim, principalmente com pequenas empresas do setor de moda e turismo que querem crescer online.' },
        { speaker: 'Giulia', target: 'Proprio in questo periodo stiamo cercando un supporto esterno per il nuovo sito.', pt: 'Justamente neste período estamos buscando um apoio externo para o novo site.' },
        { speaker: 'Matteo', target: 'Che bella coincidenza. Possiamo scambiarci i contatti così ti mando il mio portfolio.', pt: 'Que boa coincidência. Podemos trocar contatos para eu te mandar meu portfólio.' },
        { speaker: 'Giulia', target: 'Volentieri! Scrivimi domani mattina e fissiamo una breve chiamata.', pt: 'Com prazer! Me escreva amanhã de manhã e marcamos uma chamada rápida.' }
      ]
    },
    {
      title: 'Café, restaurante e compras',
      context: 'Almoço em uma trattoria tradicional perto da estação em Bolonha.',
      lines: [
        { speaker: 'Cliente', target: 'Buongiorno, avete un tavolo libero per due persone?', pt: 'Bom dia, vocês têm uma mesa livre para duas pessoas?' },
        { speaker: 'Cameriere', target: 'Certamente, accomodatevi pure vicino alla finestra.', pt: 'Certamente, fiquem à vontade perto da janela.' },
        { speaker: 'Cliente', target: 'Grazie mille. Qual è il piatto del giorno che ci consiglia?', pt: 'Muito obrigado. Qual é o prato do dia que você nos recomenda?' },
        { speaker: 'Cameriere', target: 'Oggi abbiamo tagliatelle fresche al ragù oppure risotto ai funghi porcini.', pt: 'Hoje temos tagliatelle fresco ao ragù ou risoto de cogumelos porcini.' },
        { speaker: 'Cliente', target: 'Prendiamo un risotto ai funghi e una bottiglia di acqua naturale, per favore.', pt: 'Vamos querer um risoto de cogumelos e uma garrafa de água sem gás, por favor.' },
        { speaker: 'Cameriere', target: 'Ottima scelta. Volete anche un contorno di verdure grigliate?', pt: 'Ótima escolha. Querem também um acompanhamento de legumes grelhados?' },
        { speaker: 'Cliente', target: 'Sì, grazie. Alla fine poi ci porti il conto e due caffè espresso.', pt: 'Sim, obrigado. No final traga também a conta e dois cafés expressos.' }
      ]
    },
    {
      title: 'Entrevista de trabalho remoto para cliente internacional',
      context: 'Reunião por vídeo com o diretor operacional de uma empresa em Turim.',
      lines: [
        { speaker: 'Responsabile', target: 'Buon pomeriggio, Sofia. Grazie per la puntualità. Mi parli della sua esperienza recente.', pt: 'Boa tarde, Sofia. Obrigado pela pontualidade. Fale-me sobre sua experiência recente.' },
        { speaker: 'Sofia', target: 'Negli ultimi tre anni ho lavorato da remoto coordinando team tra Italia e Sudamerica.', pt: 'Nos últimos três anos trabalhei remotamente coordenando equipes entre Itália e América do Sul.' },
        { speaker: 'Responsabile', target: 'Come gestisce le priorità quando ci sono scadenze ravvicinate?', pt: 'Como você gerencia as prioridades quando há prazos apertados?' },
        { speaker: 'Sofia', target: 'Divido ogni attività per impatto e condivido aggiornamenti brevi ogni mattina sul canale del team.', pt: 'Divido cada atividade por impacto e compartilho atualizações curtas toda manhã no canal da equipe.' },
        { speaker: 'Responsabile', target: 'Qual è la sua disponibilità oraria settimanale?', pt: 'Qual é a sua disponibilidade de horas semanais?' },
        { speaker: 'Sofia', target: 'Posso garantire venticinque ore alla settimana con piena sovrapposizione al mattino italiano.', pt: 'Posso garantir vinte e cinco horas por semana com total coincidência na manhã italiana.' },
        { speaker: 'Responsabile', target: 'Molto bene. Entro venerdì le invierò la proposta tecnica da valutare.', pt: 'Muito bem. Até sexta-feira enviarei a proposta técnica para você avaliar.' }
      ]
    },
    {
      title: 'Resolvendo um imprevisto ou pedindo esclarecimento',
      context: 'Ligação rápida após uma alteração de horário na entrega de um documento.',
      lines: [
        { speaker: 'Lorenzo', target: 'Scusa se ti chiamo senza preavviso, Chiara, ho notato un problema nel file finale.', pt: 'Desculpe ligar sem avisar, Chiara, notei um problema no arquivo final.' },
        { speaker: 'Chiara', target: 'Dimmi pure, cosa non torna esattamente?', pt: 'Pode dizer, o que não está batendo exatamente?' },
        { speaker: 'Lorenzo', target: 'La tabella di pagina quattro mostra ancora i numeri provvisori di marzo.', pt: 'A tabela da página quatro ainda mostra os números provisórios de março.' },
        { speaker: 'Chiara', target: 'Hai fatto benissimo ad avvisarmi subito. Controllo la cartella condivisa in questo momento.', pt: 'Você fez muito bem em me avisar logo. Vou verificar a pasta compartilhada agora mesmo.' },
        { speaker: 'Lorenzo', target: 'Se vuoi ti mando lo screenshot così vedi subito il punto preciso.', pt: 'Se quiser te mando o print para você ver logo o ponto exato.' },
        { speaker: 'Chiara', target: 'Trovato! Ho esportato la bozza invece della versione approvata ieri sera.', pt: 'Encontrei! Exportei o rascunho em vez da versão aprovada ontem à noite.' },
        { speaker: 'Lorenzo', target: 'Perfetto, ricaricalo entro le cinque e confermiamo la consegna senza ritardi.', pt: 'Perfeito, suba novamente até as cinco e confirmamos a entrega sem atrasos.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional com envio de proposta',
      target: 'Oggetto: Proposta operativa per [Nome del progetto]\n\nGentile [Nome],\n\nLa ringrazio ancora per il confronto di oggi. Come concordato, le invio in allegato la proposta con le attività previste, le tempistiche di consegna e il preventivo completo per [obiettivo principale].\n\nIl progetto è diviso in due fasi: analisi iniziale nella prima settimana e sviluppo completo nelle tre settimane successive. Sono inclusi una revisione finale e il riepilogo operativo per il suo team.\n\nSe la soluzione risponde alle sue esigenze, può rispondere direttamente a questa email per confermare la data di avvio.\n\nCordiali saluti,\n[Il suo nome]',
      pt: 'Assunto: Proposta operacional para [Nome do projeto]\n\nPrezado(a) [Nome],\n\nAgradeço novamente pela conversa de hoje. Conforme combinado, envio em anexo a proposta com as atividades previstas, os prazos de entrega e o orçamento completo para [objetivo principal].\n\nO projeto está dividido em duas fases: análise inicial na primeira semana e desenvolvimento completo nas três semanas seguintes. Estão incluídos uma revisão final e o resumo operacional para sua equipe.\n\nSe a solução atender às suas necessidades, pode responder diretamente a este e-mail para confirmar a data de início.\n\nAtenciosamente,\n[Seu nome]'
    },
    {
      title: 'Mensagem curta para cliente ou recrutador',
      target: 'Ciao [Nome], piacere di conoscerti. Ho visto che il tuo team sta cercando supporto per [area o necessità]. Lavoro da [X] anni aiutando aziende europee e brasiliane a [risultato concreto]. Ti lascio qui il mio portfolio: [link]. Se ha senso per voi, sono disponibile per una breve chiamata questa settimana.',
      pt: 'Oi [Nome], prazer em te conhecer. Vi que sua equipe está buscando apoio para [área ou necessidade]. Trabalho há [X] anos ajudando empresas europeias e brasileiras a [resultado concreto]. Deixo aqui meu portfólio: [link]. Se fizer sentido para vocês, estou disponível para uma breve chamada esta semana.'
    },
    {
      title: 'Apresentação pessoal para perfil ou entrevista',
      target: 'Sono [Tuo nome], specialista in [tua area] con esperienza in contesti internazionali e lavoro da remoto. Unisco chiarezza nella comunicazione, puntualità nelle consegne e attenzione pratica ai risultati. Parlo portoghese madrelingua, italiano fluente e inglese professionale, facilitando il dialogo tra mercati diversi. Sono aperto a progetti mirati e collaborazioni durature.',
      pt: 'Sou [Seu nome], especialista em [sua área] com experiência em contextos internacionais e trabalho remoto. Uno clareza na comunicação, pontualidade nas entregas e atenção prática aos resultados. Falo português nativo, italiano fluente e inglês profissional, facilitando o diálogo entre mercados distintos. Estou aberto a projetos direcionados e parcerias duradouras.'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Cumprimentos formais e informais',
      focus: 'Em italiano, "ciao" serve para chegar e sair com pessoas próximas; com desconhecidos prefira "buongiorno", "buonasera" e "arrivederci".',
      examples: [
        { target: 'Ciao, come stai stamattina?', pt: 'Oi, como você está esta manhã?' },
        { target: 'Buongiorno, signor Conti, entri pure.', pt: 'Bom dia, senhor Conti, pode entrar.' },
        { target: 'Buonasera, c’è qualcuno alla reception?', pt: 'Boa noite, tem alguém na recepção?' },
        { target: 'Arrivederci e grazie per il tempo dedicato.', pt: 'Até logo e obrigado pelo tempo dedicado.' },
        { target: 'Buonanotte, ci sentiamo domani presto.', pt: 'Boa noite, nos falamos amanhã cedo.' }
      ],
      exercise: 'Fale em voz alta três saudações informais e três formais conforme o horário do dia.'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Apresentar nome, sobrenome e cidade',
      focus: 'Use "mi chiamo" (ch soa k: mi quiámo), "sono" e "vengo da" para indicar cidade ou país de origem.',
      examples: [
        { target: 'Mi chiamo Beatrice e il mio cognome è Moretti.', pt: 'Me chamo Beatrice e meu sobrenome é Moretti.' },
        { target: 'Sono brasiliano e vengo da Belo Horizonte.', pt: 'Sou brasileiro e venho de Belo Horizonte.' },
        { target: 'Abito a Porto Alegre vicino al parco.', pt: 'Moro em Porto Alegre perto do parque.' },
        { target: 'Molto piacere di conoscerla di persona.', pt: 'Muito prazer em conhecê-lo pessoalmente.' },
        { target: 'Di dove sei originario esattamente?', pt: 'De onde você é natural exatamente?' }
      ],
      exercise: 'Escreva quatro frases curtas apresentando seu nome, sobrenome, origem e onde mora.'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo essere: identidade e profissão',
      focus: 'Atenção à pronúncia distinta de "sono" (eu sou / eles são). Não use artigo antes de profissão simples: diga "sono architetto".',
      examples: [
        { target: 'Sono sviluppatore web per una società di Roma.', pt: 'Sou desenvolvedor web para uma empresa de Roma.' },
        { target: 'Noi siamo colleghi nello stesso reparto.', pt: 'Nós somos colegas no mesmo setor.' },
        { target: 'Mia sorella è farmacista in centro.', pt: 'Minha irmã é farmacêutica no centro.' },
        { target: 'Voi siete sempre molto gentili con noi.', pt: 'Vocês são sempre muito gentis conosco.' },
        { target: 'Questo progetto è davvero stimolante.', pt: 'Este projeto é realmente estimulante.' }
      ],
      exercise: 'Descreva a sua profissão e a de dois familiares usando "sono", "è" e "siamo".'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo stare e localização com c’è/ci sono',
      focus: 'Para dizer que algo existe em algum lugar, use "c’è" (singular) e "ci sono" (plural). "Stare" indica estado pessoal ("come stai?").',
      examples: [
        { target: 'Sto bene, solo un po’ stanco oggi.', pt: 'Estou bem, só um pouco cansado hoje.' },
        { target: 'C’è una farmacia aperta vicino alla piazza.', pt: 'Há uma farmácia aberta perto da praça.' },
        { target: 'Ci sono tre sale riunioni al secondo piano.', pt: 'Há três salas de reunião no segundo andar.' },
        { target: 'Il documento non c’è ancora nella cartella.', pt: 'O documento ainda não está na pasta.' },
        { target: 'Come va il lavoro in questo periodo?', pt: 'Como vai o trabalho neste período?' }
      ],
      exercise: 'Liste cinco coisas que existem na sua sala usando "c’è" e "ci sono".'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Verbo avere, idades e posse',
      focus: 'O h inicial de "ho, hai, ha, hanno" é completamente mudo. Use "avere" para idade, fome, sede, calor, frio e pressa.',
      examples: [
        { target: 'Ho trentadue anni e vivo qui da poco.', pt: 'Tenho trinta e dois anos e moro aqui há pouco tempo.' },
        { target: 'Abbiamo fretta perché il treno parte presto.', pt: 'Estamos com pressa porque o trem sai cedo.' },
        { target: 'Hai una penna da prestarmi un minuto?', pt: 'Você tem uma caneta para me emprestar um minuto?' },
        { target: 'Non ho fame adesso, preferisco un tè.', pt: 'Não estou com fome agora, prefiro um chá.' },
        { target: 'Loro hanno molta esperienza nel settore.', pt: 'Eles têm muita experiência no setor.' }
      ],
      exercise: 'Crie frases dizendo sua idade e se você está com fome, sede, frio ou pressa.'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Números, telefones e soletração',
      focus: 'Ao dizer números de telefone, os italianos agrupam em dezenas ou pares. "Chiocciola" é o símbolo @ em e-mails.',
      examples: [
        { target: 'Il mio numero inizia con tre quattro cinque.', pt: 'Meu número começa com três quatro cinco.' },
        { target: 'Aspetta, ti detto la mia email con chiocciola.', pt: 'Espere, vou ditar meu e-mail com arroba.' },
        { target: 'Può fare lo spelling del suo cognome?', pt: 'Pode soletrar o seu sobrenome?' },
        { target: 'La stanza si trova al numero ventiquattro.', pt: 'O quarto fica no número vinte e quatro.' },
        { target: 'Costa esattamente centoventi euro in totale.', pt: 'Custa exatamente cento e vinte euros no total.' }
      ],
      exercise: 'Dite em voz alta seu telefone e seu e-mail completo usando "chiocciola" e "punto".'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Cortesia: per favore, grazie e prego',
      focus: 'Em italiano, "prego" serve como "de nada", "pois não", "pode entrar" e "fique à vontade", dependendo do tom e do gesto.',
      examples: [
        { target: 'Un caffè macchiato, per favore.', pt: 'Um café macchiato, por favor.' },
        { target: 'Grazie mille per la risposta rapida.', pt: 'Muito obrigado pela resposta rápida.' },
        { target: 'Prego, si accomodi pure sulla sedia libera.', pt: 'Por favor, fique à vontade na cadeira livre.' },
        { target: 'Scusi, posso passare da questa parte?', pt: 'Com licença, posso passar por este lado?' },
        { target: 'Figurati, non c’è alcun problema.', pt: 'Imagina, não há problema algum.' }
      ],
      exercise: 'Pratique quatro trocas rápidas entre pedido, agradecimento e "prego" ou "figurati".'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Pedir para repetir e ganhar tempo',
      focus: 'Em vez de travar em ligações rápidas, peça redução de ritmo com calma usando "più piano" e "può ripetere".',
      examples: [
        { target: 'Può parlare un po’ più piano, per favore?', pt: 'Pode falar um pouco mais devagar, por favor?' },
        { target: 'Scusa, non ho sentito bene la seconda parola.', pt: 'Desculpe, não ouvi bem a segunda palavra.' },
        { target: 'Come si dice questa frase in italiano naturale?', pt: 'Como se diz esta frase em italiano natural?' },
        { target: 'Potrebbe farmi un esempio pratico?', pt: 'Poderia me dar um exemplo prático?' },
        { target: 'Perfetto, adesso è tutto molto chiaro.', pt: 'Perfeito, agora está tudo muito claro.' }
      ],
      exercise: 'Memorize e repita em voz alta as três frases de pedido de esclarecimento que você mais usaria.'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Diferença entre tu e Lei',
      focus: '"Dare del tu" é tratar informalmente; "dare del Lei" é tratar com formalidade, mesmo ao falar com um homem.',
      examples: [
        { target: 'Possiamo darci del tu durante la call?', pt: 'Podemos nos tratar por "tu" durante a chamada?' },
        { target: 'Lei conosce già questo fornitore?', pt: 'O senhor já conhece este fornecedor?' },
        { target: 'Tu hai già inviato il modulo compilato?', pt: 'Você já enviou o formulário preenchido?' },
        { target: 'Se Lei preferisce, rimandiamo a giovedì.', pt: 'Se o senhor preferir, adiamos para quinta-feira.' },
        { target: 'Vi ringrazio tutti per la collaborazione.', pt: 'Agradeço a todos vocês pela colaboração.' }
      ],
      exercise: 'Converta duas frases de "tu" para "Lei" ajustando o verbo e o pronome.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Sobrevivência e Primeiros Contatos',
      title: 'Artigos definidos il, lo, la, gli, le',
      focus: 'Use "lo" (plural "gli") antes de palavras masculinas iniciadas por s+consoante, z, gn, ps ou vogal (com apóstrofo: l’).',
      examples: [
        { target: 'Lo studente studia vicino alla biblioteca.', pt: 'O estudante estuda perto da biblioteca.' },
        { target: 'Gli amici arrivano stasera da Firenze.', pt: 'Os amigos chegam hoje à noite de Florença.' },
        { target: 'L’albergo si trova proprio di fronte al mare.', pt: 'O hotel fica bem de frente para o mar.' },
        { target: 'Le valigie sono pronte vicino alla porta.', pt: 'As malas estão prontas perto da porta.' },
        { target: 'Il libro che cerchi è sul tavolo grande.', pt: 'O livro que você procura está sobre a mesa grande.' }
      ],
      exercise: 'Escreva cinco substantivos diferentes antecedidos pelo artigo certo no singular e no plural.'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Horas, minutos e partes do dia',
      focus: 'Diga "è l’una" no singular e "sono le..." para as demais horas. Use "e mezza", "e un quarto" e "meno dieci".',
      examples: [
        { target: 'Sono le otto e un quarto del mattino.', pt: 'São oito e quinze da manhã.' },
        { target: 'La riunione inizia alle due e mezza precise.', pt: 'A reunião começa às duas e meia em ponto.' },
        { target: 'Mancano cinque minuti a mezzogiorno.', pt: 'Faltam cinco minutos para o meio-dia.' },
        { target: 'Il negozio chiude alle sette meno dieci.', pt: 'A loja fecha às seis e cinquenta.' },
        { target: 'A che ora parti per l’aeroporto venerdì?', pt: 'A que horas você sai para o aeroporto na sexta?' }
      ],
      exercise: 'Diga em voz alta cinco horários importantes do seu dia em italiano.'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana e rotina fixa',
      focus: 'Use o artigo antes do dia da semana para indicar hábito: "il lunedì" (às segundas); sem artigo para um dia específico ("lunedì").',
      examples: [
        { target: 'Lunedì ho un incontro importante con il cliente.', pt: 'Na segunda-feira tenho um encontro importante com o cliente.' },
        { target: 'Il mercoledì vado in palestra dopo l’ufficio.', pt: 'Às quartas vou à academia depois do escritório.' },
        { target: 'Giovedì pomeriggio libero l’agenda per studiare.', pt: 'Quinta à tarde libero a agenda para estudar.' },
        { target: 'Domenica restiamo a casa a cucinare insieme.', pt: 'No domingo ficamos em casa cozinhando juntos.' },
        { target: 'Sabato mattina faccio sempre il mercato rionale.', pt: 'Sábado de manhã sempre vou à feira do bairro.' }
      ],
      exercise: 'Monte um resumo da sua semana combinando dias com e sem artigo.'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses, datas e estações',
      focus: 'Para datas usa-se o número cardinal antecedido por artigo ("il 15 ottobre"), exceto "il primo" para o dia primeiro.',
      examples: [
        { target: 'Il corso ricomincia il primo settembre.', pt: 'O curso recomeça no dia primeiro de setembro.' },
        { target: 'Ad agosto molte aziende chiudono per ferie.', pt: 'Em agosto muitas empresas fecham para férias.' },
        { target: 'L’autunno porta temperature più miti al nord.', pt: 'O outono traz temperaturas mais amenas no norte.' },
        { target: 'Il contratto scade il ventotto febbraio prossimo.', pt: 'O contrato vence no dia vinte e oito de fevereiro próximo.' },
        { target: 'In primavera le giornate diventano più lunghe.', pt: 'Na primavera os dias ficam mais longos.' }
      ],
      exercise: 'Escreva quatro datas marcantes do seu calendário por extenso em italiano.'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Verbos reflexivos da manhã e da noite',
      focus: 'Coloque o pronome reflexivo (mi, ti, si, ci, vi, si) antes do verbo conjugado: "mi sveglio", "mi alzo", "mi preparo".',
      examples: [
        { target: 'Mi sveglio alle sei e ascolto le notizie.', pt: 'Acordo às seis e ouço as notícias.' },
        { target: 'Mi alzo subito e apro la finestra.', pt: 'Levanto logo e abro a janela.' },
        { target: 'La sera mi rilasso leggendo venti pagine.', pt: 'À noite relaxo lendo vinte páginas.' },
        { target: 'Non ci addormentiamo mai prima di mezzanotte.', pt: 'Nunca pegamos no sono antes da meia-noite.' },
        { target: 'Lui si prepara con calma prima delle chiamate.', pt: 'Ele se prepara com calma antes das chamadas.' }
      ],
      exercise: 'Conte sua rotina de acordar e de dormir usando cinco verbos reflexivos.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Advérbios de frequência no cotidiano',
      focus: 'Alterne "sempre", "spesso" (frequentemente), "qualche volta", "raramente" e "mai" (nunca, junto com "non").',
      examples: [
        { target: 'Bevo spesso una tisana calda dopo cena.', pt: 'Bebo frequentemente um chá quente depois do jantar.' },
        { target: 'Non lavoro mai durante il fine settimana.', pt: 'Nunca trabalho durante o fim de semana.' },
        { target: 'Qualche volta pranzo in un piccolo bar vicino.', pt: 'Às vezes almoço em um pequeno café por perto.' },
        { target: 'Raramente guardo programmi in diretta la sera.', pt: 'Raramente assisto programas ao vivo à noite.' },
        { target: 'Controllo la posta solo due volte al giorno.', pt: 'Confiro o e-mail só duas vezes por dia.' }
      ],
      exercise: 'Crie cinco frases verdadeiras sobre seus hábitos usando os advérbios acima.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Falar do futuro com presente ou futuro semplice',
      focus: 'Na fala cotidiana, o italiano usa muito o presente para planos próximos ("domani parto"); o futuro simples dá tom de promessa ou previsão.',
      examples: [
        { target: 'Domani inizio il nuovo modulo di conversazione.', pt: 'Amanhã começo o novo módulo de conversação.' },
        { target: 'La prossima settimana visiteremo due clienti nuovi.', pt: 'Na próxima semana visitaremos dois clientes novos.' },
        { target: 'Tra un mese cambierò finalmente ufficio.', pt: 'Daqui a um mês vou finalmente mudar de escritório.' },
        { target: 'Ti chiamerò appena avrò i dati completi.', pt: 'Te ligarei assim que tiver os dados completos.' },
        { target: 'Stasera cucino io una pasta veloce.', pt: 'Hoje à noite eu cozinho um macarrão rápido.' }
      ],
      exercise: 'Anote dois planos certos no presente e duas previsões no futuro simples.'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcar, confirmar e remarcar encontros',
      focus: 'Use "fissare un appuntamento", "confermare", "spostare" (adiar/mudar) e "anticipare" (adiantar).',
      examples: [
        { target: 'Possiamo fissare un incontro martedì alle dieci?', pt: 'Podemos marcar um encontro terça às dez?' },
        { target: 'Ti confermo l’appuntamento per domani pomeriggio.', pt: 'Confirmo o compromisso para amanhã à tarde.' },
        { target: 'Purtroppo devo spostare la chiamata a venerdì.', pt: 'Infelizmente preciso remarcar a chamada para sexta.' },
        { target: 'Ti va bene se anticipiamo di mezz’ora?', pt: 'Tudo bem se adiantarmos meia hora?' },
        { target: 'Ti ho appena mandato l’invito sul calendario.', pt: 'Acabei de mandar o convite na agenda.' }
      ],
      exercise: 'Redija uma mensagem curta remarcando uma reunião com educação.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Tempo e duração com da e per',
      focus: 'Atenção: "da tre mesi" indica ação que ainda continua no presente; "per tre mesi" indica duração fechada.',
      examples: [
        { target: 'Studio italiano da circa dieci mesi.', pt: 'Estudo italiano há cerca de dez meses.' },
        { target: 'Ho vissuto a Bologna per quasi due anni.', pt: 'Morei em Bolonha por quase dois anos.' },
        { target: 'Aspetto la risposta da ieri mattina.', pt: 'Espero a resposta desde ontem de manhã.' },
        { target: 'Il volo diretto dura undici ore abbondanti.', pt: 'O voo direto dura bem onze horas.' },
        { target: 'Ci vediamo tra venti minuti all’ingresso.', pt: 'Nos vemos daqui a vinte minutos na entrada.' }
      ],
      exercise: 'Compare em duas frases algo que você faz "da..." e algo que fez "per...".'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Clima e previsão do tempo',
      focus: 'Use "fa caldo", "fa freddo", "c’è il sole", "piove" e "tira vento". Cuidado: "caldo" é quente em italiano.',
      examples: [
        { target: 'Oggi c’è un sole splendido ma tira vento fresco.', pt: 'Hoje faz um sol esplêndido, mas sopra vento fresco.' },
        { target: 'Domani piove forte, porta l’ombrello pieghevole.', pt: 'Amanhã chove forte, leve o guarda-chuva dobrável.' },
        { target: 'In estate fa molto caldo nel sud Italia.', pt: 'No verão faz muito calor no sul da Itália.' },
        { target: 'Il cielo è nuvoloso ma non sembra freddo.', pt: 'O céu está nublado, mas não parece frio.' },
        { target: 'Le previsioni segnano dodici gradi stanotte.', pt: 'A previsão marca doze graus hoje à noite.' }
      ],
      exercise: 'Descreva o clima da sua cidade hoje e a previsão para o fim de semana.'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Atrasos, feriados e imprevistos de agenda',
      focus: 'Memorize "in ritardo", "in anticipo", "giorno festivo" e "scusa il ritardo" para agir com elegância.',
      examples: [
        { target: 'Scusa il ritardo, il traffico era completamente bloccato.', pt: 'Desculpe o atraso, o trânsito estava completamente travado.' },
        { target: 'Sono arrivato in anticipo e aspetto al bar.', pt: 'Cheguei adiantado e espero no café.' },
        { target: 'Il treno regionale porta venti minuti di ritardo.', pt: 'O trem regional está com vinte minutos de atraso.' },
        { target: 'Il prossimo giovedì è giorno festivo nazionale.', pt: 'Na próxima quinta é feriado nacional.' },
        { target: 'Ti avviso subito se subentra qualche imprevisto.', pt: 'Te aviso logo se surgir algum imprevisto.' }
      ],
      exercise: 'Escreva duas mensagens rápidas: uma avisando atraso e outra confirmando chegada adiantada.'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e objetos principais',
      focus: 'Falso amigo clássico: "camera" significa quarto; "stanza" é cômodo genérico; "cucina", "soggiorno" (sala) e "bagno".',
      examples: [
        { target: 'Il soggiorno è spazioso e riceve molta luce naturale.', pt: 'A sala de estar é espaçosa e recebe muita luz natural.' },
        { target: 'La camera matrimoniale ha un piccolo balcone fiorito.', pt: 'O quarto de casal tem uma pequena varanda florida.' },
        { target: 'In cucina teniamo tutto in ordine sulle mensole.', pt: 'Na cozinha mantemos tudo em ordem nas prateleiras.' },
        { target: 'Cerco una scrivania comoda per il mio studio.', pt: 'Procuro uma escrivaninha confortável para o meu escritório.' },
        { target: 'Le chiavi sono rimaste sul mobile dell’ingresso.', pt: 'As chaves ficaram sobre o móvel da entrada.' }
      ],
      exercise: 'Apresente os cômodos da sua casa destacando um objeto em cada um.'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas no dia a dia',
      focus: 'Combine verbos práticos: "fare il bucato" (lavar roupa), "apparecchiare la tavola" (pôr a mesa), "stendere" e "spazzare".',
      examples: [
        { target: 'Oggi tocca a me buttare la spazzatura fuori.', pt: 'Hoje é minha vez de levar o lixo para fora.' },
        { target: 'Ho già steso il bucato al sole sul terrazzo.', pt: 'Já estendi a roupa lavada ao sol no terraço.' },
        { target: 'Mentre cucino, puoi apparecchiare la tavola per favore?', pt: 'Enquanto cozinho, pode pôr a mesa por favor?' },
        { target: 'Dopo pranzo passiamo l’aspirapolvere in tutto il corridoio.', pt: 'Depois do almoço passamos o aspirador em todo o corredor.' },
        { target: 'Domani devo stirare due camicie per il viaggio.', pt: 'Amanhã devo passar duas camisas para a viagem.' }
      ],
      exercise: 'Monte uma pequena lista de quatro tarefas domésticas usando os verbos da lição.'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família, parentes e estado civil',
      focus: 'Atenção: com parentes no singular não se usa artigo antes do possessivo: "mio padre", "mia sorella", "tuo zio" (exceção: "loro").',
      examples: [
        { target: 'Mio fratello maggiore abita ancora nella città natale.', pt: 'Meu irmão mais velho ainda mora na cidade natal.' },
        { target: 'Mia madre insegna storia da trent’anni.', pt: 'Minha mãe ensina história há trinta anos.' },
        { target: 'I miei genitori adorano cucinare la domenica.', pt: 'Meus pais adoram cozinhar aos domingos.' },
        { target: 'Loro sono sposati da dieci anni felici.', pt: 'Eles são casados há dez anos felizes.' },
        { target: 'Mio cugino lavora come fotografo a Verona.', pt: 'Meu primo trabalha como fotógrafo em Verona.' }
      ],
      exercise: 'Apresente três parentes lembrando da regra do possessivo sem artigo no singular.'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrever pessoas e traços de caráter',
      focus: 'Distinga "essere" (alto, calmo, preciso) de "avere" (occhi scuri, capelli ricci, barba corta).',
      examples: [
        { target: 'Ha capelli castani lisci e un sorriso sincero.', pt: 'Tem cabelos castanhos lisos e um sorriso sincero.' },
        { target: 'È una collega affidabile, creativa e molto organizzata.', pt: 'É uma colega confiável, criativa e muito organizada.' },
        { target: 'Sembra timido all’inizio ma parla benissimo in gruppo.', pt: 'Parece tímido no começo, mas fala muito bem em grupo.' },
        { target: 'Porta occhiali leggeri dalla montatura nera.', pt: 'Usa óculos leves de armação preta.' },
        { target: 'Mio nonno era paziente e curioso verso tutto.', pt: 'Meu avô era paciente e curioso com tudo.' }
      ],
      exercise: 'Descreva uma pessoa admirada usando três traços de personalidade e dois físicos.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Verbo piacere e gostos pessoais',
      focus: '"Mi piace" concorda com substantivo singular ou infinitivo; "mi piacciono" concorda com plural.',
      examples: [
        { target: 'Mi piace moltissimo camminare lungo il fiume.', pt: 'Gosto muitíssimo de caminhar ao longo do rio.' },
        { target: 'Ti piacciono i formaggi stagionati della montagna?', pt: 'Você gosta de queijos maturados da montanha?' },
        { target: 'Ci piace ascoltare musica dal vivo il venerdì.', pt: 'Gostamos de ouvir música ao vivo às sextas.' },
        { target: 'A Marco non piace guidare nel traffico intenso.', pt: 'Marco não gosta de dirigir no trânsito intenso.' },
        { target: 'Le piacciono davvero i romanzi gialli classici.', pt: 'Ela gosta realmente de romances policiais clássicos.' }
      ],
      exercise: 'Escreva cinco frases com "mi piace", "mi piacciono", "non mi piace" e "ci piace".'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convites, confirmações e recusas gentis',
      focus: 'Expresse entusiasmo com "volentieri!" ou "che bella idea!"; recuse suavemente usando "purtroppo" e propondo outra data.',
      examples: [
        { target: 'Ti va di venire a cena da noi sabato sera?', pt: 'Topa vir jantar na nossa casa sábado à noite?' },
        { target: 'Volentieri! Porto un dolce oppure una bottiglia?', pt: 'Com prazer! Levo um doce ou uma garrafa?' },
        { target: 'Grazie dell’invito, purtroppo ho già un impegno fisso.', pt: 'Obrigado pelo convite, infelizmente já tenho um compromisso fixo.' },
        { target: 'Recuperiamo volentieri la prossima settimana se vuoi.', pt: 'Compensamos com prazer na próxima semana se quiser.' },
        { target: 'Fammi sapere entro domani così mi organizzo.', pt: 'Me avise até amanhã para eu me organizar.' }
      ],
      exercise: 'Simule um convite e duas respostas diferentes: uma positiva e uma educadamente negativa.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Aluguel, apartamento e vizinhos',
      focus: 'Vocabulário imobiliário útil: "affitto" (aluguel), "spese condominiali", "caparra" (caução), "proprietario" e "riscaldamento".',
      examples: [
        { target: 'Cerco un bilocale arredato vicino alla metropolitana.', pt: 'Procuro um apartamento de um quarto mobiliado perto do metrô.' },
        { target: 'L’affitto mensile non comprende le spese di riscaldamento.', pt: 'O aluguel mensal não inclui as despesas de aquecimento.' },
        { target: 'Il proprietario chiede due mensilità di caparra.', pt: 'O proprietário pede dois meses de caução.' },
        { target: 'I vicini del piano superiore sono molto discreti.', pt: 'Os vizinhos do andar de cima são muito discretos.' },
        { target: 'Prima di firmare controlliamo la durata del contratto.', pt: 'Antes de assinar vamos checar a duração do contrato.' }
      ],
      exercise: 'Formule quatro perguntas essenciais antes de fechar um aluguel na Itália.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Pequenos consertos e manutenção doméstica',
      focus: 'Termos práticos: "perdita d’acqua", "idraulico" (encanador), "lampadina fulminata", "non funziona" e "elettricista".',
      examples: [
        { target: 'C’è una piccola perdita sotto il lavandino del bagno.', pt: 'Há um pequeno vazamento embaixo da pia do banheiro.' },
        { target: 'La lampadina del corridoio si è fulminata ieri.', pt: 'A lâmpada do corredor queimou ontem.' },
        { target: 'Il riscaldamento non si accende da stamattina.', pt: 'O aquecedor não liga desde hoje de manhã.' },
        { target: 'Devo chiamare l’idraulico per controllare il tubo.', pt: 'Preciso chamar o encanador para checar o cano.' },
        { target: 'La finestra dello studio chiude male quando piove.', pt: 'A janela do escritório fecha mal quando chove.' }
      ],
      exercise: 'Escreva um aviso curto para o síndico ou proprietário descrevendo um problema doméstico.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Expressar sentimentos e reações',
      focus: 'Amplie seu repertório com "sollevato" (aliviado), "entusiasta", "preoccupato", "deluso" (decepcionado) e "fiero" (orgulhoso).',
      examples: [
        { target: 'Sono davvero sollevato dopo aver chiuso quella pratica.', pt: 'Estou realmente aliviado depois de encerrar aquele processo.' },
        { target: 'Mi sento fiero dei progressi fatti negli ultimi mesi.', pt: 'Sinto-me orgulhoso dos progressos feitos nos últimos meses.' },
        { target: 'Ero preoccupato per il silenzio del fornitore.', pt: 'Eu estava preocupado com o silêncio do fornecedor.' },
        { target: 'Sono rimasto un po’ deluso dalla qualità finale.', pt: 'Fiquei um pouco decepcionado com a qualidade final.' },
        { target: 'Che bella notizia, siamo tutti entusiasti di iniziare!', pt: 'Que boa notícia, estamos todos entusiasmados para começar!' }
      ],
      exercise: 'Relate três momentos recentes associando cada um a um sentimento diferente.'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Felicitar, agradecer e desejar melhora',
      focus: 'Memorize "complimenti!", "in bocca al lupo!" (boa sorte — responde-se "crepi!" ou "viva il lupo!") e "guarisci presto".',
      examples: [
        { target: 'Complimenti vivissimi per la tua nuova promozione!', pt: 'Muitíssimos parabéns pela sua nova promoção!' },
        { target: 'In bocca al lupo per la presentazione di domani.', pt: 'Boa sorte na apresentação de amanhã.' },
        { target: 'Ti auguro di guarire presto e recuperare energia.', pt: 'Desejo que você melhore logo e recupere energia.' },
        { target: 'Ti ringrazio di cuore per il sostegno continuo.', pt: 'Agradeço de coração pelo apoio contínuo.' },
        { target: 'Buon compleanno, che sia un anno pieno di scoperte!', pt: 'Feliz aniversário, que seja um ano cheio de descobertas!' }
      ],
      exercise: 'Escreva três cartões curtos: boa sorte, parabéns e agradecimento pessoal.'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No café e no restaurante italiano',
      focus: 'Lembre-se do "coperto" (taxa de mesa na Itália), "mancia" (gorjeta), "acqua naturale/frizzante" e "vorrei" para pedir com elegância.',
      examples: [
        { target: 'Vorrei un tavolo all’aperto, se è disponibile.', pt: 'Gostaria de uma mesa ao ar livre, se estiver disponível.' },
        { target: 'Da bere prendiamo acqua frizzante e due bicchieri.', pt: 'Para beber queremos água com gás e dois copos.' },
        { target: 'Come primo piatto scelgo gli gnocchi al pesto.', pt: 'Como primeiro prato escolho o nhoque ao pesto.' },
        { target: 'Il coperto è già indicato in fondo al menù.', pt: 'A taxa de mesa já está indicada no rodapé do cardápio.' },
        { target: 'È stato tutto ottimo, le lasciamo volentieri la mancia.', pt: 'Estava tudo ótimo, deixamos a gorjeta com prazer.' }
      ],
      exercise: 'Simule pedir entrada, primeiro prato, bebida e café no final de um almoço.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Alergias, intolerâncias e preferências',
      focus: 'Use "sono allergico a", "senza glutine", "senza lattosio" e "vegetariano". Cuidado: "burro" é manteiga!',
      examples: [
        { target: 'Sono intollerante al lattosio, usate burro nel sugo?', pt: 'Sou intolerante à lactose, vocês usam manteiga no molho?' },
        { target: 'Questo piatto contiene tracce di frutta secca?', pt: 'Este prato contém traços de oleaginosas?' },
        { target: 'Avete opzioni senza glutine per il pane?', pt: 'Vocês têm opções sem glúten para o pão?' },
        { target: 'Preferisco una ricetta semplice e poco piccante.', pt: 'Prefiro uma receita simples e pouco apimentada.' },
        { target: 'Grazie per aver verificato gli ingredienti in cucina.', pt: 'Obrigado por ter verificado os ingredientes na cozinha.' }
      ],
      exercise: 'Escreva duas frases educadas avisando uma restrição alimentar em um restaurante.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Mercado, padaria e medidas de peso',
      focus: 'Na Itália pede-se muito por "etti" (100g): "due etti di prosciutto" = 200g de presunto cru. "Busta" é sacola.',
      examples: [
        { target: 'Vorrei due etti di mozzarella fresca e quattro panini.', pt: 'Gostaria de duzentos gramas de mussarela fresca e quatro pãezinhos.' },
        { target: 'Mi serve mezzo chilo di pomodori maturi.', pt: 'Preciso de meio quilo de tomates maduros.' },
        { target: 'In quale corsia trovo la farina integrale?', pt: 'Em qual corredor encontro a farinha integral?' },
        { target: 'Ho portato la mia busta di tela da casa.', pt: 'Trouxe minha sacola de pano de casa.' },
        { target: 'Controllo sempre la scadenza prima di mettere nel carrello.', pt: 'Sempre confiro a validade antes de colocar no carrinho.' }
      ],
      exercise: 'Monte uma lista de feira com seis alimentos usando "etti", "chilo" e "litro".'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Comprar roupas, sapatos e experimentar',
      focus: 'Diferencie "taglia" (roupa), "numero" (sapato), "camerino" (provador) e "largo/stretto" (largo/apertado).',
      examples: [
        { target: 'Avete questa giacca nella taglia media color blu?', pt: 'Vocês têm esta jaqueta no tamanho médio cor azul?' },
        { target: 'Posso provare queste scarpe numero quarantuno?', pt: 'Posso experimentar estes sapatos número quarenta e um?' },
        { target: 'Dov’è il camerino più vicino a questo reparto?', pt: 'Onde fica o provador mais próximo deste setor?' },
        { target: 'I pantaloni mi stanno leggermente larghi in vita.', pt: 'A calça está ligeiramente larga na cintura.' },
        { target: 'Questo tessuto di cotone sembra molto morbido.', pt: 'Este tecido de algodão parece muito macio.' }
      ],
      exercise: 'Simule pedir um tamanho menor e outra cor ao vendedor de uma loja.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, promoções e comparação',
      focus: 'Diga "in saldo" (em liquidação), "sconto", "quanto costa" e "conviene". Use "più... di" para comparar dois itens.',
      examples: [
        { target: 'Questo modello è più resistente di quello bianco.', pt: 'Este modelo é mais resistente do que aquele branco.' },
        { target: 'Quanto viene questo cappotto con lo sconto?', pt: 'Quanto fica este casaco com o desconto?' },
        { target: 'I saldi invernali cominciano all’inizio di gennaio.', pt: 'As liquidações de inverno começam no início de janeiro.' },
        { target: 'Non conviene pagare il supplemento per così poco.', pt: 'Não compensa pagar o adicional por tão pouco.' },
        { target: 'Tutto sommato ha un ottimo rapporto qualità prezzo.', pt: 'No geral tem uma ótima relação custo-benefício.' }
      ],
      exercise: 'Compare dois itens ou serviços usando "più... di", "meno... di" e "conviene".'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pagamento, recibo e fattura',
      focus: 'Diferencie "contanti" (dinheiro), "bancomat" (cartão de débito local), "scontrino" (cupom fiscal) e "fattura" (nota fiscal completa).',
      examples: [
        { target: 'Posso pagare con carta o solo in contanti?', pt: 'Posso pagar com cartão ou só em dinheiro?' },
        { target: 'Ecco una banconota da cinquanta, aspetti il resto.', pt: 'Aqui está uma nota de cinquenta, aguarde o troco.' },
        { target: 'Per lavoro mi serve la fattura con partita IVA.', pt: 'Para o trabalho preciso da nota fiscal com registro fiscal.' },
        { target: 'Conserva sempre lo scontrino per eventuali controlli.', pt: 'Guarde sempre o cupom fiscal para eventuais verificações.' },
        { target: 'Il pos non legge il chip, provo il pagamento rapido.', pt: 'A maquininha não lê o chip, vou tentar por aproximação.' }
      ],
      exercise: 'Peça a conta escolhendo método de pagamento e solicitando "fattura".'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Devoluções, trocas e garantia',
      focus: 'Use "difettoso", "cambio", "rimborso" e "garanzia" com postura tranquila e firme.',
      examples: [
        { target: 'Ho acquistato questa lampada ieri ma non si accende.', pt: 'Comprei esta luminária ontem, mas ela não acende.' },
        { target: 'Vorrei effettuare un cambio con un articolo integro.', pt: 'Gostaria de fazer uma troca por um item intacto.' },
        { target: 'Preferisco il rimborso sulla stessa carta usata.', pt: 'Prefiro o reembolso no mesmo cartão usado.' },
        { target: 'La confezione originale è ancora chiusa con cura.', pt: 'A embalagem original ainda está fechada com cuidado.' },
        { target: 'Quanto dura esattamente la garanzia del produttore?', pt: 'Quanto tempo dura exatamente a garantia do fabricante?' }
      ],
      exercise: 'Redija uma mensagem solicitando reembolso de um item que chegou avariado.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras online e entregas',
      focus: 'Vocabulário cotidiano: "carrello", "spedizione gratuita", "corriere" (entregador), "codice di tracciamento" e "recensione".',
      examples: [
        { target: 'Ho aggiunto i libri al carrello ma il codice non funziona.', pt: 'Adicionei os livros ao carrinho, mas o código não funciona.' },
        { target: 'La spedizione gratuita vale sopra i cinquanta euro.', pt: 'O frete grátis vale acima de cinquenta euros.' },
        { target: 'Il corriere passerà tra le due e le cinque oggi.', pt: 'O entregador passará entre duas e cinco hoje.' },
        { target: 'Con il codice di tracciamento seguo ogni tappa online.', pt: 'Com o código de rastreio acompanho cada etapa online.' },
        { target: 'Leggo sempre le recensioni recenti prima di ordinare.', pt: 'Sempre leio as avaliações recentes antes de fazer o pedido.' }
      ],
      exercise: 'Escreva um e-mail breve perguntando quando um pedido será entregue.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, câmbio e transferências',
      focus: 'Conheça "bonifico" (transferência bancária), "tasso di cambio", "commissione", "saldo" e "sportello bancomat".',
      examples: [
        { target: 'Devo fare un bonifico internazionale entro domani.', pt: 'Devo fazer uma transferência internacional até amanhã.' },
        { target: 'Qual è il tasso di cambio applicato oggi?', pt: 'Qual é a taxa de câmbio aplicada hoje?' },
        { target: 'Lo sportello bancomat più vicino è in via Garibaldi.', pt: 'O caixa eletrônico mais próximo fica na rua Garibaldi.' },
        { target: 'Controllo le commissioni prima di convertire valuta.', pt: 'Confiro as taxas antes de converter moeda.' },
        { target: 'Il saldo aggiornato compare sempre nell’applicazione.', pt: 'O saldo atualizado aparece sempre no aplicativo.' }
      ],
      exercise: 'Explique em três frases como você realiza pagamentos em outra moeda.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Planejamento financeiro mensal',
      focus: 'Termos claros: "bilancio" ou "budget", "spese fisse", "entrate", "risparmiare" e "fondo di emergenza".',
      examples: [
        { target: 'Ogni fine mese confronto le entrate con le spese fisse.', pt: 'Todo fim de mês comparo as entradas com as despesas fixas.' },
        { target: 'Cerco di risparmiare una quota costante dello stipendio.', pt: 'Tento economizar uma cota constante do salário.' },
        { target: 'Un fondo di emergenza dà serenità nei momenti incerti.', pt: 'Uma reserva de emergência dá serenidade em momentos incertos.' },
        { target: 'Evito gli acquisti impulsivi aspettando quarantotto ore.', pt: 'Evito compras por impulso esperando quarenta e oito horas.' },
        { target: 'Ho preparato un budget essenziale per il prossimo trimestre.', pt: 'Preparei um orçamento essencial para o próximo trimestre.' }
      ],
      exercise: 'Descreva em quatro frases como você organiza seu orçamento mensal.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedir e dar direções na cidade',
      focus: 'Use "vada dritto", "giri a destra", "attraversi la piazza" e "all’angolo". Em italiano rua pequena é "via" ou "vicolo".',
      examples: [
        { target: 'Vada sempre dritto poi giri alla seconda a sinistra.', pt: 'Vá sempre reto e depois vire na segunda à esquerda.' },
        { target: 'La libreria storica è proprio dietro la chiesa.', pt: 'A livraria histórica fica bem atrás da igreja.' },
        { target: 'Attraversi il ponte e prosegua lungo il viale.', pt: 'Atravesse a ponte e siga pela avenida.' },
        { target: 'Si raggiunge facilmente a piedi in dieci minuti.', pt: 'Chega-se facilmente a pé em dez minutos.' },
        { target: 'All’angolo vedrà subito un’insegna verde.', pt: 'Na esquina você verá logo uma placa verde.' }
      ],
      exercise: 'Explique o trajeto da estação central até um lugar próximo em quatro frases.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Trens, metrô e validação de bilhetes',
      focus: 'Regra de ouro na Itália: "convalidare il biglietto" (validar na maquininha antes de embarcar no trem regional ou ônibus) evita multas.',
      examples: [
        { target: 'Ricordati di convalidare il biglietto prima di salire.', pt: 'Lembre-se de validar o bilhete antes de embarcar.' },
        { target: 'Il treno ad alta velocità parte dal binario nove.', pt: 'O trem de alta velocidade sai da plataforma nove.' },
        { target: 'Devo fare un cambio alla stazione di Bologna centrale.', pt: 'Preciso fazer baldeação na estação de Bolonha central.' },
        { target: 'Ho acquistato un biglietto di andata e ritorno.', pt: 'Comprei um bilhete de ida e volta.' },
        { target: 'La prossima fermata della metro è Duomo.', pt: 'A próxima parada do metrô é Duomo.' }
      ],
      exercise: 'Simule perguntar em qual plataforma sai seu trem e se é preciso trocar de linha.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Táxi, trânsito e estacionamento',
      focus: 'Falso amigo importante: carro é "macchina" ou "auto". "Autostrada" é rodovia com "pedaggio".',
      examples: [
        { target: 'Mi lasci pure davanti all’ingresso principale, grazie.', pt: 'Pode me deixar em frente à entrada principal, obrigado.' },
        { target: 'C’è molto traffico sulla tangenziale a quest’ora.', pt: 'Há muito trânsito no anel viário a esta hora.' },
        { target: 'Cerchiamo un parcheggio coperto vicino al centro.', pt: 'Procuramos um estacionamento coberto perto do centro.' },
        { target: 'Il tassista ha accettato il pagamento elettronico.', pt: 'O taxista aceitou o pagamento eletrônico.' },
        { target: 'Sull’autostrada serve ritirare il biglietto al casello.', pt: 'Na rodovia é preciso pegar o ticket na praça de pedágio.' }
      ],
      exercise: 'Crie três frases curtas para se comunicar com um taxista ao entrar e ao descer.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Aeroporto, embarque e malas',
      focus: 'Memorize "carta d’imbarco", "bagaglio a mano", "imbarcare la valigia" (despachar) e "uscita/gate".',
      examples: [
        { target: 'Devo imbarcare una valigia da ventitré chili.', pt: 'Preciso despachar uma mala de vinte e três quilos.' },
        { target: 'Il mio bagaglio a mano rispetta le misure consentite.', pt: 'Minha bagagem de mão respeita as medidas permitidas.' },
        { target: 'Dove trovo i controlli di sicurezza per i voli extra?', pt: 'Onde encontro o controle de segurança para voos internacionais?' },
        { target: 'L’imbarco si chiude trenta minuti prima della partenza.', pt: 'O embarque fecha trinta minutos antes da partida.' },
        { target: 'Tengo la carta d’imbarco salvata sul telefono.', pt: 'Mantenho o cartão de embarque salvo no celular.' }
      ],
      exercise: 'Escreva um pedido educado no check-in solicitando assento no corredor.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Controle de passaporte e alfândega',
      focus: 'Responda de forma objetiva sobre motivo da visita, duração, hospedagem e bilhete de volta.',
      examples: [
        { target: 'Sono qui per turismo e visiterò due città.', pt: 'Estou aqui a turismo e visitarei duas cidades.' },
        { target: 'Mi fermo in Italia per dodici giorni esatti.', pt: 'Fico na Itália por doze dias exatos.' },
        { target: 'Ecco la conferma dell’albergo e il volo di ritorno.', pt: 'Aqui estão a confirmação do hotel e o voo de volta.' },
        { target: 'Ho stipulato l’assicurazione sanitaria per l’intera permanenza.', pt: 'Contratei o seguro saúde para toda a permanência.' },
        { target: 'Non ho articoli soggetti a dichiarazione doganale.', pt: 'Não tenho itens sujeitos a declaração alfandegária.' }
      ],
      exercise: 'Treine responder às quatro perguntas de entrada no país sem hesitar.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Recepção e serviços de hotel',
      focus: 'Vocabulário prático: "prenotazione", "colazione inclusa", "deposito bagagli" e "tassa di soggiorno" (taxa turística).',
      examples: [
        { target: 'Ho una prenotazione a nome di Andrea Ferretti.', pt: 'Tenho uma reserva em nome de Andrea Ferretti.' },
        { target: 'La colazione a buffet è inclusa nel soggiorno?', pt: 'O café da manhã em buffet está incluído na estadia?' },
        { target: 'Possiamo lasciare gli zaini nel deposito bagagli?', pt: 'Podemos deixar as mochilas no guarda-volumes?' },
        { target: 'La tassa di soggiorno si paga direttamente in struttura.', pt: 'A taxa turística se paga diretamente no hotel.' },
        { target: 'La tessera magnetica non apre la porta della camera.', pt: 'O cartão magnético não abre a porta do quarto.' }
      ],
      exercise: 'Monte três perguntas para confirmar serviços ao fazer check-in.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Alugar carro e estradas italianas',
      focus: 'Atenção à "ZTL" (Zona a Traffico Limitato) nos centros históricos italianos: entrar sem permissão gera multa automática.',
      examples: [
        { target: 'Cerchiamo un’auto compatta con cambio automatico.', pt: 'Procuramos um carro compacto com câmbio automático.' },
        { target: 'Fai attenzione ai cartelli della zona a traffico limitato.', pt: 'Preste atenção às placas da zona de tráfego limitado.' },
        { target: 'Dobbiamo restituire la macchina con il pieno di carburante.', pt: 'Devemos devolver o carro com o tanque cheio.' },
        { target: 'Ho scattato foto alla carrozzeria prima di partire.', pt: 'Tirei fotos da lataria antes de partir.' },
        { target: 'Preferiamo aggiungere l’assicurazione senza franchigia.', pt: 'Preferimos incluir o seguro sem franquia.' }
      ],
      exercise: 'Explique em três frases os cuidados antes de dirigir em um centro histórico italiano.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Museus, passeios e cultura local',
      focus: 'Use "biglietti saltafila", "orario di apertura", "visita guidata" e "giorno di chiusura".',
      examples: [
        { target: 'Conviene prenotare online i biglietti per evitare code.', pt: 'Convém reservar os ingressos online para evitar filas.' },
        { target: 'Il museo osserva il giorno di chiusura il lunedì.', pt: 'O museu fecha na segunda-feira.' },
        { target: 'Vorremmo partecipare alla visita guidata in italiano.', pt: 'Gostaríamos de participar da visita guiada em italiano.' },
        { target: 'Dal belvedere si gode un panorama spettacolare.', pt: 'Do mirante aprecia-se um panorama espetacular.' },
        { target: 'Mi piace scoprire botteghe artigiane fuori dalle rotte classiche.', pt: 'Gosto de descobrir lojas artesanais fora das rotas clássicas.' }
      ],
      exercise: 'Descreva um passeio cultural ideal para uma manhã livre em Roma ou Florença.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Voo atrasado e bagagem extraviada',
      focus: 'Termos precisos: "nastro trasportatore" (esteira), "bagaglio smarrito", "coincidenza persa" e "ufficio reclami".',
      examples: [
        { target: 'La mia valigia non è uscita sul nastro indicato.', pt: 'Minha mala não saiu na esteira indicada.' },
        { target: 'Ho perso la coincidenza a causa del forte ritardo.', pt: 'Perdi a conexão por causa do forte atraso.' },
        { target: 'Mi serve una dichiarazione scritta per l’assicurazione.', pt: 'Preciso de uma declaração escrita para o seguro.' },
        { target: 'Quale hotel convenzionato coprite per questa notte?', pt: 'Qual hotel conveniado vocês cobrem para esta noite?' },
        { target: 'Ho già compilato il modulo con il codice del bagaglio.', pt: 'Já preenchi o formulário com o código da bagagem.' }
      ],
      exercise: 'Redija uma solicitação objetiva ao balcão da companhia aérea sobre um voo cancelado.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Orientação e segurança durante a viagem',
      focus: 'Use perguntas diretas sobre transporte noturno, bairros tranquilos e cuidados práticos.',
      examples: [
        { target: 'Questo quartiere è tranquillo per rientrare la sera tardi?', pt: 'Este bairro é tranquilo para voltar tarde da noite?' },
        { target: 'Conviene tenere sempre una copia digitale dei documenti.', pt: 'Convém manter sempre uma cópia digital dos documentos.' },
        { target: 'Negli orari di punta calcola un margine aggiuntivo.', pt: 'Nos horários de pico calcule uma margem adicional.' },
        { target: 'Affidati solo a mezzi ufficiali o applicazioni verificate.', pt: 'Confie apenas em transportes oficiais ou aplicativos verificados.' },
        { target: 'La pista ciclabile attraversa tutto il lungofiume.', pt: 'A ciclovia atravessa toda a margem do rio.' }
      ],
      exercise: 'Escreva três dicas práticas para um brasileiro viajando de trem pela primeira vez.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e expressar dor',
      focus: 'Use "ho mal di..." (testa, gola, schiena, pancia) ou "mi fa male..." (singular) / "mi fanno male..." (plural).',
      examples: [
        { target: 'Ho un forte mal di testa da stamattina presto.', pt: 'Estou com uma forte dor de cabeça desde hoje cedo.' },
        { target: 'Mi fa male la spalla sinistra dopo l’allenamento.', pt: 'Meu ombro esquerdo dói depois do treino.' },
        { target: 'Mi fanno male i piedi per aver camminato tutto il giorno.', pt: 'Meus pés doem por ter caminhado o dia inteiro.' },
        { target: 'Sento un leggero fastidio al ginocchio salendo le scale.', pt: 'Sinto um leve incômodo no joelho ao subir escadas.' },
        { target: 'Mi sono storto la caviglia vicino al marciapiede.', pt: 'Torci o tornozelo perto da calçada.' }
      ],
      exercise: 'Crie quatro frases combinando "ho mal di", "mi fa male" e "mi fanno male".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sintomas na consulta médica',
      focus: 'Descreva duração e sintomas claros: "febbre", "raffreddore", "tosse", "vertigini" (tontura) e "brividi".',
      examples: [
        { target: 'Da due giorni ho la febbre alta e tosse secca.', pt: 'Há dois dias estou com febre alta e tosse seca.' },
        { target: 'Avverto un po’ di vertigini quando mi alzo veloce.', pt: 'Sinto um pouco de tontura quando levanto rápido.' },
        { target: 'Il raffreddore non mi lascia respirare bene di notte.', pt: 'O resfriado não me deixa respirar bem à noite.' },
        { target: 'Stamattina avevo brividi e dolori muscolari diffusi.', pt: 'Hoje de manhã eu tinha calafrios e dores musculares difusas.' },
        { target: 'Il medico ha prescritto riposo ed esami del sangue.', pt: 'O médico prescreveu repouso e exames de sangue.' }
      ],
      exercise: 'Descreva um mal-estar recente em quatro frases como se estivesse no consultório.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Farmácia, receita e dosagem',
      focus: 'Receita médica em italiano é "ricetta medica"; comprimido é "compressa" ou "pastiglia"; xarope é "sciroppo".',
      examples: [
        { target: 'Serve la ricetta medica per questo farmaco?', pt: 'Precisa de receita médica para este medicamento?' },
        { target: 'Prenda una compressa dopo i pasti principali.', pt: 'Tome um comprimido após as refeições principais.' },
        { target: 'Ha uno sciroppo efficace per la tosse notturna?', pt: 'Tem um xarope eficaz para tosse noturna?' },
        { target: 'Non superi la dose giornaliera indicata sul foglio.', pt: 'Não ultrapasse a dose diária indicada na bula.' },
        { target: 'Applichi la pomata due volte al giorno sulla zona.', pt: 'Aplique a pomada duas vezes ao dia sobre a área.' }
      ],
      exercise: 'Pratique pedir um remédio sem receita e confirmar quantas vezes tomar por dia.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Emergência e pronto-socorro',
      focus: 'Na Itália, "pronto soccorso" é o pronto-socorro e 112 é o número europeu único de emergência.',
      examples: [
        { target: 'Dobbiamo andare subito al pronto soccorso più vicino.', pt: 'Precisamos ir imediatamente ao pronto-socorro mais próximo.' },
        { target: 'Chiami un’ambulanza, la persona ha perso conoscenza.', pt: 'Chame uma ambulância, a pessoa perdeu a consciência.' },
        { target: 'Ecco il numero della mia polizza assicurativa estera.', pt: 'Aqui está o número da minha apólice de seguro internacional.' },
        { target: 'Richiedo la ricevuta fiscale per il rimborso assicurativo.', pt: 'Solicito o recibo fiscal para o reembolso do seguro.' },
        { target: 'Il reparto resta aperto ventiquattro ore su ventiquattro.', pt: 'O setor permanece aberto vinte e quatro horas por dia.' }
      ],
      exercise: 'Escreva um pequeno roteiro para acionar atendimento médico pelo seguro viagem.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, pausa e bem-estar mental',
      focus: 'Vocabulário equilibrado: "riposo", "stress", "staccare la spina" (desligar da rotina) e "ritmo sostenibile".',
      examples: [
        { target: 'Ho bisogno di staccare la spina dopo una settimana intensa.', pt: 'Preciso desligar um pouco depois de uma semana intensa.' },
        { target: 'Dormire con regolarità migliora nettamente la memoria.', pt: 'Dormir com regularidade melhora nitidamente a memória.' },
        { target: 'Faccio pause brevi lontano dallo schermo ogni due ore.', pt: 'Faço pausas curtas longe da tela a cada duas horas.' },
        { target: 'Camminare all’aria aperta abbassa la tensione della giornata.', pt: 'Caminhar ao ar livre diminui a tensão do dia.' },
        { target: 'Cerco un ritmo sostenibile tra lavoro e vita privata.', pt: 'Busco um ritmo sustentável entre trabalho e vida privada.' }
      ],
      exercise: 'Anote três hábitos diários que preservam seu foco e descanso.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Atividade física e alimentação equilibrada',
      focus: 'Use "allenamento", "stretching", "idratazione", "verdure di stagione" e "costanza".',
      examples: [
        { target: 'Mi alleno tre volte alla settimana con pesi leggeri.', pt: 'Treino três vezes por semana com pesos leves.' },
        { target: 'Dedico sempre dieci minuti allo stretching finale.', pt: 'Dedico sempre dez minutos ao alongamento final.' },
        { target: 'Bere acqua regolarmente aiuta la concentrazione mentale.', pt: 'Beber água regularmente ajuda a concentração mental.' },
        { target: 'Preferisco verdure di stagione e piatti preparati al momento.', pt: 'Prefiro legumes da estação e pratos preparados na hora.' },
        { target: 'La costanza vince sempre sulla fretta iniziale.', pt: 'A constância sempre vence a pressa inicial.' }
      ],
      exercise: 'Descreva em quatro frases como você cuida da sua energia semanal.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Dentista e cuidados preventivos',
      focus: 'Termos úteis: "dentista", "pulizia dentale", "gengive", "otturazione" (obturação) e "sensibilità".',
      examples: [
        { target: 'Vorrei fissare una pulizia dentale di controllo.', pt: 'Gostaria de marcar uma limpeza dental de revisão.' },
        { target: 'Sento sensibilità a un dente con le bevande fredde.', pt: 'Sinto sensibilidade em um dente com bebidas geladas.' },
        { target: 'L’otturazione fatta anni fa richiede una piccola verifica.', pt: 'A obturação feita há anos exige uma pequena revisão.' },
        { target: 'Il dottore mi ha consigliato il filo interdentale ogni sera.', pt: 'O doutor me recomendou o fio dental toda noite.' },
        { target: 'La prossima visita di routine sarà tra sei mesi.', pt: 'A próxima visita de rotina será daqui a seis meses.' }
      ],
      exercise: 'Escreva um pedido de encaixe rápido em uma clínica odontológica.'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Perda de carteira ou documentos',
      focus: 'Combine "bloccare la carta", "denuncia di smarrimento" (boletim de perda), "questura" e "consolato".',
      examples: [
        { target: 'Ho smarrito il portafoglio e devo bloccare subito le carte.', pt: 'Perdi a carteira e preciso bloquear logo os cartões.' },
        { target: 'Vado a presentare una denuncia di smarrimento alla polizia.', pt: 'Vou registrar um boletim de perda na polícia.' },
        { target: 'Il consolato brasiliano può emettere un documento provvisorio.', pt: 'O consulado brasileiro pode emitir um documento provisório.' },
        { target: 'Conservavo una scansione sicura del passaporto online.', pt: 'Eu guardava uma cópia digital segura do passaporte online.' },
        { target: 'Chiedo aiuto per trovare l’ufficio oggetti smarriti.', pt: 'Peço ajuda para encontrar o setor de achados e perdidos.' }
      ],
      exercise: 'Liste as três primeiras providências ao perder documentos durante uma viagem.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Falha elétrica, internet e aparelhos',
      focus: 'Comunique rápido imprevistos remotos usando "è saltata la corrente", "connessione assente" e "hotspot".',
      examples: [
        { target: 'È saltata la corrente in tutto l’isolato poco fa.', pt: 'A energia caiu no quarteirão inteiro há pouco.' },
        { target: 'Mi collego temporaneamente con l’hotspot del telefono.', pt: 'Vou me conectar temporariamente pelo roteador do celular.' },
        { target: 'Il computer non riconosce il microfono esterno stamattina.', pt: 'O computador não reconhece o microfone externo hoje de manhã.' },
        { target: 'Appena torna la linea vi spedisco la documentazione.', pt: 'Assim que a conexão voltar envio a documentação.' },
        { target: 'Provo a riavviare il router e rientro in cinque minuti.', pt: 'Vou tentar reiniciar o roteador e volto em cinco minutos.' }
      ],
      exercise: 'Escreva um aviso breve para sua equipe em caso de queda de internet.'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Manter a calma e resolver passo a passo',
      focus: 'Fórmulas claras ajudam qualquer interlocutor a colaborar: "affrontiamolo con calma", "mi conferma per iscritto?".',
      examples: [
        { target: 'Scusi, ho avuto un contrattempo e cerco indicazioni chiare.', pt: 'Desculpe, tive um contratempo e busco orientações claras.' },
        { target: 'Chi posso contattare per sbloccare rapidamente la pratica?', pt: 'Quem posso contatar para desbloquear rapidamente o processo?' },
        { target: 'Affrontiamo il problema con calma un passo alla volta.', pt: 'Vamos enfrentar o problema com calma um passo de cada vez.' },
        { target: 'Può confermarmi questa procedura via email per sicurezza?', pt: 'Pode me confirmar este procedimento por e-mail por segurança?' },
        { target: 'Fortunatamente abbiamo risolto tutto in meno di un’ora.', pt: 'Felizmente resolvemos tudo em menos de uma hora.' }
      ],
      exercise: 'Pratique pedir apoio objetivo sem transmitir desespero em um diálogo curto.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Métodos práticos de estudo de idiomas',
      focus: 'Use "ripassare" (revisar), "prendere appunti" (fazer anotações), "sbagliare" (errar) e "scioltezza" (desenvoltura).',
      examples: [
        { target: 'Ripasso quindici minuti al giorno senza saltare la routine.', pt: 'Reviso quinze minutos por dia sem pular a rotina.' },
        { target: 'Prendo appunti a mano per ricordare meglio le espressioni.', pt: 'Faço anotações à mão para lembrar melhor as expressões.' },
        { target: 'Sbagliare fa parte del percorso quando si parla davvero.', pt: 'Errar faz parte do caminho quando se fala de verdade.' },
        { target: 'Ascoltare podcast italiani migliora il ritmo della frase.', pt: 'Ouvir podcasts italianos melhora o ritmo da frase.' },
        { target: 'Ogni settimana noto maggiore scioltezza nelle risposte.', pt: 'A cada semana noto maior desenvoltura nas respostas.' }
      ],
      exercise: 'Descreva três práticas de estudo que funcionam para sua memória.'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Cursos online, aulas e certificados',
      focus: 'Termos acadêmicos úteis: "corso", "lezione", "compito", "scadenza" (prazo final) e "attestato" (certificado).',
      examples: [
        { target: 'Il programma unisce lezioni registrate e laboratorio pratico.', pt: 'O programa une aulas gravadas e laboratório prático.' },
        { target: 'La scadenza per consegnare il progetto è lunedì prossimo.', pt: 'O prazo para entregar o projeto é segunda próxima.' },
        { target: 'Ho superato il test intermedio con un ottimo punteggio.', pt: 'Passei no teste intermediário com uma ótima pontuação.' },
        { target: 'L’attestato finale rafforza il mio profilo professionale.', pt: 'O certificado final fortalece meu perfil profissional.' },
        { target: 'Il docente risponde rapidamente ai dubbi nella community.', pt: 'O professor responde rapidamente às dúvidas na comunidade.' }
      ],
      exercise: 'Conte sobre um aprendizado recente citando módulo, desafio e resultado.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, pastas e arquivos',
      focus: 'Vocabulário digital: "cartella" (pasta), "allegato" (anexo), "cancellare" (apagar), "schermo" (tela) e "aggiornare".',
      examples: [
        { target: 'Salva i documenti aggiornati nella cartella condivisa.', pt: 'Salve os documentos atualizados na pasta compartilhada.' },
        { target: 'Attenzione a non cancellare il file originale del cliente.', pt: 'Atenção para não apagar o arquivo original do cliente.' },
        { target: 'Lo schermo del portatile è troppo luminoso la sera.', pt: 'A tela do notebook está clara demais à noite.' },
        { target: 'L’allegato supera il limite consentito da questa casella.', pt: 'O anexo ultrapassa o limite permitido por esta caixa de e-mail.' },
        { target: 'Ho già scaricato il programma e completato l’installazione.', pt: 'Já baixei o programa e concluí a instalação.' }
      ],
      exercise: 'Monte uma frase com cada termo: cartella, allegato, cancellare, schermo e scaricare.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Videochamadas e etiqueta digital',
      focus: 'Expressões certeiras: "sei in muto", "condividere lo schermo", "l’audio salta" e "registriamo la call?".',
      examples: [
        { target: 'Credo tu sia in muto, non riusciamo ancora a sentirti.', pt: 'Acho que você está no mudo, ainda não conseguimos te ouvir.' },
        { target: 'Condivido lo schermo per mostrarvi la bozza aggiornata.', pt: 'Compartilho a tela para mostrar o rascunho atualizado.' },
        { target: 'L’audio salta leggermente, proviamo senza webcam.', pt: 'O áudio está falhando um pouco, vamos tentar sem webcam.' },
        { target: 'Va bene se registro la chiamata per gli assenti?', pt: 'Tudo bem se eu gravar a chamada para quem faltou?' },
        { target: 'Torniamo al punto precedente per chiudere la decisione.', pt: 'Voltemos ao ponto anterior para fechar a decisão.' }
      ],
      exercise: 'Pratique quatro falas rápidas para conduzir uma videochamada em italiano.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança online, senhas e golpes',
      focus: 'Termos atuais: "truffa" (golpe), "password robusta", "autenticazione a due fattori", "link sospetto" e "backup".',
      examples: [
        { target: 'Non cliccare mai su un link sospetto ricevuto via messaggio.', pt: 'Nunca clique em um link suspeito recebido por mensagem.' },
        { target: 'Ho attivato l’autenticazione a due fattori ovunque.', pt: 'Ativei a autenticação em dois fatores em todo lugar.' },
        { target: 'Quel testo urgente sembra chiaramente una truffa online.', pt: 'Aquele texto urgente parece claramente um golpe online.' },
        { target: 'Eseguo un backup automatico nel cloud ogni venerdì.', pt: 'Faço um backup automático na nuvem toda sexta.' },
        { target: 'Usa password diverse per ogni servizio sensibile.', pt: 'Use senhas diferentes para cada serviço sensível.' }
      ],
      exercise: 'Escreva três regras simples de segurança digital em italiano.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais, conteúdo e portfólio',
      focus: 'Combine termos profissionais: "pubblicazione", "copertura", "profilo", "portfolio aggiornato" e "commenti utili".',
      examples: [
        { target: 'Condivido un caso pratico ogni settimana su LinkedIn.', pt: 'Compartilho um caso prático toda semana no LinkedIn.' },
        { target: 'Ho inserito il link al portfolio aggiornato nella bio.', pt: 'Inseri o link do portfólio atualizado na bio.' },
        { target: 'Quel post tecnico ha raggiunto molti lettori interessati.', pt: 'Aquele post técnico alcançou muitos leitores interessados.' },
        { target: 'Rispondere ai commenti crea fiducia reale nel tempo.', pt: 'Responder aos comentários cria confiança real ao longo do tempo.' },
        { target: 'Preferisco contenuti concreti invece di slogan generici.', pt: 'Prefiro conteúdos concretos em vez de slogans genéricos.' }
      ],
      exercise: 'Redija uma apresentação curta de três linhas para o topo do seu perfil profissional.'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e automação',
      focus: 'Fale com clareza sobre "strumenti di IA", "automatizzare", "prompt preciso", "verifica umana" e "produttività".',
      examples: [
        { target: 'Uso strumenti di IA per preparare riassunti preliminari.', pt: 'Uso ferramentas de IA para preparar resumos preliminares.' },
        { target: 'Abbiamo automatizzato i promemoria settimanali ai clienti.', pt: 'Automatizamos os lembretes semanais aos clientes.' },
        { target: 'Una richiesta precisa produce risposte molto più affidabili.', pt: 'Um pedido preciso produz respostas muito mais confiáveis.' },
        { target: 'La verifica umana rimane essenziale prima dell’invio.', pt: 'A verificação humana continua essencial antes do envio.' },
        { target: 'Queste soluzioni ci fanno risparmiare ore preziose.', pt: 'Essas soluções nos fazem economizar horas preciosas.' }
      ],
      exercise: 'Explique em três frases como a automação ajuda na sua rotina.'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Planilhas, métricas e gráficos',
      focus: 'Vocabulário corporativo direto: "foglio di calcolo", "riga", "colonna", "grafico", "indicatore" e "trend".',
      examples: [
        { target: 'Ho organizzato i numeri in un foglio di calcolo pulito.', pt: 'Organizei os números em uma planilha limpa.' },
        { target: 'La terza colonna evidenzia la crescita rispetto a maggio.', pt: 'A terceira coluna evidencia o crescimento em relação a maio.' },
        { target: 'Questo grafico mostra l’andamento delle richieste mensili.', pt: 'Este gráfico mostra a evolução das solicitações mensais.' },
        { target: 'Controlla la somma nell’ultima riga prima di esportare.', pt: 'Confere a soma na última linha antes de exportar.' },
        { target: 'Abbiamo scelto pochi indicatori chiari per seguire il progetto.', pt: 'Escolhemos poucos indicadores claros para acompanhar o projeto.' }
      ],
      exercise: 'Descreva um dado simples de trabalho usando uma comparação percentual.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e relato de erros',
      focus: 'Detalhe o passo a passo: ação feita, mensagem recebida, navegador e anexo de captura.',
      examples: [
        { target: 'Ho aperto una segnalazione tecnica allegando lo screenshot.', pt: 'Abri um chamado técnico anexando a captura de tela.' },
        { target: 'L’errore appare solo quando carico immagini molto grandi.', pt: 'O erro aparece apenas quando subo imagens muito grandes.' },
        { target: 'Anche su un altro browser il pulsante resta bloccato.', pt: 'Mesmo em outro navegador o botão permanece bloqueado.' },
        { target: 'Avete una stima sui tempi di ripristino del servizio?', pt: 'Vocês têm uma estimativa do tempo de restabelecimento do serviço?' },
        { target: 'Fatemi sapere quando posso ripetere il test.', pt: 'Avise-me quando eu puder repetir o teste.' }
      ],
      exercise: 'Redija um relato de bug curto e claro para o time técnico.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'E-mail formal e mensagem rápida',
      focus: 'Em e-mails formais use "Gentile..." e "Cordiali saluti"; em chats profissionais use "Ciao..." e frases objetivas.',
      examples: [
        { target: 'Gentile dottoressa, le inoltro il documento concordato.', pt: 'Prezada doutora, encaminho o documento combinado.' },
        { target: 'Resto a disposizione per eventuali chiarimenti o integrazioni.', pt: 'Fico à disposição para eventuais esclarecimentos ou complementos.' },
        { target: 'Ti scrivo qui al volo solo per confermare l’orario.', pt: 'Escrevo aqui rapidinho só para confirmar o horário.' },
        { target: 'Un oggetto chiaro aiuta a ritrovare subito lo scambio.', pt: 'Um assunto claro ajuda a reencontrar logo a conversa.' },
        { target: 'Un caro saluto e buona continuazione di giornata.', pt: 'Um abraço cordial e bom restante de dia.' }
      ],
      exercise: 'Escreva a mesma mensagem em duas versões: formal por e-mail e direta no chat.'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Explicar seu papel e suas entregas',
      focus: 'Substitua descrições vagas por verbos claros: "coordinare", "ottimizzare", "gestire", "progettare" e "seguire".',
      examples: [
        { target: 'Gestisco progetti digitali per clienti di media dimensione.', pt: 'Gerencio projetos digitais para clientes de médio porte.' },
        { target: 'Mi occupo di ottimizzare la comunicazione commerciale.', pt: 'Cuido de otimizar a comunicação comercial.' },
        { target: 'Collaboro strettamente con sviluppo e assistenza clienti.', pt: 'Colaboro estreitamente com desenvolvimento e atendimento.' },
        { target: 'Ho progettato il flusso di onboarding per i nuovi utenti.', pt: 'Projetei o fluxo de integração para os novos usuários.' },
        { target: 'Seguo ogni consegna dalla bozza iniziale alla pubblicazione.', pt: 'Acompanho cada entrega do rascunho inicial à publicação.' }
      ],
      exercise: 'Resuma sua atuação profissional em quatro frases começando com verbos de ação.'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrir e conduzir reuniões objetivas',
      focus: 'Use "ordine del giorno" (pauta), objetivo central e gestão de tempo para manter foco.',
      examples: [
        { target: 'Grazie per essere presenti, oggi abbiamo tre temi in agenda.', pt: 'Obrigado pela presença, hoje temos três temas na pauta.' },
        { target: 'L’obiettivo di questa mezz’ora è validare le priorità.', pt: 'O objetivo desta meia hora é validar as prioridades.' },
        { target: 'Qualcuno vuole aggiungere un punto rapido prima di partire?', pt: 'Alguém quer adicionar um ponto rápido antes de começar?' },
        { target: 'Per restare nei tempi, passiamo al secondo argomento.', pt: 'Para ficarmos no horário, passemos ao segundo assunto.' },
        { target: 'Affronteremo questo dettaglio in un incontro dedicato.', pt: 'Trataremos esse detalhe em um encontro dedicado.' }
      ],
      exercise: 'Escreva a abertura de uma reunião de alinhamento de vinte minutos.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Concordar, discordar e propor saídas',
      focus: 'Diplomacia italiana: use "sono d’accordo in parte", "vedo però un rischio" e "un’alternativa potrebbe essere".',
      examples: [
        { target: 'Condivido pienamente l’impostazione che hai suggerito.', pt: 'Compartilho plenamente a abordagem que você sugeriu.' },
        { target: 'Capisco il tuo punto, vedo però un rischio sulla qualità.', pt: 'Entendo seu ponto, porém vejo um risco na qualidade.' },
        { target: 'Un’alternativa potrebbe essere testare prima un gruppo ridotto.', pt: 'Uma alternativa poderia ser testar primeiro um grupo reduzido.' },
        { target: 'Che ne dite se raccogliamo dati reali per due settimane?', pt: 'Que tal coletarmos dados reais por duas semanas?' },
        { target: 'Questa soluzione bilancia bene velocità e affidabilità.', pt: 'Esta solução equilibra bem velocidade e confiabilidade.' }
      ],
      exercise: 'Escreva uma concordância parcial seguida de uma proposta prática.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Reportar status de projeto',
      focus: 'Organize em três blocos: concluído, em andamento e bloqueios ("ostacoli" ou "attese").',
      examples: [
        { target: 'La fase di analisi è stata chiusa nei tempi stabiliti.', pt: 'A fase de análise foi encerrada dentro do prazo.' },
        { target: 'Ora stiamo lavorando alla revisione dei testi finali.', pt: 'Agora estamos trabalhando na revisão dos textos finais.' },
        { target: 'Siamo in attesa dell’approvazione legale per procedere.', pt: 'Estamos aguardando a aprovação jurídica para prosseguir.' },
        { target: 'Non emergono criticità rispetto al piano iniziale.', pt: 'Não surgiram pontos críticos em relação ao plano inicial.' },
        { target: 'Domani aggiorno tutti con il link alla versione test.', pt: 'Amanhã atualizo todos com o link para a versão de teste.' }
      ],
      exercise: 'Redija um update curto de status semanal em três linhas.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Prazos, prioridades e delegação',
      focus: 'Substitua "subito" genérico por datas exatas, responsáveis claros e prioridade explícita.',
      examples: [
        { target: 'Questa attività ha priorità massima per il lancio.', pt: 'Esta atividade tem prioridade máxima para o lançamento.' },
        { target: 'Chi può occuparsi di verificare le traduzioni inglesi?', pt: 'Quem pode ficar encarregado de verificar as traduções em inglês?' },
        { target: 'Servono i dati confermati entro giovedì alle dodici.', pt: 'Precisamos dos dados confirmados até quinta às doze.' },
        { target: 'L’avvio del test dipende dalla consegna delle grafiche.', pt: 'O início do teste depende da entrega dos visuais.' },
        { target: 'Spezzare il lavoro in passi piccoli evita blocchi inutili.', pt: 'Quebrar o trabalho em passos pequenos evita travamentos inúteis.' }
      ],
      exercise: 'Defina três tarefas fictícias com responsável, data e prioridade.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Feedback direto e respeitoso',
      focus: 'Foque sempre no comportamento e na entrega observável, nunca em julgamento pessoal.',
      examples: [
        { target: 'La tua sintesi iniziale ha aiutato tutti a orientarsi.', pt: 'Sua síntese inicial ajudou todos a se orientarem.' },
        { target: 'Per la prossima revisione conviene anticipare i dati chiave.', pt: 'Para a próxima revisão convém antecipar os dados-chave.' },
        { target: 'Apprezzo molto la tua cura nei dettagli tecnici.', pt: 'Aprecio muito o seu cuidado nos detalhes técnicos.' },
        { target: 'Grazie del consiglio onesto, lo applico già oggi.', pt: 'Obrigado pelo conselho honesto, já aplico hoje.' },
        { target: 'Quale aspetto ritieni più urgente da rifinire ora?', pt: 'Qual aspecto você considera mais urgente refinar agora?' }
      ],
      exercise: 'Escreva um feedback equilibrado com um ponto positivo e um ajuste prático.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentar slides e indicadores',
      focus: 'Use transições limpas como "come mostra il grafico", "il dato principale" e "in sintesi".',
      examples: [
        { target: 'In questa slide osserviamo l’andamento semestrale.', pt: 'Neste slide observamos a evolução semestral.' },
        { target: 'Il dato principale è la riduzione del tempo medio di risposta.', pt: 'O dado principal é a redução do tempo médio de resposta.' },
        { target: 'Rispetto allo scorso trimestre siamo cresciuti del dodici per cento.', pt: 'Em relação ao trimestre passado crescemos doze por cento.' },
        { target: 'Questi numeri confermano la bontà della scelta iniziale.', pt: 'Esses números confirmam o acerto da escolha inicial.' },
        { target: 'In sintesi, consiglio di consolidare questo canale prima di espanderlo.', pt: 'Em resumo, aconselho consolidar este canal antes de expandi-lo.' }
      ],
      exercise: 'Apresente um resultado imaginário em três frases conectadas.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerramento e ata de reunião',
      focus: 'Finalize sempre com "verbale" ou "riepilogo" contendo decisões, responsáveis e próxima data.',
      examples: [
        { target: 'Prima di chiudere, ricapitoliamo rapidamente le azioni decise.', pt: 'Antes de fechar, vamos recapitular rapidamente as ações decididas.' },
        { target: 'Tu prepari la prima bozza e io verifico i costi.', pt: 'Você prepara o primeiro rascunho e eu verifico os custos.' },
        { target: 'Vi invio subito il riepilogo scritto sul canale comune.', pt: 'Envio logo o resumo escrito no canal comum.' },
        { target: 'Ci riaggiorniamo lunedì mattina per validare tutto.', pt: 'Nos atualizamos segunda de manhã para validar tudo.' },
        { target: 'Grazie mille per il confronto chiaro e concreto.', pt: 'Muito obrigado pela conversa clara e concreta.' }
      ],
      exercise: 'Escreva um resumo de encerramento com duas decisões e respectivos responsáveis.'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Negociar mudanças de escopo',
      focus: 'Proteja seu tempo usando "fuori dall’ambito concordato", "impatto sulle tempistiche" e "preventivo separato".',
      examples: [
        { target: 'Questa modifica rientra fuori dall’ambito iniziale concordato.', pt: 'Esta modificação está fora do escopo inicial combinado.' },
        { target: 'Possiamo aggiungerla spostando la consegna di cinque giorni.', pt: 'Podemos adicioná-la movendo a entrega em cinco dias.' },
        { target: 'Preparo volentieri un preventivo separato per questa parte.', pt: 'Preparo com prazer um orçamento separado para esta parte.' },
        { target: 'Meglio approvare per iscritto la variazione prima di procedere.', pt: 'Melhor aprovar por escrito a alteração antes de prosseguir.' },
        { target: 'Così garantiamo qualità elevata senza sorprese finali.', pt: 'Assim garantimos alta qualidade sem surpresas finais.' }
      ],
      exercise: 'Responda a um pedido extra oferecendo duas alternativas claras.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Assumir falhas e apresentar solução',
      focus: 'Reconheça com firmeza, entregue a correção imediata e explique o cuidado adotado dali em diante.',
      examples: [
        { target: 'Mi scuso per l’errore nella versione spedita ieri sera.', pt: 'Peço desculpas pelo erro na versão enviada ontem à noite.' },
        { target: 'Ho già sistemato la tabella e allego il file corretto.', pt: 'Já ajustei a tabela e anexo o arquivo correto.' },
        { target: 'Inserisco un doppio controllo prima di ogni consegna futura.', pt: 'Vou incluir uma dupla checagem antes de cada entrega futura.' },
        { target: 'Ci servono ventiquattro ore aggiuntive per verificare la stabilità.', pt: 'Precisamos de vinte e quatro horas adicionais para checar a estabilidade.' },
        { target: 'Grazie di averlo segnalato subito con tanta chiarezza.', pt: 'Obrigado por ter sinalizado logo com tanta clareza.' }
      ],
      exercise: 'Redija uma mensagem assumindo um erro e apresentando o plano corretivo.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Responder "mi parli di lei" com foco',
      focus: 'Combine presente profissional, resultado concreto anterior e alinhamento com a oportunidade atual.',
      examples: [
        { target: 'Oggi supporto aziende digitali nel migliorare la presenza online.', pt: 'Hoje apoio empresas digitais a melhorar a presença online.' },
        { target: 'Nel progetto precedente abbiamo aumentato le conversioni del trenta per cento.', pt: 'No projeto anterior aumentamos as conversões em trinta por cento.' },
        { target: 'Cerco una realtà in cui unire visione pratica e qualità esecutiva.', pt: 'Busco uma empresa onde unir visão prática e qualidade de execução.' },
        { target: 'Mi trovo a mio agio con team internazionali e ritmo agile.', pt: 'Sinto-me à vontade com equipes internacionais e ritmo ágil.' },
        { target: 'Mi motiva contribuire a una fase di crescita concreta.', pt: 'Motiva-me contribuir para uma fase de crescimento concreto.' }
      ],
      exercise: 'Grave uma apresentação de sessenta segundos para entrevistas em italiano.'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Mostrar resultados com números reais',
      focus: 'Use verbos concretos + métrica clara em vez de autoelogios genéricos.',
      examples: [
        { target: 'Ho ridotto i tempi di caricamento del sito del quarantacinque per cento.', pt: 'Reduzi os tempos de carregamento do site em quarenta e cinco por cento.' },
        { target: 'Abbiamo semplificato report che richiedevano otto ore settimanali.', pt: 'Simplificamos relatórios que exigiam oito horas semanais.' },
        { target: 'Ho seguito il lancio che ha portato quattrocento nuovi iscritti.', pt: 'Acompanhei o lançamento que trouxe quatrocentos novos inscritos.' },
        { target: 'Dopo il riordino del supporto i reclami si sono dimezzati.', pt: 'Após a reorganização do suporte as reclamações caíram pela metade.' },
        { target: 'Ho formato cinque colleghi junior prima dell’alta stagione.', pt: 'Treinei cinco colegas júnior antes da alta temporada.' }
      ],
      exercise: 'Reescreva duas realizações profissionais colocando números reais ou estimados.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Pontos fortes e áreas de evolução',
      focus: 'Mostre autoconhecimento: cite um ponto em melhoria acompanhado do método real que você usa hoje.',
      examples: [
        { target: 'Il mio punto di forza è rendere semplici temi tecnici complessi.', pt: 'Meu ponto forte é tornar simples temas técnicos complexos.' },
        { target: 'In passato accettavo troppe attività senza filtrare la priorità.', pt: 'No passado aceitava atividades demais sem filtrar prioridade.' },
        { target: 'Adesso pianifico blocchi di concentrazione chiari ogni mattina.', pt: 'Agora planejo blocos de concentração claros toda manhã.' },
        { target: 'Imparo velocemente quando posso confrontarmi con esempi concreti.', pt: 'Aprendo rápido quando posso me comparar com exemplos concretos.' },
        { target: 'Resto lucido anche davanti a scadenze particolarmente strette.', pt: 'Mantenho lucidez mesmo diante de prazos particularmente apertados.' }
      ],
      exercise: 'Formule sua resposta sobre um ponto forte e um ponto em evolução.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Perguntas inteligentes para o entrevistador',
      focus: 'Boas perguntas revelam maturidade estratégica e interesse genuíno no resultado.',
      examples: [
        { target: 'Come definireste il successo nei primi novanta giorni di lavoro?', pt: 'Como vocês definiriam sucesso nos primeiros noventa dias de trabalho?' },
        { target: 'Qual è la sfida principale che il team affronta oggi?', pt: 'Qual é o principal desafio que a equipe enfrenta hoje?' },
        { target: 'Come gestite la collaborazione asincrona tra sedi diverse?', pt: 'Como vocês gerenciam a colaboração assíncrona entre sedes diferentes?' },
        { target: 'Con quali strumenti monitorate avanzamenti e qualità?', pt: 'Com quais ferramentas acompanham avanços e qualidade?' },
        { target: 'Quali sono le prossime tappe del processo di selezione?', pt: 'Quais são as próximas etapas do processo seletivo?' }
      ],
      exercise: 'Selecione três perguntas e adapte para a sua área de atuação.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Falar de valores, honorários e formato',
      focus: 'Use "tariffa oraria", "compenso fisso a progetto", "fascia attesa" e "numero di revisioni incluse".',
      examples: [
        { target: 'La mia fascia si colloca su questo livello per progetti remoti.', pt: 'Minha faixa fica neste nível para projetos remotos.' },
        { target: 'Preferisco lavorare con compenso fisso basato sull’obiettivo.', pt: 'Prefiro trabalhar com valor fixo baseado no objetivo.' },
        { target: 'Il pacchetto include due giri completi di revisione.', pt: 'O pacote inclui duas rodadas completas de revisão.' },
        { target: 'Possiamo valutare uno sconto se l’accordo diventa trimestrale.', pt: 'Podemos avaliar um desconto se o acordo se tornar trimestral.' },
        { target: 'Accettate pagamenti in euro tramite bonifico o piattaforma estera?', pt: 'Vocês aceitam pagamentos em euro por transferência ou plataforma internacional?' }
      ],
      exercise: 'Treine dizer seu preço sem pedir desculpas nem acelerar a voz.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Abordar potenciais clientes na Itália',
      focus: 'Seja breve, personalizado e útil: destaque uma observação real antes de apresentar sua proposta.',
      examples: [
        { target: 'Ho visitato il nuovo e-commerce del vostro marchio e mi ha colpito molto.', pt: 'Visitei o novo e-commerce da marca de vocês e me impressionou muito.' },
        { target: 'Ho notato un margine concreto per semplificare il checkout mobile.', pt: 'Notei uma margem concreta para simplificar o checkout mobile.' },
        { target: 'Aiuto realtà indipendenti a trasformare visite in richieste qualificate.', pt: 'Ajudo empresas independentes a transformar visitas em pedidos qualificados.' },
        { target: 'Posso mandarvi due spunti rapidi senza impegno?', pt: 'Posso mandar duas ideias rápidas sem compromisso?' },
        { target: 'Quale referente dovrei contattare per condividere questa idea?', pt: 'Qual responsável eu deveria contatar para compartilhar esta ideia?' }
      ],
      exercise: 'Escreva uma mensagem curta de prospecção para uma empresa italiana real.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Reunião de briefing com cliente',
      focus: 'Mapeie objetivo, público, referências, orçamento e aprovador final antes de começar a executar.',
      examples: [
        { target: 'Quale risultato concreto considerate prioritario quest’anno?', pt: 'Qual resultado concreto vocês consideram prioritário este ano?' },
        { target: 'A quale tipo di cliente si rivolge principalmente il servizio?', pt: 'A qual tipo de cliente o serviço se dirige principalmente?' },
        { target: 'Avete già materiali grafici o linee guida da rispettare?', pt: 'Vocês já têm materiais visuais ou diretrizes a respeitar?' },
        { target: 'Qual è la finestra temporale ideale per il rilascio?', pt: 'Qual é a janela de tempo ideal para o lançamento?' },
        { target: 'Chi si occuperà dell’approvazione definitiva di ogni fase?', pt: 'Quem cuidará da aprovação definitiva de cada fase?' }
      ],
      exercise: 'Prepare cinco perguntas de diagnóstico para um novo cliente.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contratos, sinal e cobrança cordial',
      focus: 'Vocabulário essencial: "acconto" (sinal), "saldo", "scadenza fattura" e "gentile sollecito" (lembrete educado).',
      examples: [
        { target: 'Avviamo il lavoro al ricevimento del cinquanta per cento di acconto.', pt: 'Iniciamos o trabalho ao receber cinquenta por cento de sinal.' },
        { target: 'Il saldo finale si versa entro sette giorni dalla consegna.', pt: 'O saldo final é pago em até sete dias da entrega.' },
        { target: 'Ti invio un gentile sollecito per la fattura scaduta lunedì.', pt: 'Envio um lembrete cordial sobre a fatura vencida na segunda.' },
        { target: 'Confermami i dati fiscali completi per l’emissione regolare.', pt: 'Confirme os dados fiscais completos para a emissão regular.' },
        { target: 'I diritti di utilizzo passano al cliente al saldo completato.', pt: 'Os direitos de uso passam ao cliente com a quitação concluída.' }
      ],
      exercise: 'Redija um lembrete educado de pagamento em aberto sem soar agressivo.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Fuso horário e comunicação assíncrona',
      focus: 'Brasil e Itália têm diferença entre quatro e cinco horas conforme horário de verão; alinhe sempre o fuso.',
      examples: [
        { target: 'Tra Brasile e Italia ci sono quattro o cinque ore di differenza.', pt: 'Entre Brasil e Itália há quatro ou cinco horas de diferença.' },
        { target: 'Preferisco mandare un breve video esplicativo invece di un’altra call.', pt: 'Prefiro mandar um breve vídeo explicativo em vez de outra chamada.' },
        { target: 'Troverai tutto commentato in ordine domani mattina.', pt: 'Você encontrará tudo comentado em ordem amanhã de manhã.' },
        { target: 'La nostra fascia comune migliore è tra le due e le quattro italiane.', pt: 'Nossa melhor faixa comum é entre duas e quatro da Itália.' },
        { target: 'In questo modo lavoriamo in parallelo senza attese inutili.', pt: 'Desse modo trabalhamos em paralelo sem esperas inúteis.' }
      ],
      exercise: 'Explique a um cliente em Roma sua janela diária ideal para reuniões ao vivo.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Depoimentos e indicações pós-projeto',
      focus: 'Peça uma avaliação breve logo após o resultado positivo — é o melhor momento para gerar confiança futura.',
      examples: [
        { target: 'Sono molto contento del risultato che abbiamo raggiunto insieme.', pt: 'Estou muito contente com o resultado que alcançamos juntos.' },
        { target: 'Avresti due minuti per scrivere una breve recensione?', pt: 'Você teria dois minutos para escrever uma breve avaliação?' },
        { target: 'Se conosci altri studi con bisogni simili, presentami pure.', pt: 'Se conhecer outros estúdios com necessidades parecidas, pode me apresentar.' },
        { target: 'Il passaparola diretto resta sempre il canale più efficace.', pt: 'O boca a boca direto continua sendo sempre o canal mais eficaz.' },
        { target: 'Resto disponibile se vorrete ampliare il progetto in autunno.', pt: 'Fico disponível se quiserem ampliar o projeto no outono.' }
      ],
      exercise: 'Escreva uma mensagem pedindo depoimento após a conclusão de um serviço.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Conectores para opinar com elegância',
      focus: 'Varie além de "penso che": use "secondo me", "a dire il vero", "d’altra parte" e "tuttavia" (no entanto).',
      examples: [
        { target: 'Secondo me la chiarezza conta più della velocità pura.', pt: 'Na minha opinião a clareza conta mais que a velocidade pura.' },
        { target: 'A dire il vero mi aspettavo un impatto più rapido.', pt: 'Para dizer a verdade eu esperava um impacto mais rápido.' },
        { target: 'D’altra parte conviene valutare i costi di manutenzione.', pt: 'Por outro lado convém avaliar os custos de manutenção.' },
        { target: 'L’idea è brillante; tuttavia richiede risorse dedicate.', pt: 'A ideia é brilhante; contudo exige recursos dedicados.' },
        { target: 'Alla fine della fiera vince la soluzione più semplice.', pt: 'No fim das contas vence a solução mais simples.' }
      ],
      exercise: 'Escreva um pequeno parágrafo opinando sobre trabalho remoto com três conectores.'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Narrar no passado: passato prossimo vs imperfetto',
      focus: 'Use "passato prossimo" para fatos concluídos (ho scelto, sono andato) e "imperfetto" para cenário ou hábito antigo (lavoravo, pioveva).',
      examples: [
        { target: 'Mentre tornavo a casa, mi ha chiamato il direttore.', pt: 'Enquanto eu voltava para casa, o diretor me ligou.' },
        { target: 'Prima lavoravo in un piccolo ufficio vicino al porto.', pt: 'Antes eu trabalhava em um pequeno escritório perto do porto.' },
        { target: 'L’anno scorso ho deciso di cambiare completamente settore.', pt: 'No ano passado decidi mudar completamente de setor.' },
        { target: 'Quando sono arrivato in sala, tutti stavano già discutendo.', pt: 'Quando cheguei à sala, todos já estavam discutindo.' },
        { target: 'Quel pomeriggio nevicava piano ma siamo usciti lo stesso.', pt: 'Naquela tarde nevava devagar, mas saímos mesmo assim.' }
      ],
      exercise: 'Conte um episódio real combinando duas ações pontuais e duas descrições no passado.'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Partícula ci e ne na fala natural',
      focus: '"Ci" substitui lugar ou "a qualcosa"; "ne" substitui quantidade ou "di qualcosa" (ex.: "ne voglio due").',
      examples: [
        { target: 'A Firenze ci torno sempre con grande piacere.', pt: 'A Florença sempre volto com grande prazer.' },
        { target: 'Quante copie servono? Ne stampo subito dieci.', pt: 'Quantas cópias precisam? Imprimo dez agora.' },
        { target: 'Non ci penso proprio ad abbandonare adesso.', pt: 'Nem penso em desistir agora.' },
        { target: 'Di questo argomento ne parliamo domani mattina.', pt: 'Sobre esse assunto falamos amanhã de manhã.' },
        { target: 'Quanto tempo ci metti per arrivare in centro?', pt: 'Quanto tempo você leva para chegar ao centro?' }
      ],
      exercise: 'Crie duas frases com "ci" e duas com "ne" sobre sua rotina.'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Congiuntivo essencial em opiniões e dúvidas',
      focus: 'Após "penso che", "credo che", "spero che" e "bisogna che", o italiano elegante usa o subjuntivo (congiuntivo).',
      examples: [
        { target: 'Credo che questa proposta sia davvero equilibrata.', pt: 'Acredito que esta proposta seja realmente equilibrada.' },
        { target: 'Spero che tu possa riposare bene nel weekend.', pt: 'Espero que você possa descansar bem no fim de semana.' },
        { target: 'Bisogna che controlliamo gli ultimi numeri insieme.', pt: 'É preciso que chequemos os últimos números juntos.' },
        { target: 'Non penso che abbiano ancora ricevuto il pacco.', pt: 'Não acho que eles já tenham recebido o pacote.' },
        { target: 'È fondamentale che il messaggio resti limpido per tutti.', pt: 'É fundamental que a mensagem permaneça clara para todos.' }
      ],
      exercise: 'Complete: "Credo che...", "Spero che..." e "È importante che...".'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses e pedidos com condizionale',
      focus: 'Use "vorrei", "potrei", "farei" e "se avessi..., farei..." para negociar com classe.',
      examples: [
        { target: 'Se avessi più tempo, imparerei anche a suonare il piano.', pt: 'Se eu tivesse mais tempo, aprenderia também a tocar piano.' },
        { target: 'Al tuo posto accetterei almeno un primo colloquio conoscitivo.', pt: 'No seu lugar aceitaria ao menos uma primeira entrevista exploratória.' },
        { target: 'Sarebbe utile avere un riassunto prima della votazione.', pt: 'Seria útil ter um resumo antes da votação.' },
        { target: 'Se partissimo prima, eviteremmo completamente la coda.', pt: 'Se saíssemos antes, evitaríamos completamente a fila.' },
        { target: 'Io darei precedenza ai clienti più fedeli.', pt: 'Eu daria preferência aos clientes mais fiéis.' }
      ],
      exercise: 'Escreva três frases hipotéticas começando com "Se avessi..." ou "Al tuo posto...".'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressões idiomáticas italianas vivas',
      focus: 'Use expressões reais: "fare due passi" (dar uma caminhada), "andare sul sicuro" e "dare una mano" (ajudar).',
      examples: [
        { target: 'Usciamo a fare due passi per schiarirci le idee.', pt: 'Vamos sair para dar uma volta e clarear as ideias.' },
        { target: 'Se ti serve aiuto, ti do una mano volentieri.', pt: 'Se precisar de ajuda, te dou uma força com prazer.' },
        { target: 'Con quel fornitore vai sul sicuro ogni volta.', pt: 'Com aquele fornecedor você vai no certo toda vez.' },
        { target: 'Alla buon’ora, finalmente il documento si è caricato!', pt: 'Até que enfim, finalmente o documento carregou!' },
        { target: 'Non vedo l’ora di provare quel ristorante nuovo.', pt: 'Mal posso esperar para experimentar aquele restaurante novo.' }
      ],
      exercise: 'Encaixe três dessas expressões em situações reais do seu dia.'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Debater ideias atuais com equilíbrio',
      focus: 'Apresente prós, contras e conclusão com "vantaggio", "limite", "eppure" e "nel lungo periodo".',
      examples: [
        { target: 'Il lavoro ibrido dona libertà; eppure chiede grande disciplina.', pt: 'O trabalho híbrido dá liberdade; porém exige grande disciplina.' },
        { target: 'Un vantaggio evidente è azzerare le ore perse nel traffico.', pt: 'Uma vantagem evidente é zerar as horas perdidas no trânsito.' },
        { target: 'Nel lungo periodo la formazione costante fa davvero differenza.', pt: 'No longo prazo a formação constante faz realmente diferença.' },
        { target: 'Non ogni innovazione risolve automaticamente i vecchi problemi.', pt: 'Nem toda inovação resolve automaticamente os velhos problemas.' },
        { target: 'La vera sfida consiste nel mantenere un equilibrio sano.', pt: 'O verdadeiro desafio consiste em manter um equilíbrio saudável.' }
      ],
      exercise: 'Grave um áudio de um minuto defendendo uma opinião com vantagem, risco e síntese.'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Variações regionais e sotaques da Itália',
      focus: 'Do norte ao sul, pequenas palavras mudam; manter um italiano padrão claro garante compreensão em qualquer região.',
      examples: [
        { target: 'Tra Milano, Roma e Napoli cambiano cadenza ed espressioni.', pt: 'Entre Milão, Roma e Nápoles mudam cadência e expressões.' },
        { target: 'Al nord usano spesso la forma "adesso" invece di "mo".', pt: 'No norte usam frequentemente "adesso" em vez de "mo".' },
        { target: 'L’italiano standard ti permette di lavorare ovunque nel Paese.', pt: 'O italiano padrão permite trabalhar em qualquer lugar do país.' },
        { target: 'Ascoltare voci diverse allena l’orecchio in modo rapido.', pt: 'Ouvir vozes diferentes treina o ouvido rapidamente.' },
        { target: 'Ogni regione custodisce ricette e modi di dire affascinanti.', pt: 'Cada região guarda receitas e expressões fascinantes.' }
      ],
      exercise: 'Pesquise ou lembre de duas expressões regionais italianas e compare com a forma padrão.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Falar de livros, cinema e música italiana',
      focus: 'Conversas culturais criam laços rápidos: use "trama", "regista", "colonna sonora" e "mi ha lasciato un bel ricordo".',
      examples: [
        { target: 'Ho visto un film italiano con una trama davvero avvincente.', pt: 'Vi um filme italiano com uma trama realmente envolvente.' },
        { target: 'Quel regista racconta la vita quotidiana con grande ironia.', pt: 'Aquele diretor conta a vida cotidiana com grande ironia.' },
        { target: 'La colonna sonora accompagna perfettamente ogni scena.', pt: 'A trilha sonora acompanha perfeitamente cada cena.' },
        { target: 'Ti consiglio questo romanzo breve prima del viaggio.', pt: 'Recomendo este romance curto antes da viagem.' },
        { target: 'Leggere racconti moderni arricchisce il lessico senza fatica.', pt: 'Ler contos modernos enriquece o vocabulário sem esforço.' }
      ],
      exercise: 'Recomende um filme ou livro em três frases sem revelar o final.'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Plano prático de fluência contínua',
      focus: 'Fluência real nasce de contato diário, escuta ativa e coragem de conversar antes de sentir perfeição absoluta.',
      examples: [
        { target: 'Oggi riesco a gestire una riunione intera in italiano.', pt: 'Hoje consigo conduzir uma reunião inteira em italiano.' },
        { target: 'Tengo viva la pratica con brevi conversazioni settimanali.', pt: 'Mantenho a prática viva com breves conversas semanais.' },
        { target: 'Ogni dubbio incontrato diventa lo spunto perfetto per domani.', pt: 'Cada dúvida encontrada vira o gancho perfeito para amanhã.' },
        { target: 'Ho imparato ad apprezzare la musicalità di questa lingua.', pt: 'Aprendi a apreciar a musicalidade desta língua.' },
        { target: 'L’italiano ora mi collega a nuove persone e progetti concreti.', pt: 'O italiano agora me conecta a novas pessoas e projetos concretos.' }
      ],
      exercise: 'Escreva seu plano de manutenção do italiano para os próximos noventa dias.'
    }
  ]
};
