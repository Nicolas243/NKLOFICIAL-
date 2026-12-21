export default {
  slug: 'russo',
  name: 'Russo',
  nativeName: 'Русский',
  title: 'Russo para ganhar possibilidades',
  audio: 'russian',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia rápido do alfabeto cirílico e da pronúncia russa',
    intro: 'O alfabeto cirílico tem 33 letras e pode ser dominado em poucas horas quando você o divide em três grupos. O russo não usa artigos (o, a, um) e mostra a função das palavras pelas terminações dos seis casos gramaticais.',
    points: [
      {
        label: 'Grupo 1: letras iguais às do português',
        example: 'А (a), Е (iê), К (k), М (m), О (o), Т (t)',
        tip: 'Seis letras têm formato e som praticamente idênticos ao que você já conhece. Só com elas e os falsos amigos você já lê palavras inteiras como "мама", "дом" e "там".'
      },
      {
        label: 'Grupo 2: falsos amigos (mesmo formato, outro som)',
        example: 'В (v), Н (n), Р (r vibrante), С (s), У (u), Х (kh)',
        tip: 'Este é o truque mais rápido para destravar a leitura: ресторан lê-se "restorán" (não "pectopah"), e нет lê-se "niét" (não "het").'
      },
      {
        label: 'Grupo 3: letras realmente novas',
        example: 'Б (b), Г (g), Д (d), Ж (j), З (z), И (i), Й (i curto), Л (l), П (p), Ф (f), Ц (ts), Ч (tch), Ш (ch duro), Щ (ch suave), Ы (i gutural), Э (é), Ю (iu), Я (ia)',
        tip: 'Treine primeiro em placas e nomes de cidades: Москва (Moskvá), Санкт-Петербург (Sankt-Peterbúrg), метро (metró).'
      },
      {
        label: 'Sinais Ь (brando) e Ъ (duro)',
        example: 'мать (mat - t suave), день (dien - n suave), объект (abiékt)',
        tip: 'Eles não têm som próprio: Ь suaviza a consoante anterior (como um toque de "i" escondido) e Ъ cria uma pequena pausa entre prefixo e vogal.'
      },
      {
        label: 'Vogais átonas (redução vocálica)',
        example: 'хорошо -> "kharachó" | молоко -> "malakó"',
        tip: 'Em russo, o "О" sem acento tônico soa próximo de um "a" curto e relaxado. Por isso nesta trilha a sílaba forte aparece marcada com acento na transliteração.'
      },
      {
        label: 'Sem artigos e verbo "ser" omitido no presente',
        example: 'Я инженер. (Ia injeniér. = Eu [sou] engenheiro.)',
        tip: 'No presente, não existe palavra para "é", "sou" ou "está". No passado e no futuro o verbo быть volta a aparecer (был / буду).'
      },
      {
        label: 'Os 6 casos gramaticais aprendidos no contexto',
        example: 'Я живу в Бразилии. (prepositivo) | Я люблю кофе. (acusativo)',
        tip: 'Não tente decorar tabelas gigantes no dia 1. Memorize frases úteis inteiras e perceba aos poucos o padrão das terminações em cada situação.'
      }
    ]
  },
  dialogues: [
    {
      title: 'Primeiro contato em um café de Moscou',
      context: 'Pedindo café, chá e sobremesa com educação e conferindo pagamento com cartão.',
      lines: [
        { speaker: 'Barista', target: 'Добрый день! Что вы будете заказывать?', translit: 'Dóbryi dién! Chtó vy búdete zakázyvat?', pt: 'Boa tarde! O que você vai pedir?' },
        { speaker: 'Cliente', target: 'Здравствуйте. Мне, пожалуйста, один капучино и зелёный чай.', translit: 'Zdrávstvuite. Mnié, pajáluista, adín kaputchíno i zeliónyi tchái.', pt: 'Olá. Para mim, por favor, um cappuccino e um chá verde.' },
        { speaker: 'Barista', target: 'Какой объём кофе вам нужен: средний или большой?', translit: 'Kakói abióm kófe vam nújen: srédnii íli balchói?', pt: 'Qual tamanho de café você quer: médio ou grande?' },
        { speaker: 'Cliente', target: 'Средний, без сахара, если можно.', translit: 'Srédnii, bes sákhara, iésli mójno.', pt: 'Médio, sem açúcar, se possível.' },
        { speaker: 'Barista', target: 'Отлично. Желаете свежую выпечку к напиткам?', translit: 'Atlítchno. Jeláiete svéjuiu výpetchku k napítkam?', pt: 'Ótimo. Deseja um pão doce fresco para acompanhar as bebidas?' },
        { speaker: 'Cliente', target: 'Да, возьму один круассан. Можно оплатить картой?', translit: 'Da, vazmú adín kruassán. Mójno aplatít kártoi?', pt: 'Sim, vou levar um croissant. Posso pagar com cartão?' },
        { speaker: 'Barista', target: 'Конечно, прикладывайте карту здесь. Приятного дня!', translit: 'Kaniéchno, prikládyvaite kártu zdés. Priiátnova dniá!', pt: 'Claro, aproxime o cartão aqui. Tenha um ótimo dia!' }
      ]
    },
    {
      title: 'Check-in em um hotel',
      context: 'Confirmando reserva, passaporte, café da manhã e senha do Wi-Fi.',
      lines: [
        { speaker: 'Hóspede', target: 'Добрый вечер. У меня забронирован номер на имя Лукас Силва.', translit: 'Dóbryi vétcher. U meniá zabranírovan nómer na ímia Lúkas Sílva.', pt: 'Boa noite. Tenho um quarto reservado no nome de Lucas Silva.' },
        { speaker: 'Recepcionista', target: 'Добро пожаловать! Покажите, пожалуйста, ваш паспорт.', translit: 'Dabró pajálovat! Pakajíte, pajáluista, vach pásport.', pt: 'Seja bem-vindo! Mostre o seu passaporte, por favor.' },
        { speaker: 'Hóspede', target: 'Вот он. Во сколько начинается завтрак?', translit: 'Vot on. Va skólko natchináetsia závtrak?', pt: 'Aqui está. A que horas começa o café da manhã?' },
        { speaker: 'Recepcionista', target: 'Завтрак проходит с семи до десяти утра на первом этаже.', translit: 'Závtrak prakhódit s semí da desiatí utrá na pérvom etajé.', pt: 'O café da manhã acontece das sete às dez da manhã no primeiro andar.' },
        { speaker: 'Hóspede', target: 'Подскажите, какой пароль от вай-фая?', translit: 'Padskajíte, kakói paról at vai-fáia?', pt: 'Pode me informar qual é a senha do Wi-Fi?' },
        { speaker: 'Recepcionista', target: 'Он указан на конверте с ключом. Ваш номер — триста двенадцать.', translit: 'On ukázan na kanvérte s kliutchóm. Vach nómer — trísta dvenádtsat.', pt: 'Ela está indicada no envelope com a chave. Seu quarto é o trezentos e doze.' },
        { speaker: 'Hóspede', target: 'Большое спасибо за помощь!', translit: 'Balchóie spasíba za pómach!', pt: 'Muito obrigado pela ajuda!' }
      ]
    },
    {
      title: 'Reunião rápida de alinhamento online',
      context: 'Conferindo prazo de relatório, revisão de arquivos e chamada com o cliente.',
      lines: [
        { speaker: 'Elena', target: 'Привет, Андрей! У тебя есть пять минут обсудить проект?', translit: 'Privét, Andréi! U tebiá iést piat minút absudít proiékt?', pt: 'Oi, Andrei! Você tem cinco minutos para discutir o projeto?' },
        { speaker: 'Andrei', target: 'Да, конечно. Я как раз закончил проверку таблицы.', translit: 'Da, kaniéchno. Ia kak raz zakóntchil pravérku tablítsy.', pt: 'Sim, claro. Acabei de terminar a revisão da planilha.' },
        { speaker: 'Elena', target: 'Супер. Когда мы сможем отправить финальную версию клиенту?', translit: 'Súper. Kagda my smójem atprávit finálnuiu vérsiiu kliéntu?', pt: 'Ótimo. Quando poderemos enviar a versão final ao cliente?' },
        { speaker: 'Andrei', target: 'Я загружу все файлы в общую папку до четырёх часов.', translit: 'Ia zagrujú vse fáily v óbchuiu pápku da tchetyriókh tchasóv.', pt: 'Vou subir todos os arquivos na pasta compartilhada até as quatro horas.' },
        { speaker: 'Elena', target: 'Есть ли вопросы, которые нужно уточнить заранее?', translit: 'Iést li vaprósy, katóryie nújno utatchnít zaráneie?', pt: 'Há alguma dúvida que precisamos esclarecer antes?' },
        { speaker: 'Andrei', target: 'Только одна: включаем ли мы прогноз на следующий квартал?', translit: 'Tólko adná: vkliutcháem li my pragnóz na sléduiuchii kvartál?', pt: 'Apenas uma: vamos incluir a previsão para o próximo trimestre?' },
        { speaker: 'Elena', target: 'Да, добавь короткий слайд. Спасибо за внимательность!', translit: 'Da, dabáv karótkii sláid. Spasíba za vnimátelnost!', pt: 'Sim, adicione um slide curto. Obrigada pela atenção!' }
      ]
    },
    {
      title: 'Entrevista inicial para vaga remota',
      context: 'Apresentando experiência, rotina com equipes remotas e nível de russo.',
      lines: [
        { speaker: 'Recrutadora', target: 'Рада познакомиться. Расскажите, пожалуйста, немного о своём опыте.', translit: 'Ráda paznakómitsia. Rasskajíte, pajáluista, nemnógo a svaóm ópyte.', pt: 'Prazer em conhecê-lo. Conte um pouco sobre a sua experiência, por favor.' },
        { speaker: 'Candidata', target: 'Я работаю аналитиком четыре года и веду международные проекты.', translit: 'Ia rabótaiu analítikom tchetýre góda i vedú mejdunaródnyie proiékty.', pt: 'Trabalho como analista há quatro anos e conduzo projetos internacionais.' },
        { speaker: 'Recrutadora', target: 'Почему вам интересна именно эта позиция?', translit: 'Patchemú vam interésna ímenno éta pazítsiia?', pt: 'Por que exatamente esta posição interessa a você?' },
        { speaker: 'Candidata', target: 'Мне близки ваши задачи и понятный формат удалённой работы.', translit: 'Mnié blizkí váchi zadátchi i paniátnyi farmát udaliónnoi rabóty.', pt: 'Eu me identifico com os seus desafios e com o formato claro de trabalho remoto.' },
        { speaker: 'Recrutadora', target: 'Как вы оцениваете свой уровень русского языка?', translit: 'Kak vy atsénivaete svói úroven rússkova iazyká?', pt: 'Como você avalia seu nível de russo?' },
        { speaker: 'Candidata', target: 'Я уверенно читаю рабочую переписку и регулярно практикую речь.', translit: 'Ia uvérenno tchitáiu rabótchuiu perepísku i reguliárno praktikúiu rietch.', pt: 'Leio correspondência de trabalho com segurança e pratico fala regularmente.' },
        { speaker: 'Recrutadora', target: 'Отлично, мы вернёмся с ответом до конца недели.', translit: 'Atlítchno, my verniómsia s atvétom da kantsá nedéli.', pt: 'Ótimo, voltaremos com uma resposta até o final da semana.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional de apresentação',
      target: 'Тема: Сотрудничество по направлению [Área/Projeto]\n\nЗдравствуйте, [Nome]!\n\nБлагодарю вас за продуктивный разговор вчера. Как мы договорились, во вложении отправляю краткое описание моих прошлых проектов и предложение по следующим шагам.\n\nБуду рад обсудить детали и ответить на ваши вопросы в удобное время.\n\nС уважением,\n[Seu Nome]',
      translit: 'Téma: Satrúdnitchestvo pa napravléniu [Área/Projeto]\n\nZdrávstvuite, [Nome]!\n\nBlagadáriu vas za praduktívnyi razgavór vtcherá. Kak my dagavarílis, va vlajénii atpravliáiu krátkoie apísanie maíkh próchlykh proiéktov i predlajénie pa sléduiuchim chagám.\n\nBúdu rad absudít detáli i atvétit na váchi vaprósy v udóbnoie vrémia.\n\nS uvajéniem,\n[Seu Nome]',
      pt: 'Assunto: Colaboração na área de [Área/Projeto]\n\nOlá, [Nome]!\n\nAgradeço pela conversa produtiva de ontem. Conforme combinamos, envio em anexo um breve resumo dos meus projetos anteriores e uma proposta para os próximos passos.\n\nTerei prazer em discutir detalhes e responder às suas dúvidas em um horário conveniente.\n\nAtenciosamente,\n[Seu Nome]'
    },
    {
      title: 'Mensagem rápida para reagendar reunião',
      target: 'Добрый день, [Nome]!\n\nК сожалению, сегодня после обеда у меня возникла срочная задача. Можем ли мы перенести нашу встречу с 15:00 на завтра на 11:00?\n\nЕсли это время не подходит, предложите, пожалуйста, два удобных варианта. Спасибо за понимание!\n\nВсего доброго,\n[Seu Nome]',
      translit: 'Dóbryi dién, [Nome]!\n\nK sajaléniu, sevódnia pósle abiéda u meniá vazníkla sróchnaia zadátcha. Mójem li my perenestí náchu vstrétchu s 15:00 na závtra na 11:00?\n\nIésli éto vrémia ne padkhódit, predlajíte, pajáluista, dva udóbnykh variánta. Spasíba za panimánie!\n\nVsevó dóbrova,\n[Seu Nome]',
      pt: 'Boa tarde, [Nome]!\n\nInfelizmente surgiu uma tarefa urgente para mim hoje após o almoço. Podemos transferir nossa reunião das 15h00 para amanhã às 11h00?\n\nSe esse horário não funcionar, sugira duas alternativas convenientes, por favor. Obrigado pela compreensão!\n\nTudo de bom,\n[Seu Nome]'
    },
    {
      title: 'Pedido de orçamento ou informações de serviço',
      target: 'Здравствуйте!\n\nМеня интересует ваше предложение по [Serviço/Produto]. Подскажите, пожалуйста, итоговую стоимость и ориентировочные сроки выполнения.\n\nБуду признателен за быстрый ответ.\n\nС наилучшими пожеланиями,\n[Seu Nome]',
      translit: 'Zdrávstvuite!\n\nMeniá interesúet váche predlajénie pa [Serviço/Produto]. Padskajíte, pajáluista, itógovuiu stóimost i arientiróvotchnyie sróki vypalnénia.\n\nBúdu priznátelen za býstryi atvét.\n\nS nailútchchimi pojelániami,\n[Seu Nome]',
      pt: 'Olá!\n\nTenho interesse na sua oferta de [Serviço/Produto]. Poderia informar, por favor, o valor total e o prazo estimado de execução?\n\nAgradeço pelo retorno rápido.\n\nCom os melhores cumprimentos,\n[Seu Nome]'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Saudações formais e informais',
      focus: 'Use "Здравствуйте" para desconhecidos e trabalho, e "Привет" apenas com amigos e colegas próximos. Note que "в" inicial em Здравствуйте não se pronuncia.',
      examples: [
        { target: 'Доброе утро, как ваши дела?', translit: 'Dóbroie útro, kak váchi delá?', pt: 'Bom dia, como vão as coisas?' },
        { target: 'Добрый день, рад вас видеть.', translit: 'Dóbryi dién, rad vas vídet.', pt: 'Boa tarde, fico feliz em ver você.' },
        { target: 'Добрый вечер, проходите внутрь.', translit: 'Dóbryi vétcher, prakhadíte vnútr.', pt: 'Boa noite, fique à vontade para entrar.' },
        { target: 'Привет, давно не виделись!', translit: 'Privét, davnó ne vídelis!', pt: 'Oi, faz tempo que não nos vemos!' },
        { target: 'Здравствуйте, можно задать вопрос?', translit: 'Zdrávstvuite, mójno zadát vaprós?', pt: 'Olá, posso fazer uma pergunta?' }
      ],
      exercise: 'Fale em voz alta as três saudações por horário e uma versão informal para um amigo.'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Apresentando nome e origem',
      focus: 'Para dizer seu nome em russo, usa-se "Меня зовут..." (literalmente "me chamam..."). Não existe verbo "ser" no presente.',
      examples: [
        { target: 'Меня зовут Диего, я из Бразилии.', translit: 'Meniá zavút Diégo, ia iz Brazílii.', pt: 'Meu nome é Diego, sou do Brasil.' },
        { target: 'Как вас зовут?', translit: 'Kak vas zavút?', pt: 'Como o senhor ou a senhora se chama?' },
        { target: 'Очень приятно познакомиться с вами.', translit: 'Ótchen priiátno paznakómitsia s vámi.', pt: 'Muito prazer em conhecer você.' },
        { target: 'Это моя коллега Ольга из Казани.', translit: 'Éto maiá kaléga Ólga iz Kazáni.', pt: 'Esta é minha colega Olga de Kazan.' },
        { target: 'Сейчас я живу в Сан-Паулу.', translit: 'Seitchás ia jivú v San-Páulu.', pt: 'Atualmente eu moro em São Paulo.' }
      ],
      exercise: 'Escreva em cirílico duas frases dizendo seu nome, país de origem e cidade atual.'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Falsos amigos do cirílico: В, Н, Р, С, У, Х',
      focus: 'Treine a leitura imediata de palavras parecidas com o português onde as letras mudam de som: Р=r, Н=n, С=s, В=v, У=u, Х=kh.',
      examples: [
        { target: 'В этом ресторане вкусный суп.', translit: 'V étom restoráne vkúsnyi sup.', pt: 'Neste restaurante a sopa é gostosa.' },
        { target: 'Наш университет находится рядом с метро.', translit: 'Nach universitiét nakhóditsia riádom s metró.', pt: 'Nossa universidade fica perto do metrô.' },
        { target: 'Сегодня хороший курс доллара.', translit: 'Sevódnia kharóchii kurs dóllara.', pt: 'Hoje a cotação do dólar está boa.' },
        { target: 'На столе стоит стакан воды.', translit: 'Na stalé staít stakán vadý.', pt: 'Sobre a mesa há um copo de água.' },
        { target: 'У него есть паспорт и билет.', translit: 'U nevó iést pásport i bilét.', pt: 'Ele tem passaporte e bilhete.' }
      ],
      exercise: 'Leia cada uma das cinco frases tampando a transliteração para treinar os falsos amigos.'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Novas consoantes: Ж, Ш, Щ, Ч e Ц',
      focus: 'Domine as consoantes chiantes do russo: Ж soa como "j", Ш é "ch" duro, Щ é "ch" longo e suave, Ч é "tch" e Ц é "ts".',
      examples: [
        { target: 'Чашка горячего чая согревает быстро.', translit: 'Tcháchka gariátcheva tcháia sagreváet býstro.', pt: 'Uma xícara de chá quente aquece rápido.' },
        { target: 'Эта женщина живёт в центре города.', translit: 'Éta jénchina jiviót v tséntre górada.', pt: 'Esta mulher mora no centro da cidade.' },
        { target: 'В шкафу лежат чистые полотенца.', translit: 'V chkafú leját tchístyie palaténtsa.', pt: 'No armário estão toalhas limpas.' },
        { target: 'Нам нужны свежие овощи для салата.', translit: 'Nam nujný svéjie óvochi dlia saláta.', pt: 'Precisamos de legumes frescos para a salada.' },
        { target: 'Мой товарищ часто слушает джаз.', translit: 'Mói tavárich tchásto slúchaet djaz.', pt: 'Meu amigo ouve jazz com frequência.' }
      ],
      exercise: 'Repita em voz alta "чай" (tchái), "шапка" (chápka), "журнал" (jurnál) e "цена" (tsená) sentindo a posição da língua.'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Pronomes pessoais e ты versus вы',
      focus: '"вы" serve tanto para "vocês" no plural quanto para tratamento educado no singular. Com desconhecidos, use sempre "вы".',
      examples: [
        { target: 'Вы говорите по-русски?', translit: 'Vy gavaríte pa-rússki?', pt: 'Você fala russo?' },
        { target: 'Ты работаешь здесь каждый день?', translit: 'Ty rabótaech zdés kájdyi dién?', pt: 'Você trabalha aqui todo dia?' },
        { target: 'Мы изучаем новые слова по утрам.', translit: 'My izutcháem nóvyie slavá pa utrám.', pt: 'Nós estudamos palavras novas de manhã.' },
        { target: 'Они живут недалеко от парка.', translit: 'Aní jivút nedalekó at párka.', pt: 'Eles moram perto do parque.' },
        { target: 'Он инженер, а она дизайнер.', translit: 'On injeniér, a aná dizáiner.', pt: 'Ele é engenheiro e ela é designer.' }
      ],
      exercise: 'Converta a pergunta "Ты знаешь адрес?" para a forma educada com "вы".'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Gênero dos substantivos pelas terminações',
      focus: 'No russo quase sempre dá para adivinhar o gênero pela última letra: consoante = masculino, -а/-я = feminino, -о/-е = neutro.',
      examples: [
        { target: 'Этот телефон совсем новый.', translit: 'Étot telefón savsém nóvyi.', pt: 'Este telefone é bem novo.' },
        { target: 'Эта книга очень полезная.', translit: 'Éta kníga ótchen paléznaia.', pt: 'Este livro é muito útil.' },
        { target: 'Это окно выходит во двор.', translit: 'Éto aknó vykhódit va dvor.', pt: 'Esta janela dá para o pátio.' },
        { target: 'Большая сумка стоит у двери.', translit: 'Balcháia súmka staít u dverí.', pt: 'A bolsa grande está perto da porta.' },
        { target: 'Моё письмо уже отправлено.', translit: 'Maió pismó ujé atprávleno.', pt: 'Minha carta já foi enviada.' }
      ],
      exercise: 'Classifique seis palavras russas novas em masculino, feminino ou neutro apenas pela letra final.'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Números de 0 a 100 no dia a dia',
      focus: 'Pratique números essenciais para preços, telefones, andares e idades. Note que 40 (сорок) e 90 (девяносто) fogem do padrão.',
      examples: [
        { target: 'Мне двадцать восемь лет.', translit: 'Mnié dvádtsat vósem let.', pt: 'Eu tenho vinte e oito anos.' },
        { target: 'Билет стоит пятьдесят рублей.', translit: 'Bilét staít piatdesiát rubléi.', pt: 'O bilhete custa cinquenta rublos.' },
        { target: 'В комнате двенадцать стульев.', translit: 'V kómnate dvenádtsat stúliev.', pt: 'Na sala há doze cadeiras.' },
        { target: 'Автобус приедет через сорок минут.', translit: 'Avtóbus priiédet tcheréz sórok minút.', pt: 'O ônibus chega em quarenta minutos.' },
        { target: 'Мой офис на девяносто втором месте в списке.', translit: 'Mói ófis na devianósto vtaróm méste v spíske.', pt: 'Meu escritório é o nonagésimo segundo da lista.' }
      ],
      exercise: 'Diga em voz alta sua idade, o número da sua casa e três números entre 20 e 99.'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Perguntas básicas e entonação russa',
      focus: 'Em perguntas de sim/não não existe verbo auxiliar nem mudança de ordem: você apenas sobe fortemente o tom na palavra-chave.',
      examples: [
        { target: 'Кто этот мужчина у входа?', translit: 'Kto étot mujtchína u vkhóda?', pt: 'Quem é este homem na entrada?' },
        { target: 'Где находится ближайшая аптека?', translit: 'Gdié nakhóditsia blijáichaia aptéka?', pt: 'Onde fica a farmácia mais próxima?' },
        { target: 'Когда открывается магазин?', translit: 'Kagda atkryváetsia magazín?', pt: 'Quando a loja abre?' },
        { target: 'Почему вы выбрали именно этот курс?', translit: 'Patchemú vy výbrali ímenno étot kurs?', pt: 'Por que você escolheu exatamente este curso?' },
        { target: 'Здесь свободно?', translit: 'Zdés svabódno?', pt: 'Aqui está livre?' }
      ],
      exercise: 'Pratique transformar "Это ваш ноутбук." em pergunta mudando apenas a entonação.'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Cortesia, pedidos e "não entendi"',
      focus: 'Memorize frases de resgate para conversas reais: repetir mais devagar, pedir ajuda e agradecer com naturalidade.',
      examples: [
        { target: 'Извините, я не расслышал эту фразу.', translit: 'Izviníte, ia ne rasslýshal étu frázu.', pt: 'Desculpe, eu não ouvi bem essa frase.' },
        { target: 'Повторите, пожалуйста, немного медленнее.', translit: 'Pavtaríte, pajáluista, nemnógo médlenneie.', pt: 'Repita, por favor, um pouco mais devagar.' },
        { target: 'Спасибо за терпение и помощь.', translit: 'Spasíba za terpénie i pómach.', pt: 'Obrigado pela paciência e ajuda.' },
        { target: 'Не за что, обращайтесь в любое время.', translit: 'Nié za chto, abracháites v liubóie vrémia.', pt: 'De nada, conte comigo a qualquer hora.' },
        { target: 'Как сказать это слово по-русски?', translit: 'Kak skazát éto slóvo pa-rússki?', pt: 'Como se diz esta palavra em russo?' }
      ],
      exercise: 'Grave um áudio pedindo a alguém para falar mais devagar e agradecer em seguida.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Cirílico, Sons e Primeiros Contatos',
      title: 'Negação com не e despedidas naturais',
      focus: 'Coloque "не" diretamente antes da palavra que deseja negar. Para encerrar conversas, use "До свидания" (formal) ou "Пока" (amigos).',
      examples: [
        { target: 'Я ещё не говорю свободно.', translit: 'Ia iechió ne gavariú svabódno.', pt: 'Eu ainda não falo fluentemente.' },
        { target: 'Сегодня я не занят вечером.', translit: 'Sevódnia ia ne zániat vétcherom.', pt: 'Hoje eu não estou ocupado à noite.' },
        { target: 'До свидания, хорошего дня!', translit: 'Da svidánia, kharócheva dniá!', pt: 'Até logo, tenha um bom dia!' },
        { target: 'До завтра, созвонимся утром.', translit: 'Da závtra, sazvanímsia útrom.', pt: 'Até amanhã, nos falamos de manhã.' },
        { target: 'Пока, напиши, как доберёшься!', translit: 'Paká, napichí, kak daberióchsia!', pt: 'Tchau, me mande mensagem quando chegar!' }
      ],
      exercise: 'Escreva uma frase negando algo com "не" e duas despedidas (formal e informal).'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Rotina da manhã e verbos reflexivos (-ся)',
      focus: 'Muitos verbos de cuidado pessoal terminam em -ся/-сь (просыпаться = acordar, умываться = lavar o rosto, одеваться = vestir-se).',
      examples: [
        { target: 'В будни я просыпаюсь в шесть утра.', translit: 'V búdni ia prasypáius v chest utrá.', pt: 'Nos dias úteis eu acordo às seis da manhã.' },
        { target: 'Я быстро принимаю душ и одеваюсь.', translit: 'Ia býstro prinimáiu duch i adeváius.', pt: 'Eu tomo banho rápido e me visto.' },
        { target: 'Каждое утро я варю себе чёрный кофе.', translit: 'Kájdoie útro ia variú sebié tchórnyi kófe.', pt: 'Toda manhã eu preparo café preto para mim.' },
        { target: 'Перед выходом я проверяю ключи и телефон.', translit: 'Péred výkhodom ia praveriáiu kliutchí i telefón.', pt: 'Antes de sair eu confiro as chaves e o celular.' },
        { target: 'В восемь часов я уже выхожу из дома.', translit: 'V vósem tchasóv ia ujé vykhajú iz dóma.', pt: 'Às oito horas eu já saio de casa.' }
      ],
      exercise: 'Descreva em três frases sua rotina dos primeiros 30 minutos da manhã.'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Perguntando e dizendo as horas',
      focus: 'Use "Который час?" ou "Сколько времени?" para perguntar as horas e responda com "Сейчас..." (Agora são...).',
      examples: [
        { target: 'Который сейчас час?', translit: 'Katóryi seitchás tchas?', pt: 'Que horas são agora?' },
        { target: 'Сейчас ровно девять часов утра.', translit: 'Seitchás róvno déviat tchasóv utrá.', pt: 'Agora são exatamente nove horas da manhã.' },
        { target: 'Встреча начинается в половине второго.', translit: 'Vstrétcha natchináetsia v palavíne vtaróva.', pt: 'A reunião começa à uma e meia.' },
        { target: 'Я буду дома около семи вечера.', translit: 'Ia búdu dóma ókolo semí vétchera.', pt: 'Estarei em casa por volta das sete da noite.' },
        { target: 'Мы опоздали примерно на десять минут.', translit: 'My apazdáli primérno na désiat minút.', pt: 'Nós nos atrasamos cerca de dez minutos.' }
      ],
      exercise: 'Responda em russo que horas são agora e a que horas você almoça normalmente.'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana com в + acusativo',
      focus: 'Para dizer "na segunda", "na terça", use a preposição "в" seguida do dia no acusativo (в понедельник, в среду, в пятницу).',
      examples: [
        { target: 'В понедельник у меня плановая встреча.', translit: 'V panedélnik u meniá plánovaia vstrétcha.', pt: 'Na segunda-feira tenho uma reunião planejada.' },
        { target: 'Во вторник я занимаюсь спортом вечером.', translit: 'Va vtórnik ia zanimáius spórtom vétcherom.', pt: 'Na terça-feira faço esporte à noite.' },
        { target: 'В среду нужно сдать короткий отчёт.', translit: 'V srédu nújno zdat karótkii attchiót.', pt: 'Na quarta-feira é preciso entregar um relatório curto.' },
        { target: 'По четвергам я работаю из дома.', translit: 'Pa tchetvergám ia rabótaiu iz dóma.', pt: 'Às quintas-feiras eu trabalho de casa.' },
        { target: 'В воскресенье мы отдыхаем с семьёй.', translit: 'V vaskresénie my atdykháem s semiói.', pt: 'No domingo descansamos com a família.' }
      ],
      exercise: 'Escreva uma atividade para três dias diferentes da sua semana usando "в".'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses e estações do ano',
      focus: 'Meses levam "в + prepositivo" (в мае, в августе). Estações usam instrumental sem preposição: зимой, весной, летом, осенью.',
      examples: [
        { target: 'В январе обычно много новых планов.', translit: 'V ianvaré abýtchno mnógo nóvykh plánov.', pt: 'Em janeiro geralmente há muitos planos novos.' },
        { target: 'Летом я предпочитаю вставать раньше.', translit: 'Létom ia predpotchitáiu vstavát ránche.', pt: 'No verão prefiro acordar mais cedo.' },
        { target: 'Зимой здесь темнеет очень рано.', translit: 'Zimói zdés temnéiet ótchen ráno.', pt: 'No inverno aqui escurece muito cedo.' },
        { target: 'Мой отпуск начнётся в сентябре.', translit: 'Mói ótpusk natchniótsia v sentiabré.', pt: 'Minhas férias começam em setembro.' },
        { target: 'Весной город становится зелёным и светлым.', translit: 'Vesnói górad stanóvitsia zeliónym i svétlym.', pt: 'Na primavera a cidade fica verde e luminosa.' }
      ],
      exercise: 'Diga o mês do seu aniversário e sua estação favorita do ano em russo.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Frequência: всегда, часто, иногда, редко, никогда',
      focus: 'Na dupla negação russa, "никогда" exige obrigatoriamente o "не" antes do verbo: Я никогда не опаздываю.',
      examples: [
        { target: 'Я всегда записываю задачи с вечера.', translit: 'Ia vsegdá zapísyvaiu zadátchi s vétchera.', pt: 'Eu sempre anoto as tarefas na noite anterior.' },
        { target: 'Мы часто гуляем вдоль реки после ужина.', translit: 'My tchásto guliáem vdol rekí pósle újina.', pt: 'Nós frequentemente caminhamos junto ao rio após o jantar.' },
        { target: 'Иногда я слушаю подкасты по дороге.', translit: 'Inagdá ia slúchaiu padkásty pa daróge.', pt: 'Às vezes eu ouço podcasts no caminho.' },
        { target: 'Он редко смотрит телевизор в будни.', translit: 'On rédko smótrit televízor v búdni.', pt: 'Ele raramente assiste televisão nos dias úteis.' },
        { target: 'Я никогда не пью кофе после шести вечера.', translit: 'Ia nikagdá ne piú kófe pósle chestí vétchera.', pt: 'Eu nunca tomo café depois das seis da noite.' }
      ],
      exercise: 'Crie três frases sobre seus hábitos usando часто, редко e никогда не.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcando compromissos e checando agenda',
      focus: 'Use "У вас есть время...?" (Você tem tempo...?) e "Давайте встретимся..." (Vamos nos encontrar...).',
      examples: [
        { target: 'У вас есть время завтра после обеда?', translit: 'U vas iést vrémia závtra pósle abiéda?', pt: 'Você tem tempo amanhã depois do almoço?' },
        { target: 'Давайте встретимся во вторник в десять.', translit: 'Daváite vstrétimsia va vtórnik v désiat.', pt: 'Vamos nos encontrar na terça-feira às dez.' },
        { target: 'Я сразу добавлю встречу в календарь.', translit: 'Ia srázu dabávliu vstrétchu v kalendár.', pt: 'Vou adicionar imediatamente a reunião ao calendário.' },
        { target: 'Вам удобно созвониться в пятницу утром?', translit: 'Vam udóbno sazvanítsia v piátnitsu útrom?', pt: 'Fica confortável para você ligar na sexta de manhã?' },
        { target: 'В четверг мой график полностью заполнен.', translit: 'V tchetvérg mói gráfik pólnostiu zapólnen.', pt: 'Na quinta-feira minha agenda está completamente cheia.' }
      ],
      exercise: 'Proponha um dia e horário para uma reunião rápida de 20 minutos.'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Remarcando e avisando atraso',
      focus: 'As palavras-chave são "перенести" (transferir/remarcar), "отменить" (cancelar) e "опаздываю" (estou atrasado).',
      examples: [
        { target: 'К сожалению, я опаздываю на пятнадцать минут.', translit: 'K sajaléniu, ia apázdyvaiu na piatnádtsat minút.', pt: 'Infelizmente estou quinze minutos atrasado.' },
        { target: 'Можем перенести нашу встречу на завтра?', translit: 'Mójem perenestí náchu vstrétchu na závtra?', pt: 'Podemos remarcar nosso encontro para amanhã?' },
        { target: 'Извините, сегодня придётся отменить занятие.', translit: 'Izviníte, sevódnia pridiótsia atmenít zaniátie.', pt: 'Desculpe, hoje será necessário cancelar a aula.' },
        { target: 'Я напишу вам, как только освобожусь.', translit: 'Ia napichú vam, kak tólko asvabajús.', pt: 'Eu te escrevo assim que ficar livre.' },
        { target: 'Спасибо за гибкость и понимание.', translit: 'Spasíba za gíbkost i panimánie.', pt: 'Obrigado pela flexibilidade e compreensão.' }
      ],
      exercise: 'Escreva uma mensagem curta avisando atraso de 10 minutos.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Passado simples russo (-л, -ла, -ло, -ли)',
      focus: 'O passado em russo é surpreendentemente simples: basta concordar em gênero e número (вчера я работал / работала / мы работали).',
      examples: [
        { target: 'Вчера я долго читал интересную статью.', translit: 'Vtcherá ia dólgo tchitál interésnuiu statiiú.', pt: 'Ontem eu li por bastante tempo um artigo interessante.' },
        { target: 'Марина приготовила вкусный ужин для друзей.', translit: 'Marína prigatóvila vkúsnyi újin dlia druzéi.', pt: 'Marina preparou um jantar saboroso para os amigos.' },
        { target: 'В субботу мы ездили за город.', translit: 'V subbótu my iézdili za górad.', pt: 'No sábado fomos para fora da cidade.' },
        { target: 'Ты уже проверил почту сегодня?', translit: 'Ty ujé pravéril pótchtu sevódnia?', pt: 'Você já conferiu os e-mails hoje?' },
        { target: 'Вечером погода была тёплой и спокойной.', translit: 'Vétcherom pagóda bylá tióploi i spakóinoi.', pt: 'À noite o tempo estava quente e tranquilo.' }
      ],
      exercise: 'Conte duas coisas que você fez ontem usando o passado com -л ou -ла.'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Possibilidade e necessidade: можно, нужно, нельзя',
      focus: 'Palavras impessoais poderosas que se juntam direto ao infinitivo do verbo: Можно спросить? Нужно успеть. Здесь нельзя курить.',
      examples: [
        { target: 'Мне нужно закончить работу до шести.', translit: 'Mnié nújno zakóntchit rabótu da chestí.', pt: 'Eu preciso terminar o trabalho até as seis.' },
        { target: 'Здесь можно оставить велосипед?', translit: 'Zdés mójno astávit velosipéd?', pt: 'Pode deixar a bicicleta aqui?' },
        { target: 'На экзамене нельзя пользоваться телефоном.', translit: 'Na ekzámene nelziá pólzovatsia telefónom.', pt: 'Na prova não é permitido usar celular.' },
        { target: 'Я могу помочь вам с переводом.', translit: 'Ia magú pamótch vam s perevódom.', pt: 'Eu posso ajudar você com a tradução.' },
        { target: 'Нам надо купить билеты заранее.', translit: 'Nam nádo kupít biléty zaráneie.', pt: 'Precisamos comprar as passagens com antecedência.' }
      ],
      exercise: 'Escreva uma frase com "можно", uma com "нужно" e uma com "нельзя".'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Planos de fim de semana e futuro simples',
      focus: 'Para o futuro de verbos imperfeitos, use "буду / будем + infinitivo": Я буду отдыхать. Мы будем готовить.',
      examples: [
        { target: 'В выходные я буду много гулять на воздухе.', translit: 'V vykhodnýie ia búdu mnógo guliát na vózdukhe.', pt: 'No fim de semana vou caminhar bastante ao ar livre.' },
        { target: 'В субботу вечером мы пойдём в кино.', translit: 'V subbótu vétcherom my paidióm v kinó.', pt: 'No sábado à noite iremos ao cinema.' },
        { target: 'Ты планируешь остаться дома в воскресенье?', translit: 'Ty planíruech astátsia dóma v vaskresénie?', pt: 'Você planeja ficar em casa no domingo?' },
        { target: 'Я хочу выспаться и почитать книгу.', translit: 'Ia khatchú výspatsia i patchitát knígu.', pt: 'Quero dormir bem e ler um livro.' },
        { target: 'Будем надеяться, что погода не подведёт.', translit: 'Búdem nadéiatsia, chto pagóda ne padvediót.', pt: 'Vamos torcer para o tempo não atrapalhar.' }
      ],
      exercise: 'Conte seus planos para o próximo fim de semana em três frases curtas.'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e o caso prepositivo',
      focus: 'Para dizer onde algo está parado ("onde?"), usa-se "в" ou "на" com o substantivo terminando geralmente em -е (в комнате, на кухне).',
      examples: [
        { target: 'В гостиной стоит большой серый диван.', translit: 'V gastínoi staít balchói séryi diván.', pt: 'Na sala de estar há um sofá cinza grande.' },
        { target: 'На кухне уже пахнет свежим хлебом.', translit: 'Na kúkhne ujé pákhnet svéjim khlébom.', pt: 'Na cozinha já tem cheiro de pão fresco.' },
        { target: 'В спальне очень тихо по ночам.', translit: 'V spálne ótchen tíkho pa natchám.', pt: 'No quarto faz muito silêncio à noite.' },
        { target: 'В ванной нужно заменить лампочку.', translit: 'V vánnoi nújno zamenít lámpotchku.', pt: 'No banheiro é preciso trocar a lâmpada.' },
        { target: 'На балконе стоят горшки с цветами.', translit: 'Na balkóne staiát garchkí s tsvetámi.', pt: 'Na varanda há vasos com flores.' }
      ],
      exercise: 'Descreva onde estão três objetos ou móveis na sua casa usando "в" e "на".'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Posse com "У меня есть..."',
      focus: 'O russo não usa "eu tenho" como verbo principal para posse cotidiana: diz "perto de mim existe" (У меня есть, У тебя есть, У нас есть).',
      examples: [
        { target: 'У меня есть удобный рабочий стол.', translit: 'U meniá iést udóbnyi rabótchii stol.', pt: 'Eu tenho uma mesa de trabalho confortável.' },
        { target: 'У нас есть просторная светлая квартира.', translit: 'U nas iést prastórnaia svétlaia kvartíra.', pt: 'Nós temos um apartamento espaçoso e claro.' },
        { target: 'У тебя есть запасной ключ?', translit: 'U tebiá iést zapasnói kliútch?', pt: 'Você tem uma chave reserva?' },
        { target: 'К сожалению, у меня нет времени сейчас.', translit: 'K sajaléniu, u meniá nét vrémeni seitchás.', pt: 'Infelizmente não tenho tempo agora.' },
        { target: 'У них есть кот и маленькая собака.', translit: 'U nikh iést kot i málenkaia sabáka.', pt: 'Eles têm um gato e um cachorro pequeno.' }
      ],
      exercise: 'Escreva duas frases com "У меня есть" e uma negativa com "У меня нет".'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família, parentes e possessivos мой, моя, моё',
      focus: 'Possessivos concordam com o objeto possuído (мой брат, моя сестра, моё окно, мои родители).',
      examples: [
        { target: 'Моя старшая сестра живёт в другом городе.', translit: 'Maiá stárchaia sestrá jiviót v drugóm górade.', pt: 'Minha irmã mais velha mora em outra cidade.' },
        { target: 'Мой брат работает врачом в клинике.', translit: 'Mói brat rabótaet vratchóm v klínike.', pt: 'Meu irmão trabalha como médico em uma clínica.' },
        { target: 'Мои родители скоро приедут в гости.', translit: 'Maí radíteli skóro priiédut v gósti.', pt: 'Meus pais logo virão nos visitar.' },
        { target: 'Наша бабушка прекрасно печёт пироги.', translit: 'Nácha bábuchka prekrásno petchiót piragí.', pt: 'Nossa avó faz tortas maravilhosamente bem.' },
        { target: 'Его племянник уже учится в школе.', translit: 'Ievó plemiánnik ujé útchitsia v chkóle.', pt: 'O sobrinho dele já estuda na escola.' }
      ],
      exercise: 'Apresente três pessoas da sua família usando мой, моя ou мои.'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas no dia a dia',
      focus: 'Verbos práticos de casa: убирать (limpar/arrumar), мыть посуду (lavar louça), стирать (lavar roupa), готовить (cozinhar).',
      examples: [
        { target: 'Сегодня моя очередь мыть посуду.', translit: 'Sevódnia maiá ótchered myt pasúdu.', pt: 'Hoje é minha vez de lavar a louça.' },
        { target: 'По субботам мы убираем всю квартиру.', translit: 'Pa subbótam my ubiráem vsiu kvartíru.', pt: 'Aos sábados limpamos o apartamento inteiro.' },
        { target: 'Не забудь вынести мусор перед сном.', translit: 'Ne zabúd výnesti músor péred snom.', pt: 'Não esqueça de levar o lixo antes de dormir.' },
        { target: 'Я стираю светлые вещи отдельно.', translit: 'Ia stiráiu svétlyie véchi atdélno.', pt: 'Eu lavo as roupas claras separadamente.' },
        { target: 'После завтрака я всегда заправляю кровать.', translit: 'Pósle závtraka ia vsegdá zapravliáiu kravát.', pt: 'Depois do café da manhã sempre arrumo a cama.' }
      ],
      exercise: 'Conte duas tarefas de casa que você fez esta semana.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Vizinhos e convivência no prédio',
      focus: 'Palavras úteis de prédio: подъезд (entrada/hall), лифт (elevador), сосед (vizinho), посылка (encomenda).',
      examples: [
        { target: 'Наш сосед сверху очень приветливый человек.', translit: 'Nach saséd svérkhu ótchen privétlivyi tchelavék.', pt: 'Nosso vizinho de cima é uma pessoa muito simpática.' },
        { target: 'Не могли бы вы принять для меня посылку?', translit: 'Ne maglí by vy priniát dlia meniá pasýlku?', pt: 'Você poderia receber uma encomenda para mim?' },
        { target: 'Лифт сегодня снова не работает.', translit: 'Lift sevódnia snóva ne rabótaet.', pt: 'O elevador hoje não está funcionando de novo.' },
        { target: 'Пожалуйста, не шумите после одиннадцати вечера.', translit: 'Pajáluista, ne chumíte pósle adínnadtsati vétchera.', pt: 'Por favor, não façam barulho depois das onze da noite.' },
        { target: 'В подъезде стало намного светлее.', translit: 'V padiézde stálo namnógo svetléie.', pt: 'No hall do prédio ficou bem mais claro.' }
      ],
      exercise: 'Escreva um bilhete educado pedindo silêncio ou ajuda com uma entrega.'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Aluguel, contrato e manutenção',
      focus: 'Vocabulário de locação: аренда (aluguel), залог (caução), отопление (aquecimento), хозяин (proprietário).',
      examples: [
        { target: 'Коммунальные услуги входят в стоимость аренды?', translit: 'Kommunálnyie uslúgi vkhódiat v stóimost aréndy?', pt: 'As contas de consumo estão incluídas no valor do aluguel?' },
        { target: 'Вчера на кухне начал капать кран.', translit: 'Vtcherá na kúkhne nátchal kápat kran.', pt: 'Ontem a torneira da cozinha começou a pingar.' },
        { target: 'Я уже позвонил хозяину квартиры насчёт ремонта.', translit: 'Ia ujé pazvaníl khaziáinu kvartíry naschiót remónta.', pt: 'Já liguei para o proprietário sobre o conserto.' },
        { target: 'Залог возвращается после выезда из квартиры.', translit: 'Zalóg vazvracháetsia pósle výezda iz kvartíry.', pt: 'A caução é devolvida após a saída do apartamento.' },
        { target: 'Когда можно посмотреть эту комнату?', translit: 'Kagda mójno pasmatrét étu kómnatu?', pt: 'Quando posso visitar este quarto?' }
      ],
      exercise: 'Formule duas perguntas para fazer ao proprietário antes de alugar um apartamento.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrevendo pessoas e caráter',
      focus: 'Adjetivos concordam em gênero e número com o substantivo (добрый человек, умная коллега, надёжные друзья).',
      examples: [
        { target: 'Она спокойная, честная и очень внимательная.', translit: 'Aná spakóinaia, tchéstnaia i ótchen vnimátelnaia.', pt: 'Ela é calma, honesta e muito atenciosa.' },
        { target: 'У него короткие тёмные волосы и карие глаза.', translit: 'U nevó karótkie tiómnyie vólosy i kárie glazá.', pt: 'Ele tem cabelo curto escuro e olhos castanhos.' },
        { target: 'Мне нравится работать с надёжными людьми.', translit: 'Mnié nrávitsia rabótat s nadiójnymi liudmí.', pt: 'Gosto de trabalhar com pessoas confiáveis.' },
        { target: 'Мой друг выглядит сегодня очень уставшим.', translit: 'Mói drug výgliadit sevódnia ótchen ustávchim.', pt: 'Meu amigo parece muito cansado hoje.' },
        { target: 'У моей коллеги отличное чувство юмора.', translit: 'U maéi kalégi atlítchnoie tchúvstvo iúmora.', pt: 'Minha colega tem um ótimo senso de humor.' }
      ],
      exercise: 'Descreva um amigo próximo usando três adjetivos de personalidade.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convites e visitas em casa',
      focus: 'Na cultura russa, é costume levar algo doce ou frutas ao visitar alguém ("прийти в гости") e tirar os sapatos na entrada.',
      examples: [
        { target: 'Приходите к нам в субботу на ужин!', translit: 'Prikhadíte k nam v subbótu na újin!', pt: 'Venham jantar conosco no sábado!' },
        { target: 'Что принести с собой к чаю?', translit: 'Chto prinestí s sabói k tcháiu?', pt: 'O que devo levar para acompanhar o chá?' },
        { target: 'Чувствуйте себя как дома, присаживайтесь.', translit: 'Tchúvstvuite sebiá kak dóma, prisájivaites.', pt: 'Sintam-se em casa, sentem-se.' },
        { target: 'Большое спасибо за приглашение, я с радостью приду.', translit: 'Balchóie spasíba za priglachénie, ia s rádostiu pridú.', pt: 'Muito obrigado pelo convite, irei com alegria.' },
        { target: 'У вас очень уютная и тёплая квартира.', translit: 'U vas ótchen uiútnaia i tióplaia kvartíra.', pt: 'O apartamento de vocês é muito aconchegante e caloroso.' }
      ],
      exercise: 'Convide um colega para tomar um chá ou café na sua casa no fim de semana.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Emoções, empatia e felicitações',
      focus: 'Para felicitar usa-se "Поздравляю с + instrumental": Поздравляю с днём рождения! Поздравляю с новой работой!',
      examples: [
        { target: 'Я очень рад за твои успехи!', translit: 'Ia ótchen rad za tvaí uspékhi!', pt: 'Estou muito feliz pelas suas conquistas!' },
        { target: 'Поздравляю тебя с днём рождения!', translit: 'Pazdravliáiu tebiá s dnióm rajdénia!', pt: 'Feliz aniversário!' },
        { target: 'Мне жаль, что день выдался таким тяжёлым.', translit: 'Mnié jal, chto dién výdalsia takím tiajólym.', pt: 'Sinto muito que o dia tenha sido tão pesado.' },
        { target: 'Я немного волнуюсь перед важной поездкой.', translit: 'Ia nemnógo valnúius péred vájnoi paiézdkoi.', pt: 'Estou um pouco ansioso antes da viagem importante.' },
        { target: 'Не переживай, всё обязательно получится.', translit: 'Ne perejivái, vsió abiazátelno palútchitsia.', pt: 'Não se preocupe, tudo vai dar certo com certeza.' }
      ],
      exercise: 'Escreva uma frase dando parabéns a alguém e outra oferecendo apoio emocional.'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Conversando com calma sobre mal-entendidos',
      focus: 'Expressões neutras evitam conflito: "кажется" (parece), "давайте обсудим" (vamos conversar), "я имел в виду" (eu quis dizer).',
      examples: [
        { target: 'Кажется, мы немного не поняли друг друга.', translit: 'Kájetsia, my nemnógo ne póniali drug drúga.', pt: 'Parece que não nos entendemos muito bem.' },
        { target: 'Давайте спокойно обсудим эту ситуацию.', translit: 'Daváite spakóino absúdim étu situátsiiu.', pt: 'Vamos conversar com calma sobre esta situação.' },
        { target: 'Я вовсе не хотел вас обидеть.', translit: 'Ia vávse ne khatél vas abídet.', pt: 'Eu de forma alguma quis ofender você.' },
        { target: 'Мне важно услышать вашу точку зрения.', translit: 'Mnié vájno uslýchat váchu tótchku zrénia.', pt: 'Para mim é importante ouvir o seu ponto de vista.' },
        { target: 'Спасибо, что сказали об этом прямо.', translit: 'Spasíba, chto skazáli ab étom priámo.', pt: 'Obrigado por falar sobre isso diretamente.' }
      ],
      exercise: 'Reescreva uma reclamação em tom sereno começando com "Мне важно..."'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No supermercado: alimentos e quantidades',
      focus: 'Depois de quantidades como килограмм, литр ou пакет, o alimento entra no genitivo plural ou singular (килограмм яблок, литр молока).',
      examples: [
        { target: 'Мне нужен килограмм помидоров и пучок зелени.', translit: 'Mnié nújen kilográmm pamidórov i putchók zéleni.', pt: 'Preciso de um quilo de tomates e um maço de temperos verdes.' },
        { target: 'Возьми, пожалуйста, литр молока и пачку масла.', translit: 'Vazmí, pajáluista, litr malaká i pátchku másla.', pt: 'Pegue um litro de leite e um pacote de manteiga, por favor.' },
        { target: 'Где находится отдел со свежим хлебом?', translit: 'Gdié nakhóditsia atdél sa svéjim khlébom?', pt: 'Onde fica o setor de pão fresco?' },
        { target: 'Пакет вам нужен?', translit: 'Pakét vam nújen?', pt: 'Você precisa de sacola?' },
        { target: 'Проверьте, пожалуйста, срок годности на йогурте.', translit: 'Pravérte, pajáluista, srok gódnosti na iógurte.', pt: 'Confira a data de validade no iogurte, por favor.' }
      ],
      exercise: 'Escreva uma lista curta de compras com cinco alimentos e suas unidades.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Na cafeteria e na padaria',
      focus: 'Para pedir sem soar seco, use "Мне, пожалуйста, ..." (para mim, por favor) ou "Можно мне...?" (posso pedir...?).',
      examples: [
        { target: 'Можно мне один американо с собой?', translit: 'Mójno mnié adín amerikáno s sabói?', pt: 'Posso levar um café americano para viagem?' },
        { target: 'В этом пирожном есть орехи?', translit: 'V étom pirójnom iést arékhi?', pt: 'Neste doce há nozes ou castanhas?' },
        { target: 'Дайте, пожалуйста, два тёплых пирожка с яблоком.', translit: 'Dáite, pajáluista, dva tióplykh pirajká s iáblokom.', pt: 'Dê-me dois pãezinhos doces quentes de maçã, por favor.' },
        { target: 'У вас есть овсяное или миндальное молоко?', translit: 'U vas iést avsiánoie íli mindálnoie malakó?', pt: 'Vocês têm leite de aveia ou de amêndoas?' },
        { target: 'Это всё, спасибо большое.', translit: 'Éto vsió, spasíba balchóie.', pt: 'Isso é tudo, muito obrigado.' }
      ],
      exercise: 'Monte um pedido de café com tipo de leite e um doce para viagem.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No restaurante: mesa, cardápio e restrições',
      focus: 'Peça "меню" (cardápio) e indique preferências alimentares com clareza usando "без + genitivo" (без мяса, без сахара).',
      examples: [
        { target: 'Есть ли у вас свободный столик на двоих?', translit: 'Iést li u vas svabódnyi stólik na dvaíkh?', pt: 'Vocês têm uma mesa livre para duas pessoas?' },
        { target: 'Принесите, пожалуйста, меню и стакан воды.', translit: 'Prinesíte, pajáluista, meniú i stakán vadý.', pt: 'Traga o cardápio e um copo de água, por favor.' },
        { target: 'Какое блюдо вы посоветуете сегодня?', translit: 'Kakóie bliúdo vy pasavétuete sevódnia?', pt: 'Qual prato você recomenda hoje?' },
        { target: 'Я не ем мясо, что есть вегетарианского?', translit: 'Ia ne iém miáso, chto iést vegetariánskova?', pt: 'Não como carne, o que vocês têm vegetariano?' },
        { target: 'Можно приготовить этот суп без чеснока?', translit: 'Mójno prigatóvit étot sup bes tchesnaká?', pt: 'Dá para preparar esta sopa sem alho?' }
      ],
      exercise: 'Peça uma mesa, pergunte uma recomendação e informe uma restrição alimentar.'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Conta, gorjeta e formas de pagamento',
      focus: 'Peça a conta com "Счёт, пожалуйста". Na Rússia, gorjeta padrão fica entre 5% e 10% quando o atendimento foi bom.',
      examples: [
        { target: 'Принесите, пожалуйста, счёт.', translit: 'Prinesíte, pajáluista, schiót.', pt: 'Traga a conta, por favor.' },
        { target: 'Можно оплатить счёт раздельно?', translit: 'Mójno aplatít schiót razdélno?', pt: 'Podemos pagar a conta separadamente?' },
        { target: 'Сдачи не нужно, спасибо за обслуживание.', translit: 'Zdátchi ne nújno, spasíba za abslújivanie.', pt: 'Não precisa de troco, obrigado pelo atendimento.' },
        { target: 'К сожалению, терминал сейчас не работает.', translit: 'K sajaléniu, terminál seitchás ne rabótaet.', pt: 'Infelizmente a maquininha não está funcionando agora.' },
        { target: 'Мне нужен чек для отчётности.', translit: 'Mnié nújen tchek dlia attchiótnosti.', pt: 'Preciso do recibo para prestação de contas.' }
      ],
      exercise: 'Pratique pedir a conta, perguntar se aceita cartão e recusar o troco educadamente.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Sabores e pratos típicos',
      focus: 'Adjetivos de sabor: острый (apimentado), солёный (salgado), сладкий (doce), кислый (azedo), вкусный (gostoso).',
      examples: [
        { target: 'Борщ получился густой и очень ароматный.', translit: 'Bórch palutchílsia gustói i ótchen aramátnyi.', pt: 'O borscht ficou encorpado e muito aromático.' },
        { target: 'Это блюдо слишком острое для меня.', translit: 'Éto bliúdo slíchkom óstroie dlia meniá.', pt: 'Este prato está apimentado demais para mim.' },
        { target: 'Я люблю несладкий чёрный чай с лимоном.', translit: 'Ia liubliú nesládkii tchórnyi tchái s limónom.', pt: 'Gosto de chá preto sem açúcar com limão.' },
        { target: 'В салате немного не хватает соли.', translit: 'V saláte nemnógo ne khvatáet sóli.', pt: 'Na salada falta um pouco de sal.' },
        { target: 'Свежие ягоды летом особенно сладкие.', translit: 'Svéjie iágody létom asóbenno sládkie.', pt: 'Frutas vermelhas frescas são especialmente doces no verão.' }
      ],
      exercise: 'Descreva seu prato favorito usando dois adjetivos de sabor.'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras de roupas e provador',
      focus: 'Pergunte "Есть ли другой размер?" (Tem outro tamanho?) e "Где примерочная?" (Onde fica o provador?).',
      examples: [
        { target: 'У вас есть эта куртка на размер больше?', translit: 'U vas iést éta kúrtka na razmér bólche?', pt: 'Vocês têm esta jaqueta um tamanho maior?' },
        { target: 'Где здесь находится примерочная?', translit: 'Gdié zdés nakhóditsia primérotchnaia?', pt: 'Onde fica o provador aqui?' },
        { target: 'Эта рубашка мне немного жмёт в плечах.', translit: 'Éta rubáchka mnié nemnógo jmiót v pletchákh.', pt: 'Esta camisa está me apertando um pouco nos ombros.' },
        { target: 'Синий цвет вам очень идёт.', translit: 'Sínii tsvét vam ótchen idiót.', pt: 'A cor azul combina muito com você.' },
        { target: 'Я пока просто смотрю, спасибо.', translit: 'Ia paká prósto smatriú, spasíba.', pt: 'Por enquanto estou só olhando, obrigado.' }
      ],
      exercise: 'Peça uma roupa em outra cor e pergunte onde fica o provador.'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, descontos e comparações',
      focus: 'Use "Сколько стоит...?" para perguntar preço e comparativos como "дешевле" (mais barato), "дороже" (mais caro), "лучше" (melhor).',
      examples: [
        { target: 'Сколько стоит эта модель со скидкой?', translit: 'Skólko staít éta madél sa skídkoi?', pt: 'Quanto custa este modelo com desconto?' },
        { target: 'Этот вариант дешевле, но тоже качественный.', translit: 'Étot variánt dechévle, no tóje kátchestvennyi.', pt: 'Esta opção é mais barata, mas também tem qualidade.' },
        { target: 'Доставка в другой район платная?', translit: 'Dastávka v drugói raión plátnaia?', pt: 'A entrega para outro bairro é paga?' },
        { target: 'Какая гарантия на этот товар?', translit: 'Kakáia garántiia na étot tavár?', pt: 'Qual é a garantia deste produto?' },
        { target: 'Эта сумка намного легче, чем кожаная.', translit: 'Éta súmka namnógo légtche, tchem kójanaia.', pt: 'Esta bolsa é bem mais leve do que a de couro.' }
      ],
      exercise: 'Compare dois itens dizendo qual é mais barato e qual é melhor para uso diário.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Troca, devolução e garantia',
      focus: 'Guarde sempre o "чек" (recibo). Verbos essenciais: обменять (trocar) e вернуть (devolver).',
      examples: [
        { target: 'Я хотел бы обменять этот свитер на другой размер.', translit: 'Ia khatél by abmeniát étot svíter na drugói razmér.', pt: 'Gostaria de trocar este suéter por outro tamanho.' },
        { target: 'Вот чек от прошлой пятницы.', translit: 'Vot tchek at próchloi piátnitsy.', pt: 'Aqui está o recibo da sexta-feira passada.' },
        { target: 'К сожалению, наушники перестали заряжаться.', translit: 'K sajaléniu, naúchniki perestáli zariajátsia.', pt: 'Infelizmente os fones de ouvido pararam de carregar.' },
        { target: 'Как быстро возвращаются деньги на карту?', translit: 'Kak býstro vazvracháiutsia déngi na kártu?', pt: 'Em quanto tempo o dinheiro volta para o cartão?' },
        { target: 'Товар в упаковке и не был в использовании.', translit: 'Tavár v upakóvke i ne byl v ispólzovanii.', pt: 'O produto está na embalagem e não foi usado.' }
      ],
      exercise: 'Escreva duas frases pedindo troca de um produto com defeito levando o recibo.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, cartão e transferências',
      focus: 'Termos financeiros frequentes: банкомат (caixa eletrônico), перевод (transferência), комиссия (taxa), счёт (conta).',
      examples: [
        { target: 'Где здесь ближайший банкомат?', translit: 'Gdié zdés blijáichii bankomát?', pt: 'Onde fica o caixa eletrônico mais próximo?' },
        { target: 'Я хочу открыть расчётный счёт.', translit: 'Ia khatchú atkrýt raschiótnyi schiót.', pt: 'Quero abrir uma conta corrente.' },
        { target: 'Есть ли комиссия за этот перевод?', translit: 'Iést li kamíssiia za étot perevód?', pt: 'Existe taxa para esta transferência?' },
        { target: 'Операция подтверждена в приложении.', translit: 'Aperátsiia padtverjdená v prilajénii.', pt: 'A operação foi confirmada no aplicativo.' },
        { target: 'Нужно срочно заблокировать потерянную карту.', translit: 'Nújno srótchno zablakírovat patérianuiu kártu.', pt: 'Preciso bloquear urgentemente o cartão perdido.' }
      ],
      exercise: 'Formule duas perguntas sobre taxas e prazo de transferência em um banco.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Orçamento pessoal e metas de economia',
      focus: 'Domine копить (juntar dinheiro), тратить (gastar), бюджет (orçamento) e подписка (assinatura).',
      examples: [
        { target: 'Каждый месяц я откладываю часть дохода.', translit: 'Kájdyi mésiats ia atkládyvaiu tchast dakhóda.', pt: 'Todo mês eu guardo uma parte da renda.' },
        { target: 'Мы стараемся тратить меньше на импульсные покупки.', translit: 'My staráemsia trátit ménche na ímpulsnyie pakúpki.', pt: 'Tentamos gastar menos com compras por impulso.' },
        { target: 'Я отменил ненужную подписку на сервис.', translit: 'Ia atmeníl nenújnuiu padpísku na sérvis.', pt: 'Cancelei uma assinatura desnecessária do serviço.' },
        { target: 'Финансовая подушка даёт спокойствие в любой ситуации.', translit: 'Finánsovaia padúchka daiót spakóistvie v liubói situátsii.', pt: 'Uma reserva financeira dá tranquilidade em qualquer situação.' },
        { target: 'В конце месяца я проверяю все расходы.', translit: 'V kantsé mésiatsa ia praveriáiu vse raskhódy.', pt: 'No fim do mês eu confiro todas as despesas.' }
      ],
      exercise: 'Escreva uma frase sobre como você controla seus gastos ou guarda dinheiro.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedindo direções pela cidade',
      focus: 'Palavras essenciais de orientação: прямо (em frente), налево (à esquerda), направо (à direita), на углу (na esquina).',
      examples: [
        { target: 'Идите прямо до большого перекрёстка.', translit: 'Idíte priámo da balchóva perekróstka.', pt: 'Siga em frente até o cruzamento grande.' },
        { target: 'После светофора поверните налево.', translit: 'Pósle svetafóra paverníte nalévo.', pt: 'Depois do semáforo vire à esquerda.' },
        { target: 'Музей находится справа, сразу за парком.', translit: 'Muzéi nakhóditsia správa, srázu za párkom.', pt: 'O museu fica à direita, logo depois do parque.' },
        { target: 'До станции примерно десять минут пешком.', translit: 'Da stántsii primérno désiat minút pechkóm.', pt: 'Até a estação são cerca de dez minutos a pé.' },
        { target: 'Подскажите, я иду в правильную сторону?', translit: 'Padskajíte, ia idú v právilnuiu stóronu?', pt: 'Pode me dizer se estou indo na direção certa?' }
      ],
      exercise: 'Explique em três passos como ir da esquina até o mercado mais próximo.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Metrô, ônibus e baldeações',
      focus: 'Note o uso de "на + prepositivo" para transporte: на метро, на автобусе, на трамвае.',
      examples: [
        { target: 'На метро до центра добираться быстрее всего.', translit: 'Na metró da tséntra dabirátsia bystréie vsevó.', pt: 'De metrô é a forma mais rápida de chegar ao centro.' },
        { target: 'Вам нужно сделать пересадку на зелёную линию.', translit: 'Vam nújno sdélat peresádku na zeliónuiu líniiu.', pt: 'Você precisa fazer baldeação para a linha verde.' },
        { target: 'На следующей остановке я выхожу.', translit: 'Na sléduiúchei astanóvke ia vykhajú.', pt: 'Eu desço no próximo ponto.' },
        { target: 'Трамвай ходит каждые семь минут.', translit: 'Tramvái khódit kájdyie sem minút.', pt: 'O bonde passa a cada sete minutos.' },
        { target: 'Извините, вы выходите на следующей?', translit: 'Izviníte, vy vykhódite na sléduiúchei?', pt: 'Com licença, você vai descer na próxima?' }
      ],
      exercise: 'Simule a pergunta clássica do metrô russo: perguntar se a pessoa vai descer na próxima.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Trens, estação e bilhetes',
      focus: 'Nas estações russas, "вокзал" é a estação de trem de longa distância, "вагон" é o vagão e "платформа" é a plataforma.',
      examples: [
        { target: 'Один билет до Санкт-Петербурга, туда и обратно.', translit: 'Adín bilét da Sankt-Peterbúrga, tudá i abrátno.', pt: 'Uma passagem para São Petersburgo, ida e volta.' },
        { target: 'С какой платформы отправляется наш поезд?', translit: 'S kakói platfórmy atpravliáetsia nach póiezd?', pt: 'De qual plataforma parte o nosso trem?' },
        { target: 'Мой вагон шестой, место у окна.', translit: 'Mói vagón chestói, mésto u akná.', pt: 'Meu vagão é o sexto, assento na janela.' },
        { target: 'Поезд прибывает на вокзал без опоздания.', translit: 'Póiezd pribyváet na vakzál bes apazdánia.', pt: 'O trem chega à estação sem atraso.' },
        { target: 'Возьмите с собой воду в дорогу.', translit: 'Vazmíte s sabói vódu v darógu.', pt: 'Leve água com você para a viagem.' }
      ],
      exercise: 'Pergunte na bilheteria o horário de partida e o número da plataforma de um trem.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'No aeroporto: embarque e bagagem',
      focus: 'Palavras obrigatórias: регистрация (check-in), посадочный талон (cartão de embarque), ручная кладь (bagagem de mão), выход (portão).',
      examples: [
        { target: 'Где проходит регистрация на международные рейсы?', translit: 'Gdié prakhódit registrátsiia na mejdunaródnyie réisy?', pt: 'Onde acontece o check-in para voos internacionais?' },
        { target: 'Этот рюкзак подходит как ручная кладь?', translit: 'Étot riukzák padkhódit kak rutchnáia klad?', pt: 'Esta mochila passa como bagagem de mão?' },
        { target: 'Посадка уже началась у выхода номер девять.', translit: 'Pasádka ujé natchalás u výkhoda nómer déviat.', pt: 'O embarque já começou no portão número nove.' },
        { target: 'Рейс задержали на сорок минут из-за тумана.', translit: 'Réis zaderjáli na sórok minút iz-za tumána.', pt: 'O voo atrasou quarenta minutos por causa da neblina.' },
        { target: 'Покажите посадочный талон и паспорт.', translit: 'Pakajíte pasádotchnyi talón i pásport.', pt: 'Mostre o cartão de embarque e o passaporte.' }
      ],
      exercise: 'Escreva duas perguntas para fazer no balcão de check-in do aeroporto.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Controle de passaporte e alfândega',
      focus: 'Mantenha respostas breves e objetivas sobre o motivo da viagem (туризм ou бизнес) e duração.',
      examples: [
        { target: 'Цель моей поездки — туризм.', translit: 'Tsel maéi paiézdki — turízm.', pt: 'O objetivo da minha viagem é turismo.' },
        { target: 'Я планирую остаться здесь на две недели.', translit: 'Ia planíruiu astátsia zdés na dvé nedéli.', pt: 'Planejo ficar aqui por duas semanas.' },
        { target: 'Вот бронь отеля и обратный билет.', translit: 'Vot bron atéliá i abrátnyi bilét.', pt: 'Aqui estão a reserva do hotel e a passagem de volta.' },
        { target: 'У меня нет товаров для декларирования.', translit: 'U meniá nét tavárov dlia deklarírovania.', pt: 'Não tenho mercadorias a declarar.' },
        { target: 'Я приехал на профессиональную конференцию.', translit: 'Ia priiékhal na prafessianálnuiu kanferéntsiiu.', pt: 'Vim para uma conferência profissional.' }
      ],
      exercise: 'Treine responder qual é o motivo da sua visita e por quanto tempo ficará.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Hotel: pedidos e problemas no quarto',
      focus: 'Use "Не могли бы вы...?" (Você poderia...?) para pedidos cordiais na recepção.',
      examples: [
        { target: 'Можно оформить поздний выезд до двух часов?', translit: 'Mójno afórmit pózdnii výezd da dvúkh tchasóv?', pt: 'É possível solicitar saída tardia até as duas horas?' },
        { target: 'Не могли бы вы принести ещё одно полотенце?', translit: 'Ne maglí by vy prinestí iechió adnó palaténtse?', pt: 'Você poderia trazer mais uma toalha?' },
        { target: 'Кондиционер в номере не охлаждает комнату.', translit: 'Kanditsianér v nómere ne akhlajdáet kómnatu.', pt: 'O ar-condicionado do quarto não está esfriando o ambiente.' },
        { target: 'Где можно оставить чемоданы после выезда?', translit: 'Gdié mójno astávit tchemodány pósle výezda?', pt: 'Onde posso deixar as malas após o check-out?' },
        { target: 'Нам нужен тихий номер с видом во двор.', translit: 'Nam nújen tíkhii nómer s vídom va dvor.', pt: 'Precisamos de um quarto silencioso com vista para o pátio.' }
      ],
      exercise: 'Escreva um pedido educado à recepção para guardar bagagens por algumas horas.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Táxi, trânsito e aluguel de carro',
      focus: 'No aplicativo ou táxi, diga claramente o endereço e confira o ponto de desembarque.',
      examples: [
        { target: 'Мы стоим в сильной пробке на проспекте.', translit: 'My staím v sílnoi próbke na praspékte.', pt: 'Estamos parados em um engarrafamento forte na avenida.' },
        { target: 'Остановите, пожалуйста, возле зелёного здания.', translit: 'Astanavíte, pajáluista, vózle zeliónova zdánia.', pt: 'Pare, por favor, perto do prédio verde.' },
        { target: 'Сколько займёт поездка до аэропорта?', translit: 'Skólko zaimiót paiézdka da aeropórta?', pt: 'Quanto tempo leva a viagem até o aeroporto?' },
        { target: 'Нужно заправить машину на следующей заправке.', translit: 'Nújno zaprávit machínu na sléduiúchei zaprávke.', pt: 'Precisamos abastecer o carro no próximo posto.' },
        { target: 'В этом дворе бесплатная парковка?', translit: 'V étom dvoré besplátnaia parkóvka?', pt: 'O estacionamento neste pátio é gratuito?' }
      ],
      exercise: 'Simule pedir ao motorista para parar perto da entrada principal e agradecer.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Clima e previsão do tempo',
      focus: 'Para descrever o clima usa-se advérbios impessoais (сегодня холодно, жарко, ветрено, идёт дождь).',
      examples: [
        { target: 'Сегодня с утра идёт сильный дождь.', translit: 'Sevódnia s utrá idiót sílnyi dojd.', pt: 'Hoje desde a manhã está chovendo forte.' },
        { target: 'На улице минус пять градусов и ветрено.', translit: 'Na úlitse mínus piat grádusov i vétreno.', pt: 'Lá fora está menos cinco graus e ventando.' },
        { target: 'Возьми зонт и тёплый шарф на всякий случай.', translit: 'Vazmí zont i tióplyi charf na vsiákii slútchai.', pt: 'Leve guarda-chuva e cachecol quente por precaução.' },
        { target: 'Завтра обещают солнечную погоду без осадков.', translit: 'Závtra abecháiut sólnetchnuiu pagódu bes asádkov.', pt: 'Amanhã prometem tempo ensolarado sem chuva.' },
        { target: 'Зимой снег лежит здесь почти четыре месяца.', translit: 'Zimói sneg lejít zdés patchtí tchetýre mésiatsa.', pt: 'No inverno a neve fica aqui quase quatro meses.' }
      ],
      exercise: 'Descreva o clima de hoje aí onde você mora em duas frases em russo.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Turismo, museus e passeios',
      focus: 'Pergunte horários ("До скольки открыто?"), audioguia e regras para fotos antes de entrar.',
      examples: [
        { target: 'До скольки сегодня работает этот музей?', translit: 'Da skalkí sevódnia rabótaet étot muzéi?', pt: 'Até que horas este museu funciona hoje?' },
        { target: 'У вас есть аудиогид на португальском языке?', translit: 'U vas iést audiogíd na partugálskom iazyké?', pt: 'Vocês têm audioguia em português?' },
        { target: 'В этом зале можно фотографировать без вспышки?', translit: 'V étom zále mójno fatagrafírovat bes vspýchki?', pt: 'Nesta sala pode fotografar sem flash?' },
        { target: 'Экскурсия по старому городу начинается в два часа.', translit: 'Ekskúrsiia pa stáromu górodu natchináetsia v dva tchasá.', pt: 'O passeio guiado pelo centro histórico começa às duas horas.' },
        { target: 'Есть ли скидка по студенческому билету?', translit: 'Iést li skídka pa studéntcheskomu bilétu?', pt: 'Existe desconto com carteirinha de estudante?' }
      ],
      exercise: 'Crie duas perguntas práticas para fazer na bilheteria de um museu.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Bagagem extraviada e objetos perdidos',
      focus: 'Use "Я потерял / потеряла" (eu perdi) e descreva cor e local onde o objeto ficou.',
      examples: [
        { target: 'Мой чемодан не появился на ленте выдачи.', translit: 'Mói tchemodán ne paiavílsia na lénte výdatchi.', pt: 'Minha mala não apareceu na esteira de bagagem.' },
        { target: 'Я забыл чёрный зонт в вагоне поезда.', translit: 'Ia zabýl tchórnyi zont v vagóne póiezda.', pt: 'Esqueci o guarda-chuva preto no vagão do trem.' },
        { target: 'Где находится бюро находок?', translit: 'Gdié nakhóditsia biuró nakhódok?', pt: 'Onde fica o setor de achados e perdidos?' },
        { target: 'Мой телефон почти разрядился.', translit: 'Mói telefón patchtí razriadílsia.', pt: 'Meu celular está quase sem bateria.' },
        { target: 'Хорошо, что копия паспорта сохранена в облаке.', translit: 'Kharachó, chto kópiia pásporta sakhranená v óblake.', pt: 'Que bom que a cópia do passaporte está salva na nuvem.' }
      ],
      exercise: 'Diga que perdeu uma mochila azul e pergunte onde fica achados e perdidos.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e dizendo onde dói',
      focus: 'A estrutura mais natural é "У меня болит..." (singular) ou "У меня болят..." (plural): У меня болит голова.',
      examples: [
        { target: 'С утра у меня сильно болит голова.', translit: 'S utrá u meniá sílno balít galavá.', pt: 'Desde a manhã minha cabeça dói muito.' },
        { target: 'После тренировки у меня болят плечи.', translit: 'Pósle treniróvki u meniá baliát plétchi.', pt: 'Depois do treino meus ombros estão doendo.' },
        { target: 'У него поднялась высокая температура.', translit: 'U nevó padnialás vysókaia temperatúra.', pt: 'A febre dele subiu bastante.' },
        { target: 'Мне трудно глотать, болит горло.', translit: 'Mnié trúdno glatát, balít górlo.', pt: 'Está difícil engolir, minha garganta dói.' },
        { target: 'Я немного потянул спину вчера.', translit: 'Ia nemnógo patianúl spínu vtcherá.', pt: 'Eu dei um leve mau jeito nas costas ontem.' }
      ],
      exercise: 'Pratique dizer três sintomas com "У меня болит..." ou "У меня болят...".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Na farmácia: remédios e dosagem',
      focus: 'Pergunte "Есть ли что-нибудь от + genitivo?" (Tem algo para...?): от головной боли, от кашля, от простуды.',
      examples: [
        { target: 'Есть ли у вас средство от простуды без рецепта?', translit: 'Iést li u vas srédstvo at prastúdy bes retsépta?', pt: 'Vocês têm algum remédio para resfriado sem receita?' },
        { target: 'Сколько раз в день нужно принимать эти таблетки?', translit: 'Skólko raz v dién nújno prinimát éti tablétki?', pt: 'Quantas vezes por dia é preciso tomar estes comprimidos?' },
        { target: 'Принимайте лекарство после еды.', translit: 'Prinimáite lekárstvo pósle iedý.', pt: 'Tome o medicamento após as refeições.' },
        { target: 'Есть ли у этого препарата побочные эффекты?', translit: 'Iést li u étova preparáta pabótchnyie effékty?', pt: 'Este medicamento tem efeitos colaterais?' },
        { target: 'Какая аптека работает круглосуточно?', translit: 'Kakáia aptéka rabótaet kruglasútotchno?', pt: 'Qual farmácia funciona vinte e quatro horas?' }
      ],
      exercise: 'Peça um remédio sem receita para dor de cabeça e pergunte a frequência diária.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Consulta médica e odontológica',
      focus: 'Para agendar consulta usa-se "записаться к врачу" (marcar com médico) ou "к стоматологу" (com dentista).',
      examples: [
        { target: 'Я хотел бы записаться к врачу на ближайший день.', translit: 'Ia khatél by zapisátsia k vratchú na blijáichii dién.', pt: 'Gostaria de marcar uma consulta médica para o dia mais próximo.' },
        { target: 'У меня уже три дня сухой кашель.', translit: 'U meniá ujé tri dniá sukhói káchel.', pt: 'Já estou com tosse seca há três dias.' },
        { target: 'Нужно срочно попасть к стоматологу.', translit: 'Nújno srótchno papást k stamatólogu.', pt: 'Preciso ir urgentemente ao dentista.' },
        { target: 'У меня есть медицинская страховка.', translit: 'U meniá iést meditsínskaia strakhóvka.', pt: 'Eu tenho seguro saúde.' },
        { target: 'Какие анализы мне нужно сдать?', translit: 'Kakíe análizy mnié nújno zdat?', pt: 'Quais exames eu preciso fazer?' }
      ],
      exercise: 'Escreva duas frases agendando consulta e explicando um sintoma há três dias.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Avisando doença no trabalho',
      focus: 'A palavra para atestado médico é "больничный". Avise o time cedo e diga quem cobre demandas urgentes.',
      examples: [
        { target: 'Сегодня я заболел и останусь дома.', translit: 'Sevódnia ia zabalél i astánus dóma.', pt: 'Hoje fiquei doente e vou ficar em casa.' },
        { target: 'Врач открыл мне больничный до пятницы.', translit: 'Vratch atkrýl mnié balnítchnyi da piátnitsy.', pt: 'O médico me deu atestado até sexta-feira.' },
        { target: 'Срочные задачи переданы моему коллеге.', translit: 'Srótchnyie zadátchi peredány maemú kalége.', pt: 'As tarefas urgentes foram passadas ao meu colega.' },
        { target: 'Скорейшего выздоровления, отдыхай спокойно!', translit: 'Skaréicheva vyzdaravlénia, atdykhái spakóino!', pt: 'Melhoras rápidas, descanse tranquilo!' },
        { target: 'Завтра утром напишу, как самочувствие.', translit: 'Závtra útrom napichú, kak samatchúvstvie.', pt: 'Amanhã cedo escrevo como estou me sentindo.' }
      ],
      exercise: 'Redija uma mensagem breve avisando sua equipe que precisará repousar hoje.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Emergências e pedido imediato de socorro',
      focus: 'Em países de língua russa e na Europa, o número único de emergência é 112 (ambulância também 103 na Rússia).',
      examples: [
        { target: 'Вызовите, пожалуйста, скорую помощь!', translit: 'Výzovite, pajáluista, skóruiu pómach!', pt: 'Chame uma ambulância, por favor!' },
        { target: 'На перекрёстке произошла авария.', translit: 'Na perekróstke praizachlá aváriia.', pt: 'Aconteceu um acidente no cruzamento.' },
        { target: 'Человек в сознании, но чувствует слабость.', translit: 'Tchelavék v saznánii, no tchúvstvuet slábost.', pt: 'A pessoa está consciente, mas sente fraqueza.' },
        { target: 'Где здесь ближайшая аптечка?', translit: 'Gdié zdés blijáichaia aptétchka?', pt: 'Onde fica o kit de primeiros socorros mais próximo?' },
        { target: 'Помогите, пожалуйста, это срочно!', translit: 'Pamagíte, pajáluista, éto srótchno!', pt: 'Ajude, por favor, é urgente!' }
      ],
      exercise: 'Decore e fale em voz alta "Вызовите скорую помощь!" e o endereço onde você está.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, descanso e estresse',
      focus: 'Verbos reflexivos de recuperação: отдыхать (descansar), расслабляться (relaxar), высыпаться (dormir o suficiente).',
      examples: [
        { target: 'После долгой недели мне нужно хорошо отдохнуть.', translit: 'Pósle dólgoi nedéli mnié nújno kharachó atdakhnút.', pt: 'Depois de uma semana longa preciso descansar bem.' },
        { target: 'Когда я мало сплю, трудно сосредоточиться.', translit: 'Kagda ia málo spliú, trúdno sasredatótchitsia.', pt: 'Quando durmo pouco, é difícil me concentrar.' },
        { target: 'Короткая прогулка помогает снять напряжение.', translit: 'Karótkaia pragúlka pamagáet sniát napriajénie.', pt: 'Uma caminhada curta ajuda a aliviar a tensão.' },
        { target: 'Перед сном я убираю телефон в другую комнату.', translit: 'Péred snom ia ubiráiu telefón v drugúiu kómnatu.', pt: 'Antes de dormir guardo o celular em outro cômodo.' },
        { target: 'Сегодня я чувствую себя намного спокойнее.', translit: 'Sevódnia ia tchúvstvuiu sebiá namnógo spakóineie.', pt: 'Hoje me sinto bem mais calmo.' }
      ],
      exercise: 'Escreva dois hábitos que ajudam você a recuperar energia.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Esportes e hábitos saudáveis',
      focus: 'Use "заниматься + instrumental" para modalidades esportivas: заниматься спортом, плаванием, бегом.',
      examples: [
        { target: 'Я хожу в тренажёрный зал три раза в неделю.', translit: 'Ia khajú v trenajórnyi zal tri ráza v nedéliu.', pt: 'Vou à academia três vezes por semana.' },
        { target: 'Перед бегом обязательно нужно размяться.', translit: 'Péred bégom abiazátelno nújno razmiátsia.', pt: 'Antes de correr é indispensável alongar e aquecer.' },
        { target: 'Летом я часто занимаюсь плаванием.', translit: 'Létom ia tchásto zanimáius plávaniem.', pt: 'No verão pratico natação com frequência.' },
        { target: 'После тренировки я пью много чистой воды.', translit: 'Pósle treniróvki ia piú mnógo tchístoi vadý.', pt: 'Depois do treino bebo bastante água limpa.' },
        { target: 'Движение каждый день отлично улучшает настроение.', translit: 'Dvijénie kájdyi dién atlítchno ulutchcháet nastraénie.', pt: 'Movimento todo dia melhora muito o humor.' }
      ],
      exercise: 'Conte qual atividade física você pratica ou gostaria de começar usando "заниматься".'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Alergias e restrições alimentares',
      focus: 'A preposição obrigatória é "аллергия на + acusativo" (аллергия на орехи, на пыльцу, на лактозу).',
      examples: [
        { target: 'У меня сильная аллергия на арахис.', translit: 'U meniá sílnaia allergíia na arákhis.', pt: 'Eu tenho alergia forte a amendoim.' },
        { target: 'Весной у многих людей начинается аллергия на пыльцу.', translit: 'Vesnói u mnógikh liudéi natchináetsia allergíia na pyltsú.', pt: 'Na primavera muita gente começa a ter alergia a pólen.' },
        { target: 'Пожалуйста, покажите состав на упаковке.', translit: 'Pajáluista, pakajíte sastáv na upakóvke.', pt: 'Por favor, mostre os ingredientes na embalagem.' },
        { target: 'Этот десерт не содержит глютена?', translit: 'Étot desért ne sadérjit gliuténa?', pt: 'Esta sobremesa não contém glúten?' },
        { target: 'На всякий случай лекарство всегда со мной.', translit: 'Na vsiákii slútchai lekárstvo vsegdá sa mnói.', pt: 'Por precaução o remédio está sempre comigo.' }
      ],
      exercise: 'Escreva uma frase perguntando se um prato contém determinado ingrediente alergênico.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Dando conselhos práticos',
      focus: 'Suavize recomendações com "Вам лучше..." (É melhor você...) ou "Я советую..." (Eu aconselho...).',
      examples: [
        { target: 'Вам лучше лечь пораньше сегодня.', translit: 'Vam lútchche létch paránche sevódnia.', pt: 'É melhor você deitar mais cedo hoje.' },
        { target: 'Я советую пить тёплый чай с имбирём.', translit: 'Ia savétuiu pit tióplyi tchái s imbirióm.', pt: 'Eu aconselho beber chá quente com gengibre.' },
        { target: 'На вашем месте я бы проверил это у врача.', translit: 'Na váchem méste ia by pravéril éto u vratchá.', pt: 'No seu lugar eu verificaria isso com um médico.' },
        { target: 'Делайте короткие перерывы каждый час.', translit: 'Délaite karótkie pererývy kájdyi tchas.', pt: 'Faça pausas curtas a cada hora.' },
        { target: 'Не игнорируйте сигналы усталости.', translit: 'Ne ignoríruite signály ustálosti.', pt: 'Não ignore os sinais de cansaço.' }
      ],
      exercise: 'Dê dois conselhos simples a um amigo que está trabalhando até tarde demais.'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Seguro, polícia e perda de documentos',
      focus: 'Expressões para resolver imprevistos: обратиться в полицию (procurar a polícia), заявление (registro/declaração), страховой случай (sinistro).',
      examples: [
        { target: 'Я хочу подать заявление об утере документа.', translit: 'Ia khatchú padát zaiavlénie ab utére dakuménta.', pt: 'Quero fazer um registro de perda de documento.' },
        { target: 'Эта страховка покрывает расходы за границей?', translit: 'Éta strakhóvka pakryváet raskhódy za granítsei?', pt: 'Este seguro cobre despesas no exterior?' },
        { target: 'Сохраните все чеки для компенсации.', translit: 'Sakhraníte vse tchéki dlia kampensátsii.', pt: 'Guarde todos os recibos para reembolso.' },
        { target: 'Когда будет готова справка?', translit: 'Kagda búdet gatóva správka?', pt: 'Quando o comprovante oficial ficará pronto?' },
        { target: 'Сначала я позвонил в банк и заблокировал карту.', translit: 'Snatchála ia pazvaníl v bank i zablakíroval kártu.', pt: 'Primeiro liguei para o banco e bloqueei o cartão.' }
      ],
      exercise: 'Descreva em duas frases o que você faria primeiro se perdesse o passaporte em viagem.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Rotina de estudos e aprendizado de idiomas',
      focus: 'Conecte causa e motivo com "потому что" (porque): Я занимаюсь утром, потому что так легче запомнить.',
      examples: [
        { target: 'Я учу русский каждый день, потому что важна система.', translit: 'Ia utchú rússkii kájdyi dién, patamú chto vajná sistéma.', pt: 'Estudo russo todo dia porque constância é importante.' },
        { target: 'Новые слова я записываю сразу в предложениях.', translit: 'Nóvyie slavá ia zapísyvaiu srázu v predlajéniiakh.', pt: 'Anoto palavras novas diretamente em frases.' },
        { target: 'Понимать речь на слух стало заметно легче.', translit: 'Panimát rietch na slukh stálo zamétno légtche.', pt: 'Entender a fala de ouvido ficou visivelmente mais fácil.' },
        { target: 'По воскресеньям я повторяю материал за неделю.', translit: 'Pa vaskreséniam ia pavtariáiu materiál za nedéliu.', pt: 'Aos domingos reviso o material da semana.' },
        { target: 'Ошибки помогают быстрее заметить слабые места.', translit: 'Achíbki pamagáiut bystréie zamétit slábyie mestá.', pt: 'Os erros ajudam a notar mais rápido os pontos fracos.' }
      ],
      exercise: 'Escreva uma frase com "потому что" explicando por que você estuda russo.'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Aulas e dúvidas com o professor',
      focus: 'Use "Объясните, пожалуйста..." (Explique, por favor...) e "Правильно ли я понял..." (Entendi corretamente...).',
      examples: [
        { target: 'Объясните, пожалуйста, разницу между этими словами.', translit: 'Abiasníte, pajáluista, ráznitsu méjdu étimi slavámi.', pt: 'Explique, por favor, a diferença entre estas palavras.' },
        { target: 'Правильно ли я понял это правило?', translit: 'Právilno li ia pónial éto právilo?', pt: 'Eu entendi corretamente esta regra?' },
        { target: 'Можно привести короткий пример из жизни?', translit: 'Mójno privestí karótkii primér iz jízni?', pt: 'Pode dar um exemplo curto do dia a dia?' },
        { target: 'Когда нужно сдать домашнее задание?', translit: 'Kagda nújno zdat damáchneie zadánie?', pt: 'Quando é preciso entregar a tarefa de casa?' },
        { target: 'Третий пункт в упражнении мне пока неясен.', translit: 'Trétii punkt v uprajnénii mnié paká neiásen.', pt: 'O terceiro item do exercício ainda não está claro para mim.' }
      ],
      exercise: 'Formule uma pergunta polida pedindo um exemplo extra de uma regra difícil.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, arquivos e trabalho digital',
      focus: 'Verbos digitais úteis: сохранить (salvar), удалить (apagar), скачать (baixar), загрузить (enviar/subir), распечатать (imprimir).',
      examples: [
        { target: 'Сохраните документ на компьютер и в облако.', translit: 'Sakhraníte dakumént na kampiúter i v óblako.', pt: 'Salve o documento no computador e na nuvem.' },
        { target: 'Я случайно удалил нужный файл.', translit: 'Ia slutcháino udalíl nújnyi fáil.', pt: 'Eu apaguei sem querer o arquivo necessário.' },
        { target: 'Ссылку на общую папку я отправил в чат.', translit: 'Ssýlku na óbchuiu pápku ia atprávil v tchat.', pt: 'Enviei o link da pasta compartilhada no chat.' },
        { target: 'Принтер перестал подключаться к ноутбуку.', translit: 'Prínter perestál padkliutchátsia k noutbúku.', pt: 'A impressora parou de conectar ao notebook.' },
        { target: 'Мне нужно скачать свежую версию отчёта.', translit: 'Mnié nújno skatchát svéjuiu vérsiiu attchióta.', pt: 'Preciso baixar a versão mais recente do relatório.' }
      ],
      exercise: 'Escreva três instruções curtas usando сохранить, скачать e загрузить.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Internet, Wi-Fi e quedas na chamada',
      focus: 'Frases essenciais para reuniões online: "Плохо слышно" (está ruim de ouvir), "связь прерывается" (conexão caindo).',
      examples: [
        { target: 'Извините, вас плохо слышно, связь прерывается.', translit: 'Izviníte, vas plókho slýchno, sviaz preryváetsia.', pt: 'Desculpe, estou ouvindo mal você, a conexão está caindo.' },
        { target: 'Вы пробовали перезагрузить роутер?', translit: 'Vy próbovali perezagruzít róuter?', pt: 'Você tentou reiniciar o roteador?' },
        { target: 'У меня отключился микрофон в браузере.', translit: 'U meniá atkliutchílsia mikrafón v bráuzere.', pt: 'Meu microfone desligou no navegador.' },
        { target: 'Я выключу камеру, чтобы звук был стабильным.', translit: 'Ia výkliutchu kámeru, chtóby zvuk byl stabílnym.', pt: 'Vou desligar a câmera para o áudio ficar estável.' },
        { target: 'Страница загружается очень медленно сегодня.', translit: 'Stranítsa zagrujáetsia ótchen médlenno sevódnia.', pt: 'A página está carregando muito devagar hoje.' }
      ],
      exercise: 'Escreva uma frase avisando que vai desligar a câmera por instabilidade na rede.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança digital e proteção de senhas',
      focus: 'Termos técnicos diretos: пароль (senha), двухфакторная аутентификация, резервная копия (backup), доступ (acesso).',
      examples: [
        { target: 'Используйте сложный и уникальный пароль для каждого сайта.', translit: 'Ispólzuite slójnyi i unikálnyi paról dlia kájdova sáita.', pt: 'Use uma senha forte e única para cada site.' },
        { target: 'Я включил двухфакторную защиту на почте.', translit: 'Ia vkliutchíl dvukhfáktornuiu zachítu na pótchte.', pt: 'Ativei a proteção em dois fatores no e-mail.' },
        { target: 'Никогда не переходите по странным ссылкам из писем.', translit: 'Nikagdá ne perekhodíte pa stránnym ssýlkam iz písem.', pt: 'Nunca clique em links estranhos vindos de e-mails.' },
        { target: 'Это приложение запрашивает слишком много разрешений.', translit: 'Éto prilajénie zapráchivaet slíchkom mnógo razrechénii.', pt: 'Este aplicativo solicita permissões demais.' },
        { target: 'Резервная копия создаётся автоматически каждую ночь.', translit: 'Rezérvnaia kópiia sazdaiótsia avtomatítcheski kájduiu notch.', pt: 'O backup é criado automaticamente toda noite.' }
      ],
      exercise: 'Liste dois cuidados de segurança digital em russo.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais e atenção no dia a dia',
      focus: 'Use "что" (que) para introduzir percepções e opiniões: Я замечаю, что... Мне кажется, что...',
      examples: [
        { target: 'Я замечаю, что без уведомлений работаю спокойнее.', translit: 'Ia zametcháiu, chto bes uvedamlénii rabótaiu spakóineie.', pt: 'Percebo que sem notificações trabalho com mais calma.' },
        { target: 'На этом канале много коротких практических советов.', translit: 'Na étom kanále mnógo karótkikh praktítcheskikh savétov.', pt: 'Neste canal há muitas dicas curtas e práticas.' },
        { target: 'Я ограничиваю время в телефоне перед сном.', translit: 'Ia agranítchivaiu vrémia v telefóne péred snom.', pt: 'Eu limito o tempo no celular antes de dormir.' },
        { target: 'Перед репостом всегда проверяйте источник новости.', translit: 'Péred repóstom vsegdá praveriáite istótchnik nóvosti.', pt: 'Antes de repostar, verifique sempre a fonte da notícia.' },
        { target: 'Этот ролик оказался неожиданно полезным.', translit: 'Étot rólik akazálsia neajídanne paléznym.', pt: 'Este vídeo se mostrou inesperadamente útil.' }
      ],
      exercise: 'Escreva uma opinião curta começando com "Я замечаю, что...".'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e produtividade',
      focus: 'Use "чтобы + infinitivo" (para fazer algo) ao explicar finalidade de ferramentas e fluxos digitais.',
      examples: [
        { target: 'Я использую искусственный интеллект, чтобы быстрее готовить черновики.', translit: 'Ia ispólzuiu iskússtvennyi intellékt, chtóby bystréie gatóvit tchernavikí.', pt: 'Uso inteligência artificial para preparar rascunhos mais rápido.' },
        { target: 'Автоматизация экономит время на однотипных задачах.', translit: 'Avtomatizátsiia ekanómit vrémia na adnatípnykh zadátchakh.', pt: 'A automação economiza tempo em tarefas repetitivas.' },
        { target: 'Любой результат всегда нужно проверять вручную.', translit: 'Liubói rezultát vsegdá nújno praveriát vrutchnúiu.', pt: 'Qualquer resultado precisa sempre ser revisado manualmente.' },
        { target: 'Чёткий запрос помогает получить более точный ответ.', translit: 'Tchiótkii zaprós pamagáet palutchít bóleie tótchnyi atvét.', pt: 'Um pedido claro ajuda a obter uma resposta mais precisa.' },
        { target: 'Так остаётся больше сил на главные решения.', translit: 'Tak astaiótsia bólche sil na glávnyie rechénia.', pt: 'Assim sobra mais energia para as decisões principais.' }
      ],
      exercise: 'Escreva uma frase com "чтобы" explicando como uma ferramenta digital economiza seu tempo.'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Resumindo notícias, artigos e podcasts',
      focus: 'Use "По данным отчёта..." (Segundo o relatório...) e "В выпуске речь идёт о..." (No episódio fala-se sobre...).',
      examples: [
        { target: 'В этом подкасте речь идёт о работе будущего.', translit: 'V étom padkáste rietch idiót a rabóte búducheva.', pt: 'Neste podcast fala-se sobre o trabalho do futuro.' },
        { target: 'По данным статьи, спрос на удалёнку растёт.', translit: 'Pa dánnym statii, spros na udaliónku rastiót.', pt: 'Segundo o artigo, a procura por trabalho remoto cresce.' },
        { target: 'Утром я слушаю краткий обзор новостей.', translit: 'Útrom ia slúchaiu krátkii abzór navastéi.', pt: 'De manhã eu ouço um breve resumo de notícias.' },
        { target: 'Главную мысль можно сформулировать в двух фразах.', translit: 'Glávnuiu mysl mójno sfarmulírovat v dvúkh frázakh.', pt: 'A ideia principal pode ser formulada em duas frases.' },
        { target: 'Важно обращать внимание на дату публикации.', translit: 'Vájno abrachát vnimánie na dátu publikátsii.', pt: 'É importante prestar atenção à data da publicação.' }
      ],
      exercise: 'Resuma em uma frase o assunto principal de algo que você leu hoje.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e registro de erros',
      focus: 'Para relatar um bug, seja objetivo: quando começou, qual mensagem aparece e o que está anexado.',
      examples: [
        { target: 'После обновления приложение перестало открываться.', translit: 'Pósle abnavlénia prilajénie perestálo atkryvátsia.', pt: 'Depois da atualização o aplicativo parou de abrir.' },
        { target: 'Я прикрепил скриншот с текстом ошибки.', translit: 'Ia prikrepíl skrinchót s tékstom achíbki.', pt: 'Anexei uma captura de tela com o texto do erro.' },
        { target: 'Проблема возникает только на телефоне.', translit: 'Prabléma vaznikáet tólko na telefóne.', pt: 'O problema acontece apenas no celular.' },
        { target: 'Подскажите, пожалуйста, номер моего обращения.', translit: 'Padskajíte, pajáluista, nómer maevó abrachénia.', pt: 'Informe o número do meu chamado, por favor.' },
        { target: 'Перезапуск системы полностью решил вопрос.', translit: 'Perezápusk sistémy pólnostiu rechíl vaprós.', pt: 'Reiniciar o sistema resolveu completamente a questão.' }
      ],
      exercise: 'Escreva um relato breve de erro técnico mencionando captura de tela em anexo.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Autonomia nos estudos e metas trimestrais',
      focus: 'Use "если" (se) para definir planos realistas com resultado claro.',
      examples: [
        { target: 'Если заниматься по двадцать минут, прогресс будет стабильным.', translit: 'Iésli zanimátsia pa dvádtsat minút, pragrés búdet stabílnym.', pt: 'Se praticar vinte minutos, o progresso será estável.' },
        { target: 'К концу июня хочу свободно вести бытовые диалоги.', translit: 'K kantsú iúnia khatchú svabódno vestí bytavýie dialógi.', pt: 'Até o fim de junho quero conduzir diálogos cotidianos com fluidez.' },
        { target: 'Короткая проверка раз в неделю показывает результат.', translit: 'Karótkaia pravérka raz v nedéliu pakázyvaet rezultát.', pt: 'Uma checagem curta uma vez por semana mostra o resultado.' },
        { target: 'Сейчас я уделяю больше внимания живому произношению.', translit: 'Seitchás ia udeliáiu bólche vnimánia jivómu praiznachéniu.', pt: 'Agora dedico mais atenção à pronúncia natural.' },
        { target: 'Главное — не останавливаться после сложного дня.', translit: 'Glávnoie — ne astanávlivatsia pósle slójnova dniá.', pt: 'O principal é não parar depois de um dia difícil.' }
      ],
      exercise: 'Defina sua meta de russo para os próximos 90 dias usando "если".'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentando cargo e responsabilidades',
      focus: 'Use "Я отвечаю за + acusativo" (Sou responsável por...) e "Я занимаюсь + instrumental" (Eu trabalho com...).',
      examples: [
        { target: 'Я отвечаю за координацию поставщиков и сроков.', translit: 'Ia atvetcháiu za kaardinátsiiu pastavchikóv i srókov.', pt: 'Sou responsável pela coordenação dos fornecedores e prazos.' },
        { target: 'В своей роли я занимаюсь анализом качества.', translit: 'V svaéi róli ia zanimáius análizom kátchestva.', pt: 'Na minha função eu cuido da análise de qualidade.' },
        { target: 'Мы тесно сотрудничаем с отделом продаж.', translit: 'My tésno satrúdnitchaem s atdélom pradáj.', pt: 'Colaboramos estreitamente com o setor de vendas.' },
        { target: 'В нашей команде сейчас семь специалистов.', translit: 'V náchei kamánde seitchás sem spetsialístov.', pt: 'Na nossa equipe há atualmente sete especialistas.' },
        { target: 'По вторникам я веду короткую рабочую планёрку.', translit: 'Pa vtórnikam ia vedú karótkuiu rabótchuiu planiórku.', pt: 'Às terças-feiras conduzo uma reunião curta de alinhamento.' }
      ],
      exercise: 'Apresente seu trabalho atual em duas frases usando "Я отвечаю за..." e "Я занимаюсь...".'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrindo reuniões com pauta clara',
      focus: 'Estruture o início da reunião citando pauta ("повестка"), objetivo ("цель") e tempo disponível.',
      examples: [
        { target: 'Спасибо, что все подключились вовремя.', translit: 'Spasíba, chto vse padkliutchílis vóvremia.', pt: 'Obrigado por todos se conectarem no horário.' },
        { target: 'Давайте быстро пройдём по сегодняшней повестке.', translit: 'Daváite býstro praidióm pa sevódniachnei pavéstke.', pt: 'Vamos passar rapidamente pela pauta de hoje.' },
        { target: 'У нас есть ровно тридцать минут на обсуждение.', translit: 'U nas iést róvno trídtsat minút na absujdénie.', pt: 'Temos exatamente trinta minutos para a discussão.' },
        { target: 'Цель встречи — согласовать план на следующий месяц.', translit: 'Tsel vstrétchi — saglasavát plan na sléduiuchii mésiats.', pt: 'O objetivo da reunião é alinhar o plano do próximo mês.' },
        { target: 'Есть ли дополнения перед началом?', translit: 'Iést li dapalnénia péred natchálom?', pt: 'Há algum acréscimo antes de começarmos?' }
      ],
      exercise: 'Abra uma reunião fictícia dizendo o objetivo e a duração total.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Participando e concordando com respeito',
      focus: 'Entre na discussão com frases elegantes como "Можно добавить?" e "Полностью согласен".',
      examples: [
        { target: 'Можно добавить один важный момент?', translit: 'Mójno dabávit adín vájnyi mamént?', pt: 'Posso acrescentar um ponto importante?' },
        { target: 'Я полностью согласен с вашим предложением.', translit: 'Ia pólnostiu saglásen s váchim predlajéniem.', pt: 'Concordo totalmente com a sua proposta.' },
        { target: 'Давайте вернёмся к этому вопросу чуть позже.', translit: 'Daváite verniómsia k étomu vaprósu tchut pózje.', pt: 'Vamos voltar a esta questão um pouco mais tarde.' },
        { target: 'Мне нравится подход, но я уточню детали.', translit: 'Mnié nrávitsia padkhód, no ia utatchniú detáli.', pt: 'Gosto da abordagem, mas vou conferir os detalhes.' },
        { target: 'Спасибо за чёткое объяснение ситуации.', translit: 'Spasíba za tchiótkoie abiasnénie situátsii.', pt: 'Obrigado pela explicação clara da situação.' }
      ],
      exercise: 'Escreva uma forma polida de pedir a palavra e concordar com um colega.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Status de projeto, marcos e atrasos',
      focus: 'Use "по графику" (no prazo), "задерживается" (está atrasado) e "выполнено" (concluído).',
      examples: [
        { target: 'Первый этап идёт строго по графику.', translit: 'Pérvyi etáp idiót strógo pa gráfiku.', pt: 'A primeira etapa está seguindo rigorosamente no prazo.' },
        { target: 'Согласование, к сожалению, задерживается до четверга.', translit: 'Saglasavánie, k sajaléniu, zadérjivaetsia da tchetvergá.', pt: 'A aprovação infelizmente está atrasada até quinta-feira.' },
        { target: 'Тестирование новой функции успешно завершено.', translit: 'Testírovanie nóvoi fúnktsii uspéchno zaverchenó.', pt: 'O teste da nova funcionalidade foi concluído com sucesso.' },
        { target: 'Следующий шаг зависит от данных клиента.', translit: 'Sléduiuchii chag zavísit at dánnykh kliénta.', pt: 'O próximo passo depende dos dados do cliente.' },
        { target: 'До конца недели закроем все открытые правки.', translit: 'Da kantsá nedéli zakróem vse atkrýtyie právki.', pt: 'Até o fim da semana fecharemos todas as revisões abertas.' }
      ],
      exercise: 'Relate o andamento de um projeto dizendo o que terminou e o que aguarda aprovação.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'E-mails corporativos objetivos',
      focus: 'No russo corporativo, "во вложении" significa em anexo e "С уважением" encerra a maioria dos e-mails formais.',
      examples: [
        { target: 'Во вложении направляю обновлённую презентацию.', translit: 'Va vlajénii napravliáiu abnavliónnuiu prezentátsiiu.', pt: 'Em anexo envio a apresentação atualizada.' },
        { target: 'Благодарю за оперативный ответ.', translit: 'Blagadáriu za aperatívnyi atvét.', pt: 'Agradeço pela resposta ágil.' },
        { target: 'Подскажите, когда удобно получить обратную связь?', translit: 'Padskajíte, kagda udóbno palutchít abrátnuiu sviaz?', pt: 'Informe quando fica bom receber um retorno, por favor.' },
        { target: 'Буду держать вас в курсе всех изменений.', translit: 'Búdu derját vas v kúrse vsekh izmenénii.', pt: 'Vou manter você atualizado sobre todas as mudanças.' },
        { target: 'Если появятся вопросы, пишите в любое время.', translit: 'Iésli paiáviatsia vaprósy, pichíte v liubóie vrémia.', pt: 'Se surgirem dúvidas, escreva a qualquer momento.' }
      ],
      exercise: 'Escreva um e-mail curto de três linhas encaminhando um arquivo em anexo.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Delegando tarefas e prioridades',
      focus: 'Seja específico com prazo ("до завтра"), responsável e próximo aviso ("дай знать, когда...").',
      examples: [
        { target: 'Обнови, пожалуйста, таблицу до завтрашнего обеда.', translit: 'Abnaví, pajáluista, tablítsu da závtrachneva abiéda.', pt: 'Atualize a planilha até o almoço de amanhã, por favor.' },
        { target: 'Эта задача — главный приоритет на неделю.', translit: 'Éta zadátcha — glávnyi priaritét na nedéliu.', pt: 'Esta tarefa é a prioridade principal da semana.' },
        { target: 'Согласуй правки с Анной перед отправкой.', translit: 'Saglasúi právki s Ánnoi péred atprávkoi.', pt: 'Alinhe as revisões com a Anna antes de enviar.' },
        { target: 'Кто сегодня подготовит краткое резюме встречи?', translit: 'Kto sevódnia padgatóvit krátkoie reziumé vstrétchi?', pt: 'Quem vai preparar hoje o resumo curto da reunião?' },
        { target: 'Напиши, пожалуйста, как только черновик будет готов.', translit: 'Napichí, pajáluista, kak tólko tchernavík búdet gatóv.', pt: 'Avise quando o rascunho estiver pronto, por favor.' }
      ],
      exercise: 'Delegue uma tarefa dizendo ação, pessoa envolvida e prazo.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Feedback construtivo',
      focus: 'Destaque primeiro o que funcionou bem na entrega e sugira um ajuste específico para a próxima versão.',
      examples: [
        { target: 'Структура ваших слайдов получилась очень наглядной.', translit: 'Struktúra váchikh sláidov palutchílas ótchen nagliádnoi.', pt: 'A estrutura dos seus slides ficou muito clara visualmente.' },
        { target: 'В следующий раз лучше предупредить о рисках заранее.', translit: 'V sléduiuchii raz lútchche predupredít a rískakh zaráneie.', pt: 'Da próxima vez é melhor avisar sobre riscos antes.' },
        { target: 'Мне понравилось, как спокойно вы ответили на вопросы.', translit: 'Mnié panrávilos, kak spakóino vy atvétili na vaprósy.', pt: 'Gostei de como você respondeu às perguntas com calma.' },
        { target: 'Предлагаю немного сократить вступление.', translit: 'Predlagáiu nemnógo sakratít vstuplénie.', pt: 'Sugiro encurtar um pouco a introdução.' },
        { target: 'Спасибо за честный отзыв, я это учту.', translit: 'Spasíba za tchéstnyi ótzyv, ia éto utchtú.', pt: 'Obrigado pelo retorno honesto, vou levar isso em conta.' }
      ],
      exercise: 'Escreva um feedback com um elogio concreto e uma sugestão objetiva.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Números, métricas e resultados',
      focus: 'Verbos úteis para relatórios: вырос (cresceu), снизился (caiu), составляет (equivale a), растёт (está crescendo).',
      examples: [
        { target: 'Выручка выросла на двенадцать процентов за год.', translit: 'Výrutchka výrasla na dvenádtsat pratséntov za god.', pt: 'O faturamento cresceu doze por cento no ano.' },
        { target: 'Среднее время ответа снизилось до двух часов.', translit: 'Srédneie vrémia atvéta snízilos da dvúkh tchasóv.', pt: 'O tempo médio de resposta caiu para duas horas.' },
        { target: 'Удовлетворённость клиентов держится выше девяноста процентов.', translit: 'Udavletvariónnost kliéntov dérjitsia výche devianósta pratséntov.', pt: 'A satisfação dos clientes se mantém acima de noventa por cento.' },
        { target: 'На графике видно устойчивый рост этого канала.', translit: 'Na gráfike vídno ustóitchivyi rost étova kanála.', pt: 'No gráfico vê-se um crescimento sustentável deste canal.' },
        { target: 'Общий бюджет проекта составляет десять тысяч евро.', translit: 'Óbchii biudjét proiékta sastavliáet désiat týsiatch iévro.', pt: 'O orçamento total do projeto equivale a dez mil euros.' }
      ],
      exercise: 'Crie duas frases analisando um indicador que subiu e outro que diminuiu.'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Trabalho remoto e fuso horário',
      focus: 'Deixe explícito seu horário online usando "часовой пояс" (fuso horário) e "на связи" (disponível/online).',
      examples: [
        { target: 'Из-за разницы во времени я на связи с двух часов дня.', translit: 'Iz-za ráznitsy va vrémeni ia na sviázi s dvúkh tchasóv dniá.', pt: 'Por causa da diferença de fuso estou disponível a partir das duas da tarde.' },
        { target: 'По средам я обычно работаю удалённо.', translit: 'Pa srédam ia abýtchno rabótaiu udaliónno.', pt: 'Às quartas-feiras normalmente trabalho remotamente.' },
        { target: 'Я уже настроил автоответ на время отпуска.', translit: 'Ia ujé nastróil avtaatvét na vrémia ótpuska.', pt: 'Já configurei a resposta automática para o período de férias.' },
        { target: 'По срочным вопросам лучше писать в рабочий чат.', translit: 'Pa srótchnym vaprósam lútchche pisát v rabótchii tchat.', pt: 'Para assuntos urgentes é melhor escrever no chat de trabalho.' },
        { target: 'Сегодня я заканчиваю рабочий день в пять.', translit: 'Sevódnia ia zakántchivaiu rabótchii dién v piat.', pt: 'Hoje encerro meu dia de trabalho às cinco.' }
      ],
      exercise: 'Escreva uma mensagem informando sua faixa de disponibilidade considerando o fuso.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerrando reuniões com próximos passos',
      focus: 'Feche o encontro resumindo decisões, responsáveis e data do próximo contato.',
      examples: [
        { target: 'Подведу короткий итог нашей встречи.', translit: 'Padvedú karótkii itóg náchei vstrétchi.', pt: 'Vou fazer um breve resumo da nossa reunião.' },
        { target: 'Протокол я пришлю всем сегодня до вечера.', translit: 'Pratakól ia prichliú vsem sevódnia da vétchera.', pt: 'Enviarei a ata a todos hoje até a noite.' },
        { target: 'Игорь уточнит смету и вернётся в среду.', translit: 'Ígor utatchnít smétu i verniótsia v srédu.', pt: 'Igor vai confirmar o orçamento e retorna na quarta-feira.' },
        { target: 'Следующий созвон состоится через две недели.', translit: 'Sléduiuchii sazvón sastaítsia tcheréz dvé nedéli.', pt: 'A próxima chamada acontece daqui a duas semanas.' },
        { target: 'Спасибо всем за продуктивную работу!', translit: 'Spasíba vsem za praduktívnuiu rabótu!', pt: 'Obrigado a todos pelo trabalho produtivo!' }
      ],
      exercise: 'Redija três linhas encerrando uma reunião com decisão, dono da tarefa e data.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Resumo profissional e currículo',
      focus: 'Apresente experiência em números claros: "У меня пять лет опыта в..." (Tenho cinco anos de experiência em...).',
      examples: [
        { target: 'У меня пять лет опыта в разработке программ.', translit: 'U meniá piat let ópyta v razrabótke pragrámm.', pt: 'Tenho cinco anos de experiência em desenvolvimento de software.' },
        { target: 'На прошлом месте я руководил небольшой командой.', translit: 'Na próchlom méste ia rukavadíl nebalchói kamándoi.', pt: 'No meu último cargo liderei uma equipe pequena.' },
        { target: 'Моя специализация — автоматизация и улучшение процессов.', translit: 'Maiá spetsializátsiia — avtomatizátsiia i ulutchchénie pratséssov.', pt: 'Minha especialização é automação e melhoria de processos.' },
        { target: 'Я окончил университет по специальности экономика.', translit: 'Ia akóntchil universitiét pa spetsiálnosti ekanómika.', pt: 'Me formei na universidade em economia.' },
        { target: 'Портфолио и рекомендации готов отправить по запросу.', translit: 'Partfólio i rekamendátsii gatóv atprávit pa zaprósu.', pt: 'Estou pronto para enviar portfólio e recomendações sob pedido.' }
      ],
      exercise: 'Escreva três frases diretas resumindo sua experiência para o LinkedIn.'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Respostas clássicas de entrevista',
      focus: 'Organize histórias profissionais em sequência lógica: сначала (primeiro), затем (depois), в итоге (por fim).',
      examples: [
        { target: 'Моя сильная сторона — спокойно разбирать сложные задачи.', translit: 'Maiá sílnaia staraná — spakóino razbirát slójnyie zadátchi.', pt: 'Meu ponto forte é destrinchar tarefas complexas com calma.' },
        { target: 'Сначала я изучил проблему и поговорил с командой.', translit: 'Snatchála ia izutchíl prablému i pagavaríl s kamándoi.', pt: 'Primeiro analisei o problema e conversei com a equipe.' },
        { target: 'Затем мы упростили рабочий процесс в два раза.', translit: 'Zatém my uprastíli rabótchii pratséss v dva ráza.', pt: 'Depois simplificamos o fluxo de trabalho pela metade.' },
        { target: 'В итоге количество ошибок сократилось за месяц.', translit: 'V itóge kalítchestvo achíbok sakratílos za mésiats.', pt: 'No fim, o número de erros caiu em um mês.' },
        { target: 'Для меня важна открытая культура обратной связи.', translit: 'Dlia meniá vajná atkrýtaia kultúra abrátnoi sviázi.', pt: 'Para mim é importante uma cultura aberta de feedback.' }
      ],
      exercise: 'Conte uma realização profissional usando сначала, затем e в итоге.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Boas perguntas para o entrevistador',
      focus: 'Encerrar a entrevista com perguntas estratégicas demonstra preparo e visão de resultado.',
      examples: [
        { target: 'Как измеряется успех в этой роли через полгода?', translit: 'Kak izmeriáetsia uspékh v étoi róli tcheréz palgóda?', pt: 'Como o sucesso é medido nesta função após seis meses?' },
        { target: 'Какие задачи сейчас самые важные для команды?', translit: 'Kakíe zadátchi seitchás sámyie vájnyie dlia kamándy?', pt: 'Quais tarefas são as mais importantes para a equipe agora?' },
        { target: 'Как проходит адаптация нового сотрудника?', translit: 'Kak prakhódit adaptátsiia nóvova satrúdnika?', pt: 'Como funciona a adaptação de um novo colaborador?' },
        { target: 'Есть ли возможности для профессионального обучения?', translit: 'Iést li vazmójnosti dlia prafessianálnova abutchénia?', pt: 'Existem oportunidades de capacitação profissional?' },
        { target: 'Какими будут следующие этапы отбора?', translit: 'Kakími búdut sléduiuchie etápy atbóra?', pt: 'Quais serão as próximas etapas da seleção?' }
      ],
      exercise: 'Escolha duas perguntas desta lição e adapte para a sua área de atuação.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Salário, valor/hora e condições',
      focus: 'Domine termos de negociação: ожидания по зарплате (pretensão salarial), ставка (taxa/hora), проектная работа (freela).',
      examples: [
        { target: 'Мои ожидания по зарплате зависят от общих задач.', translit: 'Maí ajidánia pa zarpláte zavísiat at óbchikh zadátch.', pt: 'Minha pretensão salarial depende do escopo geral.' },
        { target: 'Для проектной работы я использую фиксированную ставку.', translit: 'Dlia proiéktnoi rabóty ia ispólzuiu fiksírovannuiu stávku.', pt: 'Para trabalho por projeto eu uso uma taxa fixa.' },
        { target: 'При долгосрочном сотрудничестве возможен пересмотр цены.', translit: 'Pri dalgasrótchnom satrúdnitchestve vazmójen peresmótr tsený.', pt: 'Em parcerias de longo prazo é possível revisar o valor.' },
        { target: 'Предусмотрен ли бюджет на обучение и технику?', translit: 'Predusmótren li biudjét na abutchénie i tékhniku?', pt: 'Existe verba prevista para cursos e equipamento?' },
        { target: 'Когда я смогу приступить к работе?', translit: 'Kagda ia smagú pristupít k rabóte?', pt: 'Quando poderei começar a trabalhar?' }
      ],
      exercise: 'Pratique responder de forma segura sobre sua pretensão ou valor de projeto.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Prospecção direta de clientes',
      focus: 'Atraia atenção citando algo concreto do site ou produto do cliente antes de pedir uma conversa rápida.',
      examples: [
        { target: 'Я давно слежу за вашим продуктом и его развитием.', translit: 'Ia davnó slejú za váchim pradúktom i ievó razvítiem.', pt: 'Acompanho seu produto e a evolução dele há bastante tempo.' },
        { target: 'Заметил, что мобильную версию можно заметно ускорить.', translit: 'Zamétil, chto mabílnuiu vérsiiu mójno zamétno uskórit.', pt: 'Notei que a versão móvel pode ser bastante acelerada.' },
        { target: 'Могу прислать короткий разбор без обязательств.', translit: 'Magú prislát karótkii razbór bes abiazátelstv.', pt: 'Posso enviar uma análise curta sem compromisso.' },
        { target: 'Есть ли у вас пятнадцать минут для знакомства?', translit: 'Iést li u vas piatnádtsat minút dlia znakómstva?', pt: 'Você teria quinze minutos para nos conhecermos?' },
        { target: 'Ничего страшного, если задача сейчас неактуальна.', translit: 'Nitchevó stráchnova, iésli zadátcha seitchás neaktuálna.', pt: 'Sem problema se essa demanda não for prioridade agora.' }
      ],
      exercise: 'Redija uma mensagem curta oferecendo sua habilidade principal a um cliente.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Escopo, entregas e limites de revisão',
      focus: 'Proteja seu tempo detalhando o que está incluído ("входит в пакет") e quantas revisões cabem no valor.',
      examples: [
        { target: 'В пакет входят два круга правок.', translit: 'V pakét vkhódiat dva krúga právok.', pt: 'O pacote inclui duas rodadas de revisão.' },
        { target: 'Дополнительные функции мы оцениваем отдельно.', translit: 'Dapalnítelnyie fúnktsii my atsénivaem atdélno.', pt: 'Funcionalidades extras nós orçamos separadamente.' },
        { target: 'Финальные тексты нужны к понедельнику для старта.', translit: 'Finálnyie téksty nujný k panedélniku dlia stárta.', pt: 'Preciso dos textos finais até segunda-feira para começar.' },
        { target: 'Статус всех задач открыт на общей доске.', translit: 'Státus vsekh zadátch atkrýt na óbchei daské.', pt: 'O status de todas as tarefas fica aberto no quadro comum.' },
        { target: 'Такой объём работ соответствует вашим ожиданиям?', translit: 'Takói abióm rabót saatvétstvuet váchim ajidániam?', pt: 'Esse escopo de trabalho atende às suas expectativas?' }
      ],
      exercise: 'Defina em três linhas o escopo de um serviço com número de revisões.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Negociando prazos e objeções de preço',
      focus: 'Em vez de cortar preço imediatamente, ajuste fases ou prazo com calma.',
      examples: [
        { target: 'При таком объёме я не смогу снизить стоимость.', translit: 'Pri takóm abióme ia ne smagú snízit stóimost.', pt: 'Com este escopo não consigo reduzir o valor.' },
        { target: 'Если начать с первого этапа, уложимся в бюджет.', translit: 'Iésli natchát s pérvova etápa, ulójimsia v biudjét.', pt: 'Se começarmos pela primeira fase, caberá no orçamento.' },
        { target: 'Срочный запуск потребует работы в выходные.', translit: 'Srótchnyi zápusk patrébuet rabóty v vykhodnýie.', pt: 'Um lançamento urgente exigirá trabalho no fim de semana.' },
        { target: 'Можно перенести старт на две недели позже.', translit: 'Mójno perenestí start na dvé nedéli pózje.', pt: 'Podemos adiar o início em duas semanas.' },
        { target: 'Для меня важно сохранить высокое качество результата.', translit: 'Dlia meniá vájno sakhranít vysókoie kátchestvo rezultáta.', pt: 'Para mim é importante manter a alta qualidade do resultado.' }
      ],
      exercise: 'Responda educadamente a um pedido de desconto propondo começar por uma fase menor.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contrato, sigilo e faturamento',
      focus: 'Palavras obrigatórias para freelas internacionais: договор (contrato), счёт на оплату (fatura), предоплата (adiantamento), соглашение о неразглашении (NDA).',
      examples: [
        { target: 'Направляю счёт со сроком оплаты четырнадцать дней.', translit: 'Napravliáiu schiót sa srókom apláty tchetýrnadtsat dnéi.', pt: 'Envio a fatura com prazo de pagamento de catorze dias.' },
        { target: 'Соглашение о неразглашении я изучил и подписал.', translit: 'Saglachénie a nerazglachénii ia izutchíl i padpisál.', pt: 'Revisei e assinei o acordo de confidencialidade.' },
        { target: 'Для запуска проекта нужна предоплата пятьдесят процентов.', translit: 'Dlia zápuska proiékta nujná predapláta piatdesiát pratséntov.', pt: 'Para iniciar o projeto é necessário um adiantamento de cinquenta por cento.' },
        { target: 'После поступления средств я сразу пришлю подтверждение.', translit: 'Pósle pastuplénia sredstv ia srázu prichliú padtverjdénie.', pt: 'Após a entrada do valor enviarei a confirmação imediatamente.' },
        { target: 'Реквизиты указаны внизу документа.', translit: 'Rekvizíty ukázany vnizú dakuménta.', pt: 'Os dados bancários estão indicados no rodapé do documento.' }
      ],
      exercise: 'Escreva duas frases enviando uma fatura e confirmando o prazo de vencimento.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Lidando com reclamações de forma profissional',
      focus: 'Peça desculpas pelo transtorno, informe prazo de correção e mostre o ajuste preventivo.',
      examples: [
        { target: 'Мне очень жаль, что возникла эта задержка.', translit: 'Mnié ótchen jal, chto vazníkla éta zadérjka.', pt: 'Sinto muito que tenha ocorrido este atraso.' },
        { target: 'Я понимаю ваше недовольство и уже исправляю ситуацию.', translit: 'Ia panimáiu váche nedavólstvo i ujé ispravliáiu situátsiiu.', pt: 'Entendo sua insatisfação e já estou corrigindo a situação.' },
        { target: 'К пяти часам вы получите обновлённый файл.', translit: 'K piatí tchasám vy palútchite abnavliónnyi fáil.', pt: 'Até as cinco horas você receberá o arquivo atualizado.' },
        { target: 'Я добавил дополнительную проверку, чтобы это не повторилось.', translit: 'Ia dabávil dapalnítelnuiu pravérku, chtóby éto ne pavtarílos.', pt: 'Adicionei uma verificação extra para que isso não se repita.' },
        { target: 'Благодарю за честный сигнал и терпение.', translit: 'Blagadáriu za tchéstnyi signál i terpénie.', pt: 'Agradeço pelo aviso honesto e pela paciência.' }
      ],
      exercise: 'Escreva uma resposta em três etapas para resolver um erro de entrega.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Networking, indicações e parcerias',
      focus: 'Use "оставаться на связи" (manter contato) e "рекомендовать" (indicar) para cultivar relações duradouras.',
      examples: [
        { target: 'Давайте оставаться на связи в профессиональной сети.', translit: 'Daváite astavátsia na sviázi v prafessianálnoi setí.', pt: 'Vamos manter contato na rede profissional.' },
        { target: 'Я с радостью порекомендую вас своим знакомым.', translit: 'Ia s rádostiu parekamendúiu vas svaím znakómym.', pt: 'Vou recomendar você com alegria aos meus conhecidos.' },
        { target: 'Работать вместе было действительно комфортно.', translit: 'Rabótat vméste byló deistvítelno kamfórtno.', pt: 'Trabalhar juntos foi realmente muito confortável.' },
        { target: 'Можно добавить этот кейс в моё портфолио?', translit: 'Mójno dabávit étot kéis v maió partfólio?', pt: 'Posso adicionar este caso ao meu portfólio?' },
        { target: 'В следующем месяце напишу вам с коротким обновлением.', translit: 'V sléduiúchem mésiatse napichú vam s karótkim abnavléniem.', pt: 'No próximo mês te escrevo com uma atualização breve.' }
      ],
      exercise: 'Peça permissão para divulgar um projeto concluído no seu portfólio.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Opiniões com nuances e equilíbrio',
      focus: 'Vá além de "Я думаю" usando "На мой взгляд" (a meu ver), "С одной стороны ... с другой стороны" (por um lado ... por outro).',
      examples: [
        { target: 'На мой взгляд, качество важнее скорости.', translit: 'Na mói vzgliád, kátchestvo vajnéie skórosti.', pt: 'A meu ver, qualidade é mais importante do que velocidade.' },
        { target: 'С одной стороны это дешевле, с другой — дольше.', translit: 'S adnói staraný éto dechévle, s drugói — dólche.', pt: 'Por um lado é mais barato, por outro leva mais tempo.' },
        { target: 'У меня сложилось впечатление, что стороны готовы к диалогу.', translit: 'U meniá slajílos vpetchetlénie, chto stórony gatóvy k dialógu.', pt: 'Tive a impressão de que os lados estão prontos para dialogar.' },
        { target: 'В целом я очень доволен итогом работы.', translit: 'V tsélom ia ótchen davólen itógom rabóty.', pt: 'No geral estou muito satisfeito com o resultado do trabalho.' },
        { target: 'Здесь нет одного простого решения.', translit: 'Zdés nét adnavó prastóva rechénia.', pt: 'Aqui não existe uma única solução simples.' }
      ],
      exercise: 'Dê sua opinião sobre estudo online usando "С одной стороны ... с другой...".'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contrastes com хотя e несмотря на',
      focus: '"хотя" (embora) liga orações com verbo; "несмотря на + acusativo" (apesar de) acompanha substantivo.',
      examples: [
        { target: 'Хотя шёл сильный дождь, все пришли вовремя.', translit: 'Khatiá chól sílnyi dojd, vse prichlí vóvremia.', pt: 'Embora chovesse forte, todos chegaram no horário.' },
        { target: 'Несмотря на усталость, я закончил урок.', translit: 'Nesmatriá na ustálost, ia zakóntchil urók.', pt: 'Apesar do cansaço, terminei a lição.' },
        { target: 'Тема сложная, но теперь она звучит гораздо понятнее.', translit: 'Téma slójnaia, no tepér aná zvutchít garázdo paniátneie.', pt: 'O tema é difícil, mas agora soa bem mais claro.' },
        { target: 'Дорога заняла много времени, однако поездка стоила того.', translit: 'Daróga zanialá mnógo vrémeni, adnáko paiézdka stóila tavó.', pt: 'O trajeto levou muito tempo, porém a viagem valeu a pena.' },
        { target: 'Она приняла проект, хотя сроки были сжатыми.', translit: 'Aná prinialá proiékt, khatiá sróki býli sjátymi.', pt: 'Ela aceitou o projeto embora os prazos fossem apertados.' }
      ],
      exercise: 'Crie uma frase com "хотя" e outra com "несмотря на".'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses e desejos com "если бы ... бы"',
      focus: 'Para situações hipotéticas, junte a partícula "бы" ao verbo no passado em ambas as partes: Если бы у меня было время, я бы поехал.',
      examples: [
        { target: 'Если бы у меня было больше времени, я бы выучил ещё язык.', translit: 'Iésli by u meniá býlo bólche vrémeni, ia by výutchil iechió iazýk.', pt: 'Se eu tivesse mais tempo, aprenderia mais um idioma.' },
        { target: 'Без вашей помощи мы бы не успели сегодня.', translit: 'Bes váchei pómachi my by ne uspéli sevódnia.', pt: 'Sem a ajuda de vocês não teríamos conseguido terminar hoje.' },
        { target: 'Было бы здорово протестировать эту идею на практике.', translit: 'Býlo by zdórovo pratestírovat étu idéiu na práktike.', pt: 'Seria ótimo testar esta ideia na prática.' },
        { target: 'На твоём месте я бы всё спокойно перепроверил.', translit: 'Na tvaióm méste ia by vsió spakóino perepravéril.', pt: 'No seu lugar eu conferiria tudo novamente com calma.' },
        { target: 'Это могло бы стать хорошим решением.', translit: 'Éto magló by stat kharóchim rechéniem.', pt: 'Isso poderia se tornar uma boa solução.' }
      ],
      exercise: 'Complete em russo: "Если бы у меня был свободный год, я бы..."'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contando histórias com ritmo natural',
      focus: 'Use conectores temporais como тогда (na época), вдруг (de repente), к счастью (por sorte) e в конце концов (por fim).',
      examples: [
        { target: 'Тогда я ещё снимал маленькую комнату в центре.', translit: 'Tagdá ia iechió snimál málenkuiu kómnatu v tséntre.', pt: 'Naquela época eu ainda alugava um quarto pequeno no centro.' },
        { target: 'Вдруг во всём доме отключился свет.', translit: 'Vdrug va vsióm dóme atkliutchílsia svét.', pt: 'De repente acabou a luz no prédio inteiro.' },
        { target: 'Сначала никто не понял, что произошло.', translit: 'Snatchála niktó ne pónial, chto praizachló.', pt: 'A princípio ninguém entendeu o que aconteceu.' },
        { target: 'К счастью, у соседа нашлись свечи и фонарик.', translit: 'K schástiu, u saséda nachlís svétchi i fanárik.', pt: 'Por sorte o vizinho tinha velas e lanterna.' },
        { target: 'В конце концов мы долго смеялись над этой историей.', translit: 'V kantsé kantsóv my dólgo smeiális nad étoi istóriei.', pt: 'No fim acabamos rindo bastante dessa história.' }
      ],
      exercise: 'Conte um imprevisto divertido usando вдруг, к счастью e в конце концов.'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressões idiomáticas do cotidiano',
      focus: 'Expressões naturais deixam a fala viva: "держать кулаки" (torcer muito), "ни пуха ни пера" (boa sorte), "дело времени" (questão de tempo).',
      examples: [
        { target: 'Я буду держать за тебя кулаки на собеседовании!', translit: 'Ia búdu derját za tebiá kulakí na sabesiédovanii!', pt: 'Vou torcer muito por você na entrevista!' },
        { target: 'Свободная речь — это просто дело времени и практики.', translit: 'Svabódnaia rietch — éto prósto délo vrémeni i práktiki.', pt: 'Fala fluente é apenas questão de tempo e prática.' },
        { target: 'Ничего страшного, сейчас быстро разберёмся.', translit: 'Nitchevó stráchnova, seitchás býstro razberiómsia.', pt: 'Nada grave, vamos resolver isso rapidinho agora.' },
        { target: 'Вы попали прямо в точку с этим замечанием.', translit: 'Vy papáli priámo v tótchku s étim zametchániem.', pt: 'Você acertou em cheio com essa observação.' },
        { target: 'Шаг за шагом вы обязательно дойдёте до цели.', translit: 'Chag za chágom vy abiazátelno daidióte da tséli.', pt: 'Passo a passo você certamente chegará ao objetivo.' }
      ],
      exercise: 'Use "дело времени" e "шаг за шагом" em uma frase motivacional própria.'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Ganhando tempo para pensar em voz alta',
      focus: 'Preencha pausas naturalmente: "Дайте подумать" (Deixe-me pensar), "Хороший вопрос" (Boa pergunta), "Честно говоря" (Sinceramente).',
      examples: [
        { target: 'Хороший вопрос, дайте мне секунду подумать.', translit: 'Kharóchii vaprós, dáite mnié sekúndu padúmat.', pt: 'Boa pergunta, dê-me um segundo para pensar.' },
        { target: 'Честно говоря, я раньше не смотрел на это так.', translit: 'Tchéstno gavariá, ia ránche ne smatrél na éto tak.', pt: 'Sinceramente eu não olhava para isso desse jeito antes.' },
        { target: 'Как бы это точнее сказать по-русски?', translit: 'Kak by éto tatchnéie skazát pa-rússki?', pt: 'Como dizer isso com mais precisão em russo?' },
        { target: 'Слово вылетело из головы, я имею в виду доверие.', translit: 'Slóvo výletelo iz galavý, ia iméiu v vidú davérie.', pt: 'A palavra sumiu da cabeça, quero dizer confiança.' },
        { target: 'Если коротко, здесь важны две вещи.', translit: 'Iésli kórotko, zdés vajný dvé véchi.', pt: 'Em resumo, aqui importam duas coisas.' }
      ],
      exercise: 'Grave uma resposta improvisada de 20 segundos iniciando com "Хороший вопрос...".'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Argumentação e concessões em debate',
      focus: 'Reconheça o ponto oposto antes de contrapor com "кроме того" (além disso) e "тем не менее" (mesmo assim).',
      examples: [
        { target: 'Я понимаю ваш аргумент, но вижу здесь заметный риск.', translit: 'Ia panimáiu vach argumént, no víju zdés zamétnyi risk.', pt: 'Entendo seu argumento, mas vejo um risco relevante aqui.' },
        { target: 'Кроме того, стоит учитывать долгосрочные расходы.', translit: 'Króme tavó, stóit utchítyvat dalgasrótchnyie raskhódy.', pt: 'Além disso, vale considerar os custos de longo prazo.' },
        { target: 'Факты в данном случае говорят сами за себя.', translit: 'Fákty v dánnom slútchaie gavariát sámi za sebiá.', pt: 'Os fatos neste caso falam por si mesmos.' },
        { target: 'Тем не менее этот метод остаётся надёжным.', translit: 'Tem ne méneie étot métod astaiótsia nadiójnym.', pt: 'Mesmo assim este método continua confiável.' },
        { target: 'Можем ли мы найти разумный компромисс?', translit: 'Mójem li my naití razúmnyi kampramíss?', pt: 'Podemos encontrar um meio-termo sensato?' }
      ],
      exercise: 'Defenda uma ideia em duas frases usando "кроме того" e "тем не менее".'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Sotaques e vocabulário regional',
      focus: 'Entre Moscou e São Petersburgo existem palavras diferentes curiosas (como подъезд/парадная e бордюр/поребрик), embora todos se entendam facilmente.',
      examples: [
        { target: 'В Петербурге подъезд часто называют парадной.', translit: 'V Peterbúrge padiézd tchásto nazyváiut parádnoi.', pt: 'Em São Petersburgo o hall do prédio costuma ser chamado de parádnaya.' },
        { target: 'На юге речь звучит немного мягче и быстрее.', translit: 'Na iúge rietch zvutchít nemnógo miágtche i bystréie.', pt: 'No sul a fala soa um pouco mais suave e rápida.' },
        { target: 'По-русски говорят также во многих странах мира.', translit: 'Pa-rússki gavariát tákje va mnógikh stránakh míra.', pt: 'Também se fala russo em muitos países do mundo.' },
        { target: 'Литературный русский одинаково хорошо понимают везде.', translit: 'Literatúrnyi rússkii adinákovo kharachó panimáiut vezdé.', pt: 'O russo padrão é igualmente bem compreendido em todo lugar.' },
        { target: 'У каждого региона есть свои любимые выражения.', translit: 'U kájdova regióna iést svaí liubímyie vyrajénia.', pt: 'Cada região tem suas próprias expressões favoritas.' }
      ],
      exercise: 'Anote uma diferença cultural ou lexical entre regiões de fala russa.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Discurso indireto: relatando o que disseram',
      focus: 'No russo o tempo verbal da frase relatada não muda como no inglês: basta dizer "Он сказал, что..." mantendo o tempo original falado.',
      examples: [
        { target: 'Коллега сказала, что бюджет уже одобрен.', translit: 'Kaléga skazála, chto biudjét ujé adóbren.', pt: 'A colega disse que o orçamento já foi aprovado.' },
        { target: 'Клиент подтвердил, что правки больше не нужны.', translit: 'Kliént padtverdíl, chto právki bólche ne nujný.', pt: 'O cliente confirmou que não precisa mais de ajustes.' },
        { target: 'Он спросил, поеду ли я на конференцию.', translit: 'On sprasíl, paiédu li ia na kanferéntsiiu.', pt: 'Ele perguntou se eu vou à conferência.' },
        { target: 'Соседка рассказала, что улицу скоро отремонтируют.', translit: 'Sasédka rasskazála, chto úlitsu skóro atremantíruiut.', pt: 'A vizinha contou que a rua logo será reformada.' },
        { target: 'Я понял, что завтра начинаем на час раньше.', translit: 'Ia pónial, chto závtra natchináem na tchas ránche.', pt: 'Entendi que amanhã começamos uma hora mais cedo.' }
      ],
      exercise: 'Relate duas mensagens recebidas hoje usando "сказал(а), что..." e "спросил(а), ... ли".'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Plano contínuo de fluência em russo',
      focus: 'Mantenha o russo vivo com exposição diária curta: leitura de títulos, escuta de diálogos reais e produção ativa semanal.',
      examples: [
        { target: 'Теперь я могу уверенно читать и общаться по-русски.', translit: 'Tepér ia magú uvérenno tchitát i abchátsia pa-rússki.', pt: 'Agora consigo ler e me comunicar em russo com segurança.' },
        { target: 'Каждую пятницу я смотрю сериал на русском языке.', translit: 'Kájduiu piátnitsu ia smatriú seriál na rússkom iazyké.', pt: 'Toda sexta assisto a uma série em russo.' },
        { target: 'Я найду собеседника для еженедельной практики речи.', translit: 'Ia naidú sabesédnika dlia ejenedélnoi práktiki rétchi.', pt: 'Vou encontrar um parceiro para prática semanal de conversação.' },
        { target: 'Новые слова я запоминаю только в живом контексте.', translit: 'Nóvyie slavá ia zapamináiu tólko v jivóm kantékste.', pt: 'Memorizo palavras novas apenas em contexto real.' },
        { target: 'Моя следующая цель — провести встречу без подсказок.', translit: 'Maiá sléduiuchaia tsel — pravestí vstrétchu bes padskázok.', pt: 'Minha próxima meta é conduzir uma reunião sem cola.' }
      ],
      exercise: 'Escreva um plano pessoal de quatro linhas em russo para manter sua prática nos próximos 30 dias.'
    }
  ]
};
