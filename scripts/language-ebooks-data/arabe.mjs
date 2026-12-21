export default {
  slug: 'arabe',
  name: 'Árabe',
  nativeName: 'العربية',
  title: 'Árabe para ganhar possibilidades',
  audio: 'arabic',
  subtitle: '100 lições progressivas, 500 frases únicas com tradução alinhada, diálogos reais e guia de pronúncia para brasileiros.',
  scriptNote: {
    heading: 'Guia rápido da escrita árabe e da transliteração',
    intro: 'O árabe padrão moderno (Fusha) conecta mais de 20 países em notícias, contratos, reuniões formais e livros. A escrita tem 28 letras, é lida da direita para a esquerda e segue uma lógica visual muito elegante.',
    points: [
      {
        label: 'Leitura da direita para a esquerda (RTL)',
        example: 'مرحبا (marHaban = olá) | شكرا (shukran = obrigado)',
        tip: 'Comece sempre pelo lado direito da linha. Os números ocidentais (1, 2, 3) continuam sendo lidos da esquerda para a direita mesmo dentro de frases árabes.'
      },
      {
        label: 'Letras conectadas e as 6 que não ligam à esquerda',
        example: 'ا (alif), د (daal), ذ (dhaal), ر (raa), ز (zaay), و (waaw)',
        tip: 'A maioria das letras muda levemente de desenho conforme está no início, meio ou fim da palavra. Apenas essas seis letras nunca se conectam à letra seguinte.'
      },
      {
        label: 'Vogais longas vs. vogais curtas',
        example: 'aa (ا), ii (ي), uu (و) | كتاب (kitaab = livro)',
        tip: 'As vogais curtas (a, i, u) costumam ficar ocultas em jornais e e-mails reais. Por isso todas as frases desta trilha trazem transliteração fiel para acelerar seu ouvido.'
      },
      {
        label: 'O artigo definido ال (al-)',
        example: 'البيت (al-bayt = a casa) | الشمس (ash-shams = o sol)',
        tip: 'Antes de letras chamadas solares (como t, d, r, s, sh, n), o som do "l" se assimila à consoante seguinte: escreve-se al-shams, mas fala-se ash-shams.'
      },
      {
        label: 'Sons enfáticos (ص ض ط ظ)',
        example: 'صباح (SabaaH = manhã), طريق (Tariiq = caminho)',
        tip: 'Na transliteração deste guia, letras maiúsculas S, D, T, Z marcam consoantes enfáticas: fale com o fundo da língua levemente elevado e a vogal mais grave.'
      },
      {
        label: 'Sons guturais essenciais (ح خ ع غ ق)',
        example: 'ح = sopro forte | خ = rr de "carro" | ق = k mais fundo',
        tip: 'H maiúsculo indica o som limpo e soprado no meio da garganta (como em marHaban). kh lembra o "r" forte do português. غ (gh) soa parecido com o "r" francês.'
      },
      {
        label: 'Frase nominal sem verbo "ser" no presente',
        example: 'أنا مهندس. (Ana muhandis. = Eu [sou] engenheiro.)',
        tip: 'No presente, basta juntar sujeito e atributo sem verbo auxiliar. A ordem mais comum em frases verbais formais é verbo antes do sujeito.'
      }
    ]
  },
  dialogues: [
    {
      title: 'Primeiro atendimento em uma cafeteria',
      context: 'Pedindo café, chá com hortelã e um doce com educação e pagando com cartão.',
      lines: [
        { speaker: 'Atendente', target: 'أهلا وسهلا! ماذا تحب أن تطلب اليوم؟', translit: 'Ahlan wa sahlan! Maadhaa tuHibb an taTlub al-yawm?', pt: 'Seja bem-vindo! O que você gostaria de pedir hoje?' },
        { speaker: 'Cliente', target: 'أهلا بك. أريد قهوة عربية وشايا بالنعناع من فضلك.', translit: 'Ahlan bika. Uriidu qahwa arabiyya wa shaayan bin-na\'naa\' min faDlik.', pt: 'Olá. Quero um café árabe e um chá com hortelã, por favor.' },
        { speaker: 'Atendente', target: 'بكل سرور. هل تريد القهوة بدون سكر؟', translit: 'Bi-kull suruur. Hal turiidu al-qahwa bi-duuni sukkar?', pt: 'Com todo prazer. Você quer o café sem açúcar?' },
        { speaker: 'Cliente', target: 'نعم، بدون سكر، وقطعة حلوى صغيرة إذا سمحت.', translit: 'Na\'am, bi-duuni sukkar, wa qiT\'at Halwaa Saghiira idhaa samaHt.', pt: 'Sim, sem açúcar, e um pequeno pedaço de doce se possível.' },
        { speaker: 'Atendente', target: 'حسنا. هل تشرب هنا أم تأخذ الطلب معك؟', translit: 'Hasanan. Hal tashrab hunaa am ta\'khudhu aT-Talab ma\'ak?', pt: 'Certo. Vai tomar aqui ou levar o pedido com você?' },
        { speaker: 'Cliente', target: 'سآخذه معي. هل يمكنني الدفع بالبطاقة؟', translit: 'Sa-aakhudhuhu ma\'ii. Hal yumkinunii ad-daf\' bil-biTaaqa?', pt: 'Vou levar comigo. Posso pagar com cartão?' },
        { speaker: 'Atendente', target: 'نعم بالتأكيد. الحساب خمسة وأربعون ريالا.', translit: 'Na\'am bit-ta\'kiid. Al-Hisaab khamsa wa arba\'uun riyaalan.', pt: 'Sim, com certeza. A conta deu quarenta e cinco riais.' }
      ]
    },
    {
      title: 'Check-in em um hotel',
      context: 'Confirmando reserva, passaporte, café da manhã e acesso ao Wi-Fi.',
      lines: [
        { speaker: 'Hóspede', target: 'مساء الخير، لدي حجز باسم لوكاس سيلفا.', translit: 'Masaa\' al-khayr, ladayya Hajz bi-ism Luukaas Siilvaa.', pt: 'Boa noite, tenho uma reserva no nome de Lucas Silva.' },
        { speaker: 'Recepcionista', target: 'مرحبا بك في فندقنا. هل يمكنني رؤية جواز السفر من فضلك؟', translit: 'MarHaban bika fii funduqinaa. Hal yumkinunii ru\'yat jawaaz as-safar min faDlik?', pt: 'Bem-vindo ao nosso hotel. Posso ver o seu passaporte, por favor?' },
        { speaker: 'Hóspede', target: 'تفضل، هذا هو جوازي. متى يبدأ الإفطار؟', translit: 'TafaDDal, haadhaa huwa jawaazii. Mataa yabda\' al-ifTaar?', pt: 'Aqui está o meu passaporte. Quando começa o café da manhã?' },
        { speaker: 'Recepcionista', target: 'الإفطار من السادسة والنصف حتى العاشرة في الطابق الأول.', translit: 'Al-ifTaar min as-saadisa wan-niSf Hattaa al-\'aashira fii aT-Taabiq al-awwal.', pt: 'O café da manhã é das seis e meia às dez no primeiro andar.' },
        { speaker: 'Hóspede', target: 'ما هي كلمة المرور لشبكة الإنترنت؟', translit: 'Maa hiya kalimat al-muruur li-shabakat al-intarnit?', pt: 'Qual é a senha da rede de internet?' },
        { speaker: 'Recepcionista', target: 'الرمز مكتوب على بطاقة الغرفة. غرفتك رقم ثلاثمئة واثني عشر.', translit: 'Ar-ramz maktuub \'alaa biTaaqat al-ghurfa. Ghurfatuka raqm thalaathami\'a wa ithnay \'ashar.', pt: 'O código está escrito no cartão do quarto. Seu quarto é o trezentos e doze.' },
        { speaker: 'Hóspede', target: 'شكرا جزيلا على الترحيب والمساعدة.', translit: 'Shukran jaziilan \'alaa at-tarHiib wal-musaa\'ada.', pt: 'Muito obrigado pela recepção e ajuda.' }
      ]
    },
    {
      title: 'Alinhamento rápido de projeto remoto',
      context: 'Conversa profissional sobre entrega de planilha, revisão e reunião com cliente.',
      lines: [
        { speaker: 'Layla', target: 'صباح الخير يا طارق، هل اطلعت على الجدول المحدث؟', translit: 'SabaaH al-khayr yaa Taariq, hal iTTala\'ta \'alaa al-jadwal al-muHaddath?', pt: 'Bom dia, Tariq, você viu o cronograma atualizado?' },
        { speaker: 'Tariq', target: 'صباح النور، نعم راجعته هذا الصباح والتصميم شبه جاهز.', translit: 'SabaaH an-nuur, na\'am raaja\'tuhu haadhaa aS-SabaaH wat-taSmiim shibh jaahiz.', pt: 'Bom dia, sim, revisei hoje de manhã e o design está quase pronto.' },
        { speaker: 'Layla', target: 'ممتاز. متى تستطيع رفع الملفات للفريق؟', translit: 'Mumtaaz. Mataa tastaTii\' raf\' al-malaffaat lil-fariiq?', pt: 'Excelente. Quando você consegue subir os arquivos para a equipe?' },
        { speaker: 'Tariq', target: 'سأرفع كل شيء في المجلد المشترك قبل الساعة الرابعة.', translit: 'Sa-arfa\' kull shay\' fii al-mujallad al-mushtarak qabla as-saa\'a ar-raabi\'a.', pt: 'Vou subir tudo na pasta compartilhada antes das quatro horas.' },
        { speaker: 'Layla', target: 'هل توجد أي أسئلة لاجتماع العميل غدا؟', translit: 'Hal tuujad ayyu as\'ila li-jtimaa\' al-\'amiil ghadan?', pt: 'Há alguma pergunta em aberto para a reunião com o cliente amanhã?' },
        { speaker: 'Tariq', target: 'سؤال واحد فقط: هل نعرض النسخة الإنجليزية أيضا؟', translit: 'Su\'aal waaHid faqaT: hal na\'riD an-nuskha al-injiliiziyya ayDan?', pt: 'Só uma pergunta: apresentamos também a versão em inglês?' },
        { speaker: 'Layla', target: 'نعم، سيكون ذلك مفيدا جدا. شكرا على اهتمامك بالتفاصيل.', translit: 'Na\'am, sayakuunu dhaalika mufiidan jiddan. Shukran \'alaa ihtimaamika bit-tafaaSiil.', pt: 'Sim, isso será muito útil. Obrigada pela atenção aos detalhes.' }
      ]
    },
    {
      title: 'Entrevista inicial para vaga internacional',
      context: 'Apresentando histórico profissional, motivação e nível de árabe em chamada.',
      lines: [
        { speaker: 'Recrutadora', target: 'يسعدني التعرف عليك. حدثني باختصار عن خبرتك المهنية.', translit: 'Yus\'idunii at-ta\'arruf \'alayk. Haddithnii bi-khtiSaar \'an khibratika al-mihaniyya.', pt: 'É um prazer conhecê-lo. Conte-me brevemente sobre a sua experiência profissional.' },
        { speaker: 'Candidato', target: 'أعمل في تحليل البيانات منذ أربع سنوات وأدير مشاريع دولية.', translit: 'A\'mal fii taHliil al-bayaanaat mundhu arba\' sanawaat wa udiir mashaarii\' dawliyya.', pt: 'Trabalho com análise de dados há quatro anos e gerencio projetos internacionais.' },
        { speaker: 'Recrutadora', target: 'لماذا تهتم بهذه الوظيفة بالتحديد؟', translit: 'Limaadhaa tahtamm bi-haadhihi al-waZiifa bit-taHdiid?', pt: 'Por que você tem interesse especificamente nesta vaga?' },
        { speaker: 'Candidato', target: 'أعجبني وضوح الأهداف وإمكانية العمل عن بعد مع فريق متنوع.', translit: 'A\'jabanii wuDuuH al-ahdaaf wa imkaaniyyat al-\'amal \'an bu\'d ma\'a fariiq mutanawwi\'.', pt: 'Gostei da clareza dos objetivos e da possibilidade de trabalhar remotamente com uma equipe diversa.' },
        { speaker: 'Recrutadora', target: 'كيف تقيم مستواك في اللغة العربية حاليا؟', translit: 'Kayfa tuqayyim mustawaaka fii al-lugha al-\'arabiyya Haaliyyan?', pt: 'Como você avalia seu nível de árabe atualmente?' },
        { speaker: 'Candidato', target: 'أقرأ الرسائل العملية جيدا وأتمرن يوميا على التحدث بوضوح.', translit: 'Aqra\' ar-rasaa\'il al-\'amaliyya jayyidan wa atamarran yawmiyyan \'alaa at-taHadduth bi-wuDuuH.', pt: 'Leio bem mensagens profissionais e treino diariamente para falar com clareza.' },
        { speaker: 'Recrutadora', target: 'رائع، سنتواصل معك قبل نهاية الأسبوع.', translit: 'Raa\'i\', sanatawaaSal ma\'ak qabla nihaayat al-usbuu\'.', pt: 'Ótimo, entraremos em contato antes do fim da semana.' }
      ]
    }
  ],
  templates: [
    {
      title: 'E-mail profissional de apresentação e proposta',
      target: 'الموضوع: التعاون في مجال [Área/Projeto]\n\nالأستاذة الفاضلة [Nome]،\n\nتحية طيبة وبعد،\nأشكركم على المحادثة المثمرة يوم أمس. كما اتفقنا، أرفق لكم ملخصا قصيرا عن مشاريعي السابقة ومقترحا للخطوات القادمة.\n\nيسعدني مناقشة التفاصيل أو تحديد اجتماع قصير في الوقت المناسب لكم.\n\nمع خالص التقدير،\n[Seu Nome]',
      translit: 'Al-mawDuu\': At-ta\'aawun fii majaal [Área/Projeto]\n\nAl-ustaadha al-faaDila [Nome],\n\nTaHiyya Tayyiba wa ba\'d,\nAshkurukum \'alaa al-muHaadatha al-muthmira yawm ams. Kamaa ittafaqnaa, urfiqu lakum mulakhkhaSan qaSiiran \'an mashaarii\'ii as-saabiqa wa muqtaraHan lil-khuTuwaat al-qaadima.\n\nYus\'idunii munaaqashat at-tafaaSiil aw taHdiid ijtimaa\' qaSiir fii al-waqt al-munaasib lakum.\n\nMa\'a khaaLiS at-taqdiir,\n[Seu Nome]',
      pt: 'Assunto: Colaboração na área de [Área/Projeto]\n\nPrezada Sra. [Nome],\n\nSaudações cordiais,\nagradeço pela conversa produtiva de ontem. Conforme combinamos, anexo um breve resumo dos meus projetos anteriores e uma proposta para os próximos passos.\n\nTerei prazer em discutir os detalhes ou agendar uma breve reunião no horário mais conveniente para vocês.\n\nCom elevada consideração,\n[Seu Nome]'
    },
    {
      title: 'Mensagem educada para reagendar reunião',
      target: 'مرحبا [Nome]،\n\nللأسف طرأ لدي التزام عاجل بعد ظهر اليوم. هل يمكننا تأجيل اجتماعنا من الساعة الثالثة إلى يوم غد الساعة الحادية عشرة صباحا؟\n\nإذا لم يكن هذا الوقت مناسبا، فأرجو إرسال بديلين مناسبين لكم. شكرا لتفهمكم.\n\nتحياتي،\n[Seu Nome]',
      translit: 'MarHaban [Nome],\n\nLil-asaf Tara\'a ladayya iltizaam \'aajil ba\'da Zuhr al-yawm. Hal yumkinunaa ta\'jiil ijtimaa\'inaa min as-saa\'a ath-thaalitha ilaa yawm ghad as-saa\'a al-Haadiya \'ashra SabaaHan?\n\nIdhaa lam yakun haadhaa al-waqt munaasiban, fa-arjuu irsaal badiilayn munaasibayn lakum. Shukran li-tafahhumikum.\n\nTaHiyyaatii,\n[Seu Nome]',
      pt: 'Olá [Nome],\n\ninfelizmente surgiu um compromisso urgente hoje à tarde. Poderíamos adiar nossa reunião das 15h00 para amanhã às 11h00 da manhã?\n\nCaso esse horário não seja conveniente, por favor envie duas alternativas adequadas. Obrigado pela compreensão.\n\nAtenciosamente,\n[Seu Nome]'
    },
    {
      title: 'Pedido de orçamento e prazo de entrega',
      target: 'تحية طيبة،\n\nأنا مهتم بخدمتكم في [Serviço/Produto] وأود الاستفسار عن التكلفة الإجمالية ومدة التنفيذ الحالية.\n\nبانتظار ردكم الكريم، مع جزيل الشكر.\n\nأطيب التحيات،\n[Seu Nome]',
      translit: 'TaHiyya Tayyiba,\n\nAna muhtamm bi-khidmatikum fii [Serviço/Produto] wa awaddu al-istifsaar \'an at-taklifa al-ijmaaliyya wa muddat at-tanfiidh al-Haaliyya.\n\nBi-ntiZaar raddikum al-kariim, ma\'a jaziil ash-shukr.\n\nATyab at-taHiyyaat,\n[Seu Nome]',
      pt: 'Saudações cordiais,\n\ntenho interesse no seu serviço de [Serviço/Produto] e gostaria de consultar o custo total e o prazo atual de execução.\n\nAguardo seu retorno e agradeço muito.\n\nMelhores cumprimentos,\n[Seu Nome]'
    }
  ],
  lessons: [
    {
      number: 1,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Saudações universais do mundo árabe',
      focus: 'A saudação mais comum e respeitosa em qualquer horário é "السلام عليكم" (a paz esteja convosco), respondida com "وعليكم السلام".',
      examples: [
        { target: 'السلام عليكم ورحمة الله.', translit: 'As-salaamu \'alaykum wa raHmatu Allaah.', pt: 'A paz e a misericórdia estejam com vocês.' },
        { target: 'وعليكم السلام، أهلا بكم.', translit: 'Wa \'alaykum as-salaam, ahlan bikum.', pt: 'E com vocês a paz, sejam bem-vindos.' },
        { target: 'صباح الخير، كيف حالكم اليوم؟', translit: 'SabaaH al-khayr, kayfa Haalukum al-yawm?', pt: 'Bom dia, como estão hoje?' },
        { target: 'مساء الخير يا أصدقائي.', translit: 'Masaa\' al-khayr yaa aSdiqaa\'ii.', pt: 'Boa noite, meus amigos.' },
        { target: 'مرحبا، يسعدني لقاؤكم.', translit: 'MarHaban, yus\'idunii liqaa\'ukum.', pt: 'Olá, fico feliz em encontrá-los.' }
      ],
      exercise: 'Pratique dizer "SabaaH al-khayr" (resposta: "SabaaH an-nuur") e "As-salaamu alaykum" em voz alta.'
    },
    {
      number: 2,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Apresentando seu nome e país de origem',
      focus: 'Diga "اسمي..." (meu nome é...) e "أنا من البرازيل" (eu sou do Brasil). Note que não existe verbo "ser" no presente árabe.',
      examples: [
        { target: 'اسمي رافائيل وأنا من البرازيل.', translit: 'Ismii Raafaa\'iil wa ana min al-Baraaziil.', pt: 'Meu nome é Rafael e eu sou do Brasil.' },
        { target: 'ما اسمك الكريم؟', translit: 'Maa ismuka al-kariim?', pt: 'Qual é o seu nome, por gentileza?' },
        { target: 'تشرفنا بمعرفتك.', translit: 'Tasharrafnaa bi-ma\'rifatika.', pt: 'Muito prazer em conhecer você.' },
        { target: 'هذه زميلتي سارة من الأردن.', translit: 'Haadhihi zamiilatii Saara min al-Urdun.', pt: 'Esta é minha colega Sara da Jordânia.' },
        { target: 'أسكن الآن في مدينة ريسيفي.', translit: 'Askunu al-aan fii madiinat Riisiifii.', pt: 'Moro atualmente na cidade de Recife.' }
      ],
      exercise: 'Escreva na transliteração duas frases dizendo seu nome, país e cidade atual.'
    },
    {
      number: 3,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'As 6 letras que não se conectam à esquerda',
      focus: 'Pratique reconhecer ا د ذ ر ز و em palavras reais: elas conectam à direita, mas deixam um pequeno espaço visual antes da próxima letra.',
      examples: [
        { target: 'الورد الأحمر جميل في الصباح.', translit: 'Al-ward al-aHmar jamiil fii aS-SabaaH.', pt: 'A rosa vermelha é bonita de manhã.' },
        { target: 'هذا الباب يؤدي إلى الدار.', translit: 'Haadhaa al-baab yu\'addii ilaa ad-daar.', pt: 'Esta porta leva à casa.' },
        { target: 'زرت مدينة كبيرة الأسبوع الماضي.', translit: 'Zurtu madiina kabiira al-usbuu\' al-maaDii.', pt: 'Visitei uma cidade grande na semana passada.' },
        { target: 'الأرض رطبة بعد المطر.', translit: 'Al-arD raTba ba\'da al-maTar.', pt: 'A terra está úmida depois da chuva.' },
        { target: 'نور الشمس واضح داخل الغرفة.', translit: 'Nuur ash-shams waaDiH daakhil al-ghurfa.', pt: 'A luz do sol está nítida dentro do quarto.' }
      ],
      exercise: 'Sublinhe visualmente onde ocorre a separação após ا، د، ذ، ر، ز، و na palavra "الورد".'
    },
    {
      number: 4,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Consoantes enfáticas e guturais em palavras úteis',
      focus: 'Aproxime-se aos poucos dos sons próprios do árabe (ح، خ، ع، غ، ق، ص، ط) ouvindo e repetindo em palavras frequentes.',
      examples: [
        { target: 'أشعر براحة كبيرة بعد الراحة.', translit: 'Ash\'uru bi-raaHa kabiira ba\'da ar-raaHa.', pt: 'Sinto grande conforto depois do descanso.' },
        { target: 'الطريق إلى المطار مزدحم قليلا.', translit: 'AT-Tariiq ilaa al-maTaar muzdaHim qaliilan.', pt: 'O caminho para o aeroporto está um pouco congestionado.' },
        { target: 'أخبرني الحقيقة بصراحة.', translit: 'Akhbirnii al-Haqiiqa bi-SaraaHa.', pt: 'Diga-me a verdade com franqueza.' },
        { target: 'القهوة الساخنة جاهزة على الطاولة.', translit: 'Al-qahwa as-saakhina jaahiza \'alaa aT-Taawila.', pt: 'O café quente está pronto sobre a mesa.' },
        { target: 'غدا لدينا عرض مهم صباحا.', translit: 'Ghadan ladaynaa \'arD muhimm SabaaHan.', pt: 'Amanhã temos uma apresentação importante pela manhã.' }
      ],
      exercise: 'Repita em voz alta: "qahwa", "Tariiq", "marHaban" e "SabaaH" destacando o som gutural ou enfático.'
    },
    {
      number: 5,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Pronomes pessoais e masculino versus feminino',
      focus: 'O árabe distingue você masculino (أنتَ = anta) de você feminino (أنتِ = anti), além de possuir forma própria para vocês e nós.',
      examples: [
        { target: 'هل أنت مستعد لبداية الدرس؟', translit: 'Hal anta musta\'idd li-bidaayat ad-dars?', pt: 'Você (homem) está pronto para começar a aula?' },
        { target: 'هل أنت مستعدة للسفر غدا؟', translit: 'Hal anti musta\'idda lis-safar ghadan?', pt: 'Você (mulher) está pronta para viajar amanhã?' },
        { target: 'نحن نتعلم العربية معا كل يوم.', translit: 'NaHnu nata\'allamu al-\'arabiyya ma\'an kull yawm.', pt: 'Nós aprendemos árabe juntos todos os dias.' },
        { target: 'هو مصمم وهي مهندسة برمجيات.', translit: 'Huwa muSammim wa hiya muhandisat barmajiyyaat.', pt: 'Ele é designer e ela é engenheira de software.' },
        { target: 'هم يعملون في مكتب دولي.', translit: 'Hum ya\'maluuna fii maktab dawlii.', pt: 'Eles trabalham em um escritório internacional.' }
      ],
      exercise: 'Escreva duas frases iguais: uma dirigindo-se a um homem e outra a uma mulher.'
    },
    {
      number: 6,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Artigo definido ال e gênero feminino com ة',
      focus: 'Palavras terminadas em تاء مربوطة (ة - taa marbuuTa) quase sempre são femininas: مدرسة (escola), سيارة (carro), غرفة (quarto).',
      examples: [
        { target: 'الكتاب الجديد على المكتب.', translit: 'Al-kitaab al-jadiid \'alaa al-maktab.', pt: 'O livro novo está sobre a escrivaninha.' },
        { target: 'المدرسة قريبة من المحطة.', translit: 'Al-madrasa qariiba min al-maHaTTa.', pt: 'A escola fica perto da estação.' },
        { target: 'السيارة البيضاء سريعة وهادئة.', translit: 'As-sayyaara al-bayDaa\' sarii\'a wa haadi\'a.', pt: 'O carro branco é rápido e silencioso.' },
        { target: 'النافذة مفتوحة لدخول الهواء.', translit: 'An-naafidha maftuuHa li-dukhuul al-hawaa\'.', pt: 'A janela está aberta para entrar ar.' },
        { target: 'هذا القلم يكتب بخط واضح.', translit: 'Haadhaa al-qalam yaktubu bi-khaTT waaDiH.', pt: 'Esta caneta escreve com traço nítido.' }
      ],
      exercise: 'Observe três substantivos terminados em ة e adicione um adjetivo também no feminino.'
    },
    {
      number: 7,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Números essenciais de 1 a 100',
      focus: 'Nas dezenas a partir de 21, o árabe lê primeiro a unidade e depois a dezena ligadas por "wa": خمسة وعشرون (cinco e vinte = 25).',
      examples: [
        { target: 'عمري ثمانية وعشرون عاما.', translit: '\'Umrii thamaaniya wa \'ishruuna \'aaman.', pt: 'Tenho vinte e oito anos.' },
        { target: 'ثمن التذكرة ثلاثون ريالا.', translit: 'Thaman at-tadhkira thalaathuuna riyaalan.', pt: 'O preço do bilhete é trinta riais.' },
        { target: 'في القاعة خمسة عشر كرسيا.', translit: 'Fii al-qaa\'a khamsata \'ashara kursiyyan.', pt: 'Na sala há quinze cadeiras.' },
        { target: 'يصل القطار بعد أربعين دقيقة.', translit: 'YaSilu al-qiTaar ba\'da arba\'iina daqiiqa.', pt: 'O trem chega daqui a quarenta minutos.' },
        { target: 'عدد الصفحات ستة وسبعون صفحة.', translit: '\'Adad aS-SafaHaat sitta wa sab\'uuna SafHa.', pt: 'O número de páginas é setenta e seis páginas.' }
      ],
      exercise: 'Diga sua idade e três números de dois dígitos em voz alta na ordem unidade + wa + dezena.'
    },
    {
      number: 8,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Perguntas com هل، من، ما، أين، متى',
      focus: 'Para perguntas de sim ou não, basta abrir a frase com "هل" (hal). Para perguntas abertas, use من (quem), أين (onde), متى (quando).',
      examples: [
        { target: 'هل تتحدث اللغة العربية؟', translit: 'Hal tataHaddathu al-lugha al-\'arabiyya?', pt: 'Você fala árabe?' },
        { target: 'أين تقع أقرب صيدلية؟', translit: 'Ayna taqa\'u aqrab Saydaliyya?', pt: 'Onde fica a farmácia mais próxima?' },
        { target: 'متى يفتح المتجر في الصباح؟', translit: 'Mataa yaftaHu al-matjar fii aS-SabaaH?', pt: 'Quando a loja abre pela manhã?' },
        { target: 'من يدير هذا المشروع حاليا؟', translit: 'Man yudiiru haadhaa al-mashruu\' Haaliyyan?', pt: 'Quem gerencia este projeto atualmente?' },
        { target: 'لماذا اخترت دراسة هذه اللغة؟', translit: 'Limaadhaa ikhtarta diraasat haadhihi al-lugha?', pt: 'Por que você escolheu estudar esta língua?' }
      ],
      exercise: 'Escreva três perguntas abertas usando أين، متى e لماذا.'
    },
    {
      number: 9,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Cortesia, agradecimentos e pedir repetição',
      focus: 'Expressões curtas como "من فضلك" (por favor), "عفوا" (de nada / com licença) e "ببطء" (devagar) abrem portas em qualquer país árabe.',
      examples: [
        { target: 'عذرا، لم أسمع الجملة الأخيرة.', translit: '\'Udhran, lam asma\' al-jumla al-akhiira.', pt: 'Desculpe, eu não ouvi a última frase.' },
        { target: 'هل يمكنك التكرار ببطء من فضلك؟', translit: 'Hal yumkinuka at-tikraar bi-buT\' min faDlik?', pt: 'Você pode repetir devagar, por favor?' },
        { target: 'شكرا جزيلا على صبرك ووقتك.', translit: 'Shukran jaziilan \'alaa Sabrika wa waqtika.', pt: 'Muito obrigado pela sua paciência e tempo.' },
        { target: 'عفوا، لا شكر على واجب.', translit: '\'Afwan, laa shukra \'alaa waajib.', pt: 'De nada, não há de quê.' },
        { target: 'كيف نقول هذه الكلمة بالعربية؟', translit: 'Kayfa naquulu haadhihi al-kalima bil-\'arabiyya?', pt: 'Como dizemos esta palavra em árabe?' }
      ],
      exercise: 'Grave um áudio pedindo para alguém repetir uma frase mais devagar e agradecendo.'
    },
    {
      number: 10,
      module: 1,
      moduleTitle: 'Escrita, Sons e Primeiros Contatos',
      title: 'Negação básica e despedidas cordiais',
      focus: 'No presente usa-se "لا" antes do verbo (لا أفهم = não entendo). Despedidas clássicas incluem "مع السلامة" (vá com segurança) e "إلى اللقاء".',
      examples: [
        { target: 'لا أفهم هذا التعبير بعد.', translit: 'Laa afhamu haadhaa at-ta\'biir ba\'d.', pt: 'Ainda não entendo esta expressão.' },
        { target: 'لست مشغولا مساء اليوم.', translit: 'Lastu mashghuulan masaa\' al-yawm.', pt: 'Não estou ocupado hoje à noite.' },
        { target: 'إلى اللقاء، أتمنى لك يوما سعيدا.', translit: 'Ilaa al-liqaa\', atamannaa laka yawman sa\'iidan.', pt: 'Até logo, desejo a você um ótimo dia.' },
        { target: 'مع السلامة وأراك غدا.', translit: 'Ma\'a as-salaama wa araaka ghadan.', pt: 'Vá em paz e vejo você amanhã.' },
        { target: 'تصبح على خير ونوم هنيء.', translit: 'TuSbiHu \'alaa khayr wa nawm hanii\'.', pt: 'Boa noite e tenha um bom sono.' }
      ],
      exercise: 'Escreva uma frase com "لا" e duas despedidas adequadas ao final de uma conversa.'
    },
    {
      number: 11,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Rotina da manhã e verbos no presente',
      focus: 'No presente, a primeira pessoa singular ("eu") sempre começa com o prefixo "أ-" (أستيقظ، أشرب، أخرج).',
      examples: [
        { target: 'أستيقظ في الساعة السادسة صباحا.', translit: 'AstayqiZu fii as-saa\'a as-saadisa SabaaHan.', pt: 'Eu acordo às seis horas da manhã.' },
        { target: 'أغسل وجهي وأرتدي ملابسي بسرعة.', translit: 'Aghsilu wajhii wa artadii malaabisii bi-sur\'a.', pt: 'Lavo o rosto e visto minhas roupas rapidamente.' },
        { target: 'أحضر فنجانا من القهوة قبل العمل.', translit: 'UHaDDiru finjaanan min al-qahwa qabla al-\'amal.', pt: 'Preparo uma xícara de café antes do trabalho.' },
        { target: 'أراجع قائمة مهامي لمدة خمس دقائق.', translit: 'Uraaji\'u qaa\'imat mahaammii li-muddat khams daqaa\'iq.', pt: 'Reviso minha lista de tarefas por cinco minutos.' },
        { target: 'أغادر المنزل في الثامنة إلا ربعا.', translit: 'Ughaadiru al-manzil fii ath-thaamina illaa rub\'an.', pt: 'Saio de casa às oito menos quinze.' }
      ],
      exercise: 'Conte em três frases a ordem da sua manhã usando verbos começando com "أ-".'
    },
    {
      number: 12,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Perguntando e dizendo as horas',
      focus: 'As horas em árabe usam números ordinais femininos: الساعة الواحدة (1h), الثانية (2h), الثالثة (3h), com "و" para somar minutos e "إلا" para subtrair.',
      examples: [
        { target: 'كم الساعة الآن من فضلك؟', translit: 'Kam as-saa\'a al-aan min faDlik?', pt: 'Que horas são agora, por favor?' },
        { target: 'الساعة الآن التاسعة تماما.', translit: 'As-saa\'a al-aan at-taasi\'a tamaaman.', pt: 'Agora são exatamente nove horas.' },
        { target: 'يبدأ الاجتماع في الواحدة والنصف.', translit: 'Yabda\' al-ijtimaa\' fii al-waaHida wan-niSf.', pt: 'A reunião começa à uma e meia.' },
        { target: 'سأصل إلى البيت حوالي السابعة مساء.', translit: 'Sa-aSilu ilaa al-bayt Hawaalii as-saabi\'a masaa\'an.', pt: 'Chegarei em casa por volta das sete da noite.' },
        { target: 'تأخرنا عشر دقائق تقريبا.', translit: 'Ta\'akhkharnaa \'ashr daqaa\'iq taqriiban.', pt: 'Nós nos atrasamos cerca de dez minutos.' }
      ],
      exercise: 'Escreva as horas 07:30, 10:15 e 18:45 usando a transliteração árabe.'
    },
    {
      number: 13,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Dias da semana e organização semanal',
      focus: 'Note que os nomes dos dias de domingo a quinta seguem diretamente os números de 1 a 5 (الأحد، الاثنين، الثلاثاء، الأربعاء، الخميس).',
      examples: [
        { target: 'يوم الأحد أبدأ أسبوع العمل بهدوء.', translit: 'Yawm al-aHad abda\' usbuu\' al-\'amal bi-huduu\'.', pt: 'No domingo começo a semana de trabalho com calma.' },
        { target: 'لدي تدريب رياضي مساء الاثنين.', translit: 'Ladayya tadriib riyaaDii masaa\' al-ithnayn.', pt: 'Tenho treino esportivo na segunda à noite.' },
        { target: 'أعمل من المنزل كل يوم أربعاء.', translit: 'A\'malu min al-manzil kull yawm arbi\'aa\'.', pt: 'Trabalho de casa toda quarta-feira.' },
        { target: 'موعد التقرير الأسبوعي يوم الخميس.', translit: 'Maw\'id at-taqriir al-usbuu\'ii yawm al-khamiis.', pt: 'O prazo do relatório semanal é na quinta-feira.' },
        { target: 'يوم الجمعة مخصص للعائلة والراحة.', translit: 'Yawm al-jumu\'a mukhaSSaS lil-\'aa\'ila war-raaHa.', pt: 'A sexta-feira é dedicada à família e ao descanso.' }
      ],
      exercise: 'Monte uma agenda curta com uma atividade para três dias da semana em árabe.'
    },
    {
      number: 14,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Meses e estações do ano',
      focus: 'Estações usam "في فصل + estação" (no inverno = في فصل الشتاء). Use meses solares internacionais para datas de negócios globais.',
      examples: [
        { target: 'في يناير أخطط لأهداف العام الجديد.', translit: 'Fii yanaayir ukhaTTiTu li-ahdaaf al-\'aam al-jadiid.', pt: 'Em janeiro planejo as metas do novo ano.' },
        { target: 'في فصل الصيف أفضل العمل في الصباح الباكر.', translit: 'Fii faSl aS-Sayf ufaDDilu al-\'amal fii aS-SabaaH al-baakir.', pt: 'No verão prefiro trabalhar bem cedo pela manhã.' },
        { target: 'يبدأ الشتاء هنا في ديسمبر.', translit: 'Yabda\' ash-shitaa\' hunaa fii diiSambar.', pt: 'O inverno começa aqui em dezembro.' },
        { target: 'إجازتي السنوية في شهر سبتمبر.', translit: 'Ijaazatii as-sanawiyya fii shahr sibtambar.', pt: 'Minhas férias anuais são em setembro.' },
        { target: 'الربيع معتدل ومريح للمشي الطويل.', translit: 'Ar-rabii\' mu\'tadil wa muriiH lil-mashy aT-Tawiil.', pt: 'A primavera é amena e agradável para longas caminhadas.' }
      ],
      exercise: 'Diga o mês do seu aniversário e sua estação favorita do ano.'
    },
    {
      number: 15,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Frequência: sempre, às vezes, raramente, nunca',
      focus: 'Advérbios de frequência costumam fechar a frase: دائما (sempre), غالبا (frequentemente), أحيانا (às vezes), نادرا (raramente), أبدا (nunca com negação).',
      examples: [
        { target: 'أكتب ملاحظاتي اليومية دائما.', translit: 'Aktubu mulaaHaZaatii al-yawmiyya daa\'iman.', pt: 'Escrevo sempre minhas anotações diárias.' },
        { target: 'نمشي في الحديقة غالبا بعد العشاء.', translit: 'Namshii fii al-Hadiiqa ghaaliban ba\'da al-\'ashaa\'.', pt: 'Caminhamos no parque frequentemente após o jantar.' },
        { target: 'أستمع إلى نشرة صوتية أحيانا في الطريق.', translit: 'Astami\'u ilaa nashra Sawtiyya aHyaanan fii aT-Tariiq.', pt: 'Ouço um áudio de notícias às vezes no caminho.' },
        { target: 'يشاهد التلفاز نادرا في أيام الأسبوع.', translit: 'Yushaahidu at-tilfaaz naadiran fii ayyaam al-usbuu\'.', pt: 'Ele raramente assiste televisão nos dias úteis.' },
        { target: 'لا أشرب القهوة ليلا أبدا.', translit: 'Laa ashrabu al-qahwa laylan abadan.', pt: 'Eu nunca bebo café à noite.' }
      ],
      exercise: 'Escreva três frases sobre seus hábitos usando دائما، أحيانا e لا... أبدا.'
    },
    {
      number: 16,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Marcando e confirmando compromissos',
      focus: 'Use "هل لديك وقت...؟" (Você tem tempo...?) e "أؤكد موعدنا" (Confirmo nosso horário) para gerenciar sua agenda.',
      examples: [
        { target: 'هل لديك وقت غدا بعد الظهر؟', translit: 'Hal ladayka waqt ghadan ba\'da aZ-Zuhr?', pt: 'Você tem tempo amanhã à tarde?' },
        { target: 'لنجتمع يوم الثلاثاء الساعة العاشرة.', translit: 'Li-najtami\' yawm ath-thulaathaa\' as-saa\'a al-\'aashira.', pt: 'Vamos nos reunir na terça-feira às dez horas.' },
        { target: 'سأضيف الموعد فورا إلى تقويمي.', translit: 'Sa-uDiifu al-maw\'id fawran ilaa taqwiimii.', pt: 'Vou adicionar o compromisso imediatamente ao meu calendário.' },
        { target: 'هل يناسبك اتصال قصير يوم الخميس؟', translit: 'Hal yunaasibuka ittiSaal qaSiir yawm al-khamiis?', pt: 'Uma ligação curta na quinta-feira funciona para você?' },
        { target: 'جدولي ممتلئ تماما هذا المساء.', translit: 'Jadwalii mumtali\' tamaaman haadhaa al-masaa\'.', pt: 'Minha agenda está completamente cheia hoje à noite.' }
      ],
      exercise: 'Proponha um dia e horário para uma conversa de 20 minutos em árabe.'
    },
    {
      number: 17,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Cancelando, reagendando e avisando atraso',
      focus: 'Expresse mudanças com gentileza usando "للأسف" (infelizmente), "تأجيل" (adiar) e "إلغاء" (cancelar).',
      examples: [
        { target: 'للأسف سأتأخر عشر دقائق بسبب الزحام.', translit: 'Lil-asaf sa-ata\'akhkhar \'ashr daqaa\'iq bi-sabab az-ziHaam.', pt: 'Infelizmente vou me atrasar dez minutos por causa do trânsito.' },
        { target: 'هل يمكننا تأجيل اللقاء إلى يوم غد؟', translit: 'Hal yumkinunaa ta\'jiil al-liqaa\' ilaa yawm ghad?', pt: 'Podemos adiar o encontro para amanhã?' },
        { target: 'أعتذر، أحتاج إلى إلغاء موعد اليوم.', translit: 'A\'tadhiru, aHtaaju ilaa ilghaa\' maw\'id al-yawm.', pt: 'Peço desculpas, preciso cancelar o horário de hoje.' },
        { target: 'سأتواصل معك فور انتهاء الاجتماع.', translit: 'Sa-atawaaSal ma\'aka fawra intihaa\' al-ijtimaa\'.', pt: 'Entrarei em contato assim que a reunião terminar.' },
        { target: 'أقدر لك مرونتك وتفهمك.', translit: 'Uqaddiru laka muruunataka wa tafahhumaka.', pt: 'Agradeço sua flexibilidade e compreensão.' }
      ],
      exercise: 'Escreva uma mensagem curta avisando atraso de 10 minutos por trânsito.'
    },
    {
      number: 18,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Passado simples (verbo perfeito)',
      focus: 'No passado árabe, "eu" termina em "-tu" (كتبتُ = escrevi, قرأتُ = li, ذهبتُ = fui), sendo extremamente regular.',
      examples: [
        { target: 'قرأت مقالا مفيدا جدا يوم أمس.', translit: 'Qara\'tu maqaalan mufiidan jiddan yawm ams.', pt: 'Li um artigo muito útil ontem.' },
        { target: 'أعددنا عشاء بسيطا للعائلة.', translit: 'A\'dadnaa \'ashaa\'an basiiTan lil-\'aa\'ila.', pt: 'Preparamos um jantar simples para a família.' },
        { target: 'ذهبت إلى الساحل في عطلة الأسبوع.', translit: 'Dhahabtu ilaa as-saaHil fii \'uTlat al-usbuu\'.', pt: 'Fui para o litoral no fim de semana.' },
        { target: 'هل راجعت البريد الإلكتروني هذا الصباح؟', translit: 'Hal raaja\'ta al-bariid al-iliktruunii haadhaa aS-SabaaH?', pt: 'Você revisou o e-mail hoje de manhã?' },
        { target: 'كان الطقس لطيفا وهادئا مساء أمس.', translit: 'Kaana aT-Taqs laTiifan wa haadi\'an masaa\' ams.', pt: 'O clima estava agradável e tranquilo ontem à noite.' }
      ],
      exercise: 'Conte duas ações que você realizou ontem usando verbos terminados em "-tu".'
    },
    {
      number: 19,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Possibilidade e obrigação (يمكن، يجب، أستطيع)',
      focus: 'Use "يجب أن" (é necessário que) e "يمكنني أن" (eu posso) seguidos pelo verbo no presente.',
      examples: [
        { target: 'يجب أن أنهي هذا التقرير قبل الخامسة.', translit: 'Yajibu an unhiya haadhaa at-taqriir qabla al-khaamisa.', pt: 'Preciso terminar este relatório antes das cinco.' },
        { target: 'هل يمكنني ترك الحقيبة هنا؟', translit: 'Hal yumkinunii tark al-Haqiiba hunaa?', pt: 'Posso deixar a bolsa aqui?' },
        { target: 'أستطيع مساعدتك في مراجعة النص.', translit: 'AstaTii\'u musaa\'adataka fii muraaja\'at an-naSS.', pt: 'Consigo ajudar você na revisão do texto.' },
        { target: 'لا يسمح باستخدام الهاتف أثناء الاختبار.', translit: 'Laa yusmaHu bi-stikhdaam al-haatif athnaa\' al-ikhtibaar.', pt: 'Não é permitido usar o telefone durante a prova.' },
        { target: 'نحتاج إلى حجز التذاكر مبكرا.', translit: 'NaHtaaju ilaa Hajz at-tadhaakir mubakkiran.', pt: 'Precisamos reservar as passagens cedo.' }
      ],
      exercise: 'Escreva uma frase com "يجب أن" e outra com "أستطيع".'
    },
    {
      number: 20,
      module: 2,
      moduleTitle: 'Rotina, Tempo e Agenda',
      title: 'Planos para o fim de semana e futuro com سـ / سوف',
      focus: 'Para o futuro basta colocar o prefixo "سـ" (sa-) ou a palavra "سوف" (sawfa) antes do verbo no presente.',
      examples: [
        { target: 'سأقضي عطلة الأسبوع في قراءة كتاب جديد.', translit: 'Sa-aqDii \'uTlat al-usbuu\' fii qiraa\'at kitaab jadiid.', pt: 'Vou passar o fim de semana lendo um livro novo.' },
        { target: 'سنزور المعرض الثقافي يوم السبت.', translit: 'Sanazuuru al-ma\'riD ath-thaqaafii yawm as-sabt.', pt: 'Vamos visitar a exposição cultural no sábado.' },
        { target: 'هل ستبقى في المدينة طوال العطلة؟', translit: 'Hal satabqaa fii al-madiina Tiwaal al-\'uTla?', pt: 'Você vai ficar na cidade durante todo o feriado?' },
        { target: 'أرغب في النوم جيدا والاسترخاء.', translit: 'Arghabu fii an-nawm jayyidan wal-istirkhaa\'.', pt: 'Desejo dormir bem e relaxar.' },
        { target: 'سوف نلتقي مساء إذا كان الجو مناسبا.', translit: 'Sawfa naltaqii masaa\'an idhaa kaana al-jaww munaasiban.', pt: 'Vamos nos encontrar à noite se o tempo estiver bom.' }
      ],
      exercise: 'Descreva dois planos para o próximo fim de semana usando o prefixo "سـ".'
    },
    {
      number: 21,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Cômodos da casa e localização',
      focus: 'Use "في" (em/dentro) e "على" (sobre) com o artigo definido para situar móveis e objetos nos ambientes.',
      examples: [
        { target: 'في غرفة الجلوس أريكة رمادية مريحة.', translit: 'Fii ghurfat al-juluus ariika ramaadiyya muriiHa.', pt: 'Na sala de estar há um sofá cinza confortável.' },
        { target: 'تفوح في المطبخ رائحة الخبز الطازج.', translit: 'TafuuHu fii al-maTbakh raa\'iHat al-khubz aT-Taazaj.', pt: 'Na cozinha há cheiro de pão fresco.' },
        { target: 'غرفة النوم هادئة جدا أثناء الليل.', translit: 'Ghurfat an-nawm haadi\'a jiddan athnaa\' al-layl.', pt: 'O quarto é muito silencioso durante a noite.' },
        { target: 'نحتاج إلى تغيير المصباح في الحمام.', translit: 'NaHtaaju ilaa taghyiir al-miSbaaH fii al-Hammaam.', pt: 'Precisamos trocar a lâmpada no banheiro.' },
        { target: 'على الشرفة نباتات خضراء جميلة.', translit: '\'Alaa ash-shurfa nabaataat khaDraa\' jamiila.', pt: 'Na varanda há bonitas plantas verdes.' }
      ],
      exercise: 'Descreva três cômodos da sua casa dizendo um móvel ou detalhe de cada um.'
    },
    {
      number: 22,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Posse com عندي / لدي',
      focus: 'Em árabe, posse cotidiana se diz com "عندي" (\'indii) ou "لدي" (ladayya = mais formal), literalmente "junto a mim há".',
      examples: [
        { target: 'لدي مكتب مريح للعمل من المنزل.', translit: 'Ladayya maktab muriiH lil-\'amal min al-manzil.', pt: 'Eu tenho uma mesa confortável para trabalhar de casa.' },
        { target: 'لدينا شقة مضيئة وقريبة من الحديقة.', translit: 'Ladaynaa shaqqa muDii\'a wa qariiba min al-Hadiiqa.', pt: 'Nós temos um apartamento iluminado e perto do parque.' },
        { target: 'هل عندك مفتاح احتياطي للباب؟', translit: 'Hal \'indaka miftaaH iHtiyaaTii lil-baab?', pt: 'Você tem uma chave reserva da porta?' },
        { target: 'ليس لدي وقت كاف هذا الصباح.', translit: 'Laysa ladayya waqt kaafin haadhaa aS-SabaaH.', pt: 'Não tenho tempo suficiente hoje de manhã.' },
        { target: 'عندهم قط لطيف في المنزل.', translit: '\'Indahum qiTT laTiif fii al-manzil.', pt: 'Eles têm um gato simpático em casa.' }
      ],
      exercise: 'Escreva duas frases com "لدي" e uma negativa com "ليس لدي".'
    },
    {
      number: 23,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Família e sufixos possessivos',
      focus: 'Em árabe os possessivos grudam no fim da palavra: "-ii" (meu), "-ka" (teu masc.), "-ki" (teu fem.), "-naa" (nosso).',
      examples: [
        { target: 'أختي الكبرى تعيش في مدينة أخرى.', translit: 'Ukhtii al-kubraa ta\'iishu fii madiina ukhraa.', pt: 'Minha irmã mais velha mora em outra cidade.' },
        { target: 'أخي يعمل طبيبا في مستشفى عام.', translit: 'Akhii ya\'malu Tabiiban fii mustashfaa \'aamm.', pt: 'Meu irmão trabalha como médico em um hospital público.' },
        { target: 'والداي سيزوراننا نهاية الشهر.', translit: 'Waalidaaya sayazuuraananaa nihaayat ash-shahr.', pt: 'Meus pais vão nos visitar no fim do mês.' },
        { target: 'جدتنا تحكي قصصا شيقة عن الماضي.', translit: 'Jaddatunaa taHkii qiSaSan shayyiqa \'an al-maaDii.', pt: 'Nossa avó conta histórias envolventes do passado.' },
        { target: 'ابن أخي بدأ الدراسة في الجامعة.', translit: 'Ibn akhii bada\'a ad-diraasa fii al-jaami\'a.', pt: 'Meu sobrinho começou a estudar na universidade.' }
      ],
      exercise: 'Apresente três parentes usando os sufixos "-ii" e "-naa".'
    },
    {
      number: 24,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Tarefas domésticas e rotina da casa',
      focus: 'Verbos úteis de casa: أنظف (limpo), أغسل (lavo), أرتب (organizo), أطبخ (cozinho).',
      examples: [
        { target: 'اليوم دوري في غسل الأطباق.', translit: 'Al-yawm dawrii fii ghasl al-aTbaaq.', pt: 'Hoje é minha vez de lavar a louça.' },
        { target: 'نرتب الشقة كلها يوم السبت صباحا.', translit: 'Nurattibu ash-shaqqa kullahaa yawm as-sabt SabaaHan.', pt: 'Arrumamos o apartamento inteiro no sábado de manhã.' },
        { target: 'لا تنس إخراج القمامة قبل المساء.', translit: 'Laa tansa ikhraaj al-qumaama qabla al-masaa\'.', pt: 'Não esqueça de levar o lixo para fora antes da noite.' },
        { target: 'أغسل الملابس الفاتحة بشكل منفصل.', translit: 'Aghsilu al-malaabis al-faatiHa bi-shakl munfaSil.', pt: 'Lavo as roupas claras separadamente.' },
        { target: 'بعد الاستيقاظ أرتب السرير مباشرة.', translit: 'Ba\'da al-istiiqaaZ urattibu as-sariir mubaasharatan.', pt: 'Depois de acordar arrumo a cama diretamente.' }
      ],
      exercise: 'Escreva duas tarefas domésticas que você realiza durante a semana.'
    },
    {
      number: 25,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Vizinhos e regras de convivência',
      focus: 'Vocabulário do prédio: جار (vizinho), مصعد (elevador), طرد (encomenda), هدوء (silêncio).',
      examples: [
        { target: 'جارنا في الطابق العلوي متعاون جدا.', translit: 'Jaarunaa fii aT-Taabiq al-\'ulwii muta\'aawin jiddan.', pt: 'Nosso vizinho do andar de cima é muito prestativo.' },
        { target: 'هل يمكنك استلام طرد نيابة عني غدا؟', translit: 'Hal yumkinuka istilaam Tard niyaabatan \'annii ghadan?', pt: 'Você poderia receber uma encomenda para mim amanhã?' },
        { target: 'المصعد متوقف عن العمل منذ الصباح.', translit: 'Al-miS\'ad mutawaqqif \'an al-\'amal mundhu aS-SabaaH.', pt: 'O elevador está fora de funcionamento desde a manhã.' },
        { target: 'نرجو الحفاظ على الهدوء بعد العاشرة ليلا.', translit: 'Narjuu al-HifaaZ \'alaa al-huduu\' ba\'da al-\'aashira laylan.', pt: 'Pedimos manter o silêncio depois das dez da noite.' },
        { target: 'مدخل المبنى أصبح أكثر نظافة وإضاءة.', translit: 'Madkhal al-mabnaa aSbaHa akthara naZaafa wa iDaa\'a.', pt: 'A entrada do prédio ficou mais limpa e iluminada.' }
      ],
      exercise: 'Redija uma frase cordial pedindo ao vizinho para receber uma entrega.'
    },
    {
      number: 26,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Aluguel, contrato e manutenção',
      focus: 'Palavras essenciais: إيجار (aluguel), تأمين (caução), مالك (proprietário), صيانة (manutenção).',
      examples: [
        { target: 'هل تشمل قيمة الإيجار فواتير الماء والكهرباء؟', translit: 'Hal tashmalu qiimat al-iijaar fawaatiir al-maa\' wal-kahrabaa\'?', pt: 'O valor do aluguel inclui as contas de água e luz?' },
        { target: 'مبلغ التأمين يعادل إيجار شهر واحد.', translit: 'Mablagh at-ta\'miin yu\'aadilu iijaar shahr waaHid.', pt: 'O valor da caução equivale a um mês de aluguel.' },
        { target: 'هناك تسرب بسيط في صنبور المطبخ.', translit: 'Hunaaka tasarrub basiiT fii Sunbuur al-maTbakh.', pt: 'Há um pequeno vazamento na torneira da cozinha.' },
        { target: 'سأرسل رسالة إلى المالك بشأن الصيانة.', translit: 'Sa-ursilu risaala ilaa al-maalik bi-sha\'n aS-Siyaana.', pt: 'Vou enviar uma mensagem ao proprietário sobre a manutenção.' },
        { target: 'متى تكون الشقة جاهزة للسكن؟', translit: 'Mataa takuunu ash-shaqqa jaahiza lis-sakan?', pt: 'Quando o apartamento estará pronto para morar?' }
      ],
      exercise: 'Formule duas perguntas práticas antes de fechar um contrato de aluguel.'
    },
    {
      number: 27,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Descrevendo personalidade e aparência',
      focus: 'Em árabe o adjetivo vem sempre depois do substantivo e concorda em gênero e definição: صديق مخلص (amigo fiel).',
      examples: [
        { target: 'هي هادئة وصادقة ومبدعة في عملها.', translit: 'Hiya haadi\'a wa Saadiqa wa mubdi\'a fii \'amalihaa.', pt: 'Ela é calma, honesta e criativa no trabalho.' },
        { target: 'صديقي يرتدي نظارة دائرية دائما.', translit: 'Sadiiqii yartadii naZZaara daa\'iriyya daa\'iman.', pt: 'Meu amigo usa óculos redondos sempre.' },
        { target: 'أقدر الأشخاص الموثوقين في الحياة اليومية.', translit: 'Uqaddiru al-ashkhaaS al-mawthuuqiin fii al-Hayaat al-yawmiyya.', pt: 'Valorizo pessoas confiáveis no dia a dia.' },
        { target: 'تبدو اليوم مرتاحا ومفعما بالطاقة.', translit: 'Tabduu al-yawm murtaaHan wa muf\'aman biT-Taaqa.', pt: 'Você parece hoje descansado e cheio de energia.' },
        { target: 'لديها شعر داكن وابتسامة دافئة.', translit: 'Ladayhaa sha\'r daakin wa ibtisaama daafi\'a.', pt: 'Ela tem cabelo escuro e um sorriso caloroso.' }
      ],
      exercise: 'Descreva uma pessoa que você admira usando três adjetivos em árabe.'
    },
    {
      number: 28,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Convites e hospitalidade árabe',
      focus: 'A hospitalidade é central na cultura árabe: expressões como "تفضل" (fique à vontade) e "البيت بيتك" (a casa é sua) são genuínas e comuns.',
      examples: [
        { target: 'أدعوكم لتناول العشاء عندنا يوم السبت.', translit: 'Ad\'uukum li-tanaawul al-\'ashaa\' \'indanaa yawm as-sabt.', pt: 'Convido vocês para jantar na nossa casa no sábado.' },
        { target: 'هل أحضر معي حلويات أو مشروبات؟', translit: 'Hal uHDiru ma\'ii Halawiyyaat aw mashruubaat?', pt: 'Devo levar doces ou bebidas comigo?' },
        { target: 'تفضلوا، البيت بيتكم.', translit: 'TafaDDaluu, al-bayt baytukum.', pt: 'Fiquem à vontade, a casa é de vocês.' },
        { target: 'شكرا على الدعوة الكريمة، سآتي بكل سرور.', translit: 'Shukran \'alaa ad-da\'wa al-kariima, sa-aatii bi-kull suruur.', pt: 'Obrigado pelo gentil convite, irei com todo prazer.' },
        { target: 'المرة القادمة نلتقي في منزلي.', translit: 'Al-marra al-qaadima naltaqii fii manzilii.', pt: 'Da próxima vez nos encontramos na minha casa.' }
      ],
      exercise: 'Convide um amigo para visitar sua casa citando dia e refeição.'
    },
    {
      number: 29,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Sentimentos, empatia e parabéns',
      focus: 'Para felicitar diga "مبروك" (mabruuk = parabéns!). Para empatia use "أشعر بك" (eu entendo você) e "بالتوفيق" (boa sorte).',
      examples: [
        { target: 'ألف مبروك على الوظيفة الجديدة!', translit: 'Alf mabruuk \'alaa al-waZiifa al-jadiida!', pt: 'Mil parabéns pelo novo emprego!' },
        { target: 'أنا سعيد جدا بزيارتك المرتقبة.', translit: 'Ana sa\'iid jiddan bi-ziyaaratika al-murtaqaba.', pt: 'Estou muito feliz pela sua visita próxima.' },
        { target: 'يؤسفني سماع أنك مررت بيوم صعب.', translit: 'Yu\'sifunii samaa\' annaka mararta bi-yawm Sa\'b.', pt: 'Sinto ouvir que você passou por um dia difícil.' },
        { target: 'أنا فخور بما حققته من تقدم.', translit: 'Ana fakhuur bimaa Haqqaqtahu min taqaddum.', pt: 'Tenho orgulho do progresso que você alcançou.' },
        { target: 'أتمنى لك كل التوفيق في الخطوة القادمة.', translit: 'Atamannaa laka kulla at-tawfiiq fii al-khuTwa al-qaadima.', pt: 'Desejo a você todo sucesso no próximo passo.' }
      ],
      exercise: 'Escreva uma mensagem curta dando parabéns e outra desejando sucesso.'
    },
    {
      number: 30,
      module: 3,
      moduleTitle: 'Casa, Família e Relações',
      title: 'Resolvendo mal-entendidos com serenidade',
      focus: 'Use frases de diálogo respeitoso: "سوء فهم" (mal-entendido), "بهدوء" (com calma), "وجهة نظرك" (seu ponto de vista).',
      examples: [
        { target: 'أعتقد أنه حدث سوء فهم بسيط بيننا.', translit: 'A\'taqidu annahu Hadatha suu\' fahm basiiT baynanaa.', pt: 'Acredito que houve um pequeno mal-entendido entre nós.' },
        { target: 'دعنا نناقش الأمر بهدوء عندما نجد وقتا.', translit: 'Da\'naa nunaaqishu al-amr bi-huduu\' \'indamaa najidu waqtan.', pt: 'Vamos conversar sobre o assunto com calma quando tivermos tempo.' },
        { target: 'لم أقصد إزعاجك بهذه الملاحظة.', translit: 'Lam aqSid iz\'aajaka bi-haadhihi al-mulaaHaZa.', pt: 'Não tive a intenção de incomodar você com essa observação.' },
        { target: 'يهمني أن أسمع وجهة نظرك بوضوح.', translit: 'Yahummunii an asma\'a wijhat naZarika bi-wuDuuH.', pt: 'É importante para mim ouvir o seu ponto de vista com clareza.' },
        { target: 'شكرا لصراحتك ورغبتك في الحل.', translit: 'Shukran li-SaraaHatika wa raghbatika fii al-Hall.', pt: 'Obrigado pela sua franqueza e disposição em resolver.' }
      ],
      exercise: 'Formule uma frase serena propondo conversar com calma após um desencontro.'
    },
    {
      number: 31,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No supermercado: alimentos e medidas',
      focus: 'Use unidades claras com "من" ou diretamente (كيلو طماطم = um quilo de tomates, علبة حليب = uma caixa de leite).',
      examples: [
        { target: 'أحتاج إلى كيلو طماطم وخيارتين.', translit: 'AHtaaju ilaa kiiluu TamaaTim wa khiyaaratayn.', pt: 'Preciso de um quilo de tomates e dois pepinos.' },
        { target: 'هل تذكرت كيس القماش للخضروات؟', translit: 'Hal tadhakkarta kiis al-qumaash lil-khaDrawaat?', pt: 'Você lembrou da sacola de pano para os legumes?' },
        { target: 'الأجبان موجودة في القسم المبرد خلف الممر.', translit: 'Al-ajbaan mawjuuda fii al-qism al-mubarrad khalfa al-mamarr.', pt: 'Os queijos ficam no setor refrigerado atrás do corredor.' },
        { target: 'لنأخذ علبة أرز وزجاجة زيت زيتون.', translit: 'Li-na\'khudh \'ulbat aruzz wa zujaajat zayt zaytuun.', pt: 'Vamos levar uma embalagem de arroz e uma garrafa de azeite.' },
        { target: 'هل هذا العصير بدون سكر مضاف؟', translit: 'Hal haadhaa al-\'aSiir bi-duuni sukkar muDaaf?', pt: 'Este suco é sem adição de açúcar?' }
      ],
      exercise: 'Monte uma lista de mercado com cinco alimentos e suas medidas.'
    },
    {
      number: 32,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Na padaria e pedidos rápidos',
      focus: 'Use "أريد" (quero) ou "أود" (gostaria - mais educado) seguido sempre de "من فضلك".',
      examples: [
        { target: 'أود أربعة أرغفة من الخبز الأسمر من فضلك.', translit: 'Awaddu arba\'at arghifa min al-khubz al-asmar min faDlik.', pt: 'Gostaria de quatro pães integrais, por favor.' },
        { target: 'هل يمكنك تقطيع هذا الخبز؟', translit: 'Hal yumkinuka taqTii\' haadhaa al-khubz?', pt: 'Você pode fatiar este pão?' },
        { target: 'هل تحتوي هذه الكعكة على مكسرات؟', translit: 'Hal taHtawii haadhihi al-ka\'ka \'alaa mukassaraat?', pt: 'Este bolo contém castanhas ou nozes?' },
        { target: 'ضع لي قطعتين إضافيتين للرحلة.', translit: 'Da\' lii qiT\'atayn iDaafiyyatayn lir-riHla.', pt: 'Coloque mais dois pedaços para a viagem.' },
        { target: 'هذا كل شيء، شكرا جزيلا.', translit: 'Haadhaa kull shay\', shukran jaziilan.', pt: 'Isso é tudo, muito obrigado.' }
      ],
      exercise: 'Peça dois tipos de pão e pergunte se há castanhas no doce.'
    },
    {
      number: 33,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'No restaurante: mesa e cardápio',
      focus: 'Peça "قائمة الطعام" (cardápio) e informe preferências ou alergias usando "بدون" (sem).',
      examples: [
        { target: 'هل لديكم طاولة فارغة لشخصين؟', translit: 'Hal ladaykum Taawila faarigha li-shakhSayn?', pt: 'Vocês têm uma mesa livre para duas pessoas?' },
        { target: 'هل يمكننا الجلوس في الشرفة الخارجية؟', translit: 'Hal yumkinunaa al-juluus fii ash-shurfa al-khaarijiyya?', pt: 'Podemos sentar na área externa?' },
        { target: 'ما الطبق الذي تنصحون به اليوم؟', translit: 'Maa aT-Tabaq alladhii tanSaHuuna bihi al-yawm?', pt: 'Qual prato vocês recomendam hoje?' },
        { target: 'أنا نباتي ولا آكل اللحوم.', translit: 'Ana nabaatii wa laa aakulu al-luHuum.', pt: 'Sou vegetariano e não como carne.' },
        { target: 'هل يمكن تحضير هذا الطبق بدون ثوم؟', translit: 'Hal yumkinu taHDiir haadhaa aT-Tabaq bi-duuni thuum?', pt: 'É possível preparar este prato sem alho?' }
      ],
      exercise: 'Simule pedir mesa, perguntar recomendação do dia e pedir sem alho.'
    },
    {
      number: 34,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Pedindo a conta e formas de pagamento',
      focus: 'Diga "الحساب من فضلك" (A conta, por favor) e confirme se pagam juntos ou separados.',
      examples: [
        { target: 'عفوا، نريد الحساب من فضلك.', translit: '\'Afwan, nuriidu al-Hisaab min faDlik.', pt: 'Com licença, gostaríamos da conta, por favor.' },
        { target: 'هل ندفع معا أم بشكل منفصل؟', translit: 'Hal nadfa\'u ma\'an am bi-shakl munfaSil?', pt: 'Pagamos junto ou separado?' },
        { target: 'احتفظ بالباقي، شكرا على الخدمة الممتازة.', translit: 'IhtafiZ bil-baaqii, shukran \'alaa al-khidma al-mumtaaza.', pt: 'Fique com o troco, obrigado pelo excelente atendimento.' },
        { target: 'هل تقبلون الدفع عبر الهاتف أو البطاقة؟', translit: 'Hal taqbaluuna ad-daf\' \'abra al-haatif aw al-biTaaqa?', pt: 'Vocês aceitam pagamento por celular ou cartão?' },
        { target: 'أحتاج إلى إيصال للشركة من فضلك.', translit: 'AHtaaju ilaa iiSaal lish-sharika min faDlik.', pt: 'Preciso de um recibo para a empresa, por favor.' }
      ],
      exercise: 'Pratique pedir a conta e solicitar recibo para a empresa.'
    },
    {
      number: 35,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Sabores e descrição de pratos',
      focus: 'Adjetivos de paladar: حار (apimentado), مالح (salgado), حلو (doce), حامض (azedo), لذيذ (delicioso).',
      examples: [
        { target: 'الشوربة لذيذة وحارة قليلا.', translit: 'Ash-shuurba ladhiidha wa Haarra qaliilan.', pt: 'A sopa está deliciosa e levemente apimentada.' },
        { target: 'ينقص هذه الصلصة القليل من الملح.', translit: 'YanquSu haadhihi aS-SalSa al-qaliil min al-milH.', pt: 'Falta um pouco de sal neste molho.' },
        { target: 'أفضل الشاي الأسود بدون سكر في الصباح.', translit: 'UfaDDilu ash-shaay al-aswad bi-duuni sukkar fii aS-SabaaH.', pt: 'Prefiro chá preto sem açúcar de manhã.' },
        { target: 'نحمص البصل أولا في زيت الزيتون.', translit: 'NuHammiSu al-baSal awwalan fii zayt az-zaytuun.', pt: 'Refogamos a cebola primeiro no azeite de oliva.' },
        { target: 'الفطيرة مقرمشة من الخارج وطرية من الداخل.', translit: 'Al-faTiira muqarmisha min al-khaarij wa Tariyya min ad-daakhil.', pt: 'A massa está crocante por fora e macia por dentro.' }
      ],
      exercise: 'Descreva um prato típico brasileiro dizendo sabor e textura.'
    },
    {
      number: 36,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Compras de roupas e tamanhos',
      focus: 'Pergunte "هل لديكم مقاس آخر؟" (Vocês têm outro tamanho?) e "أين غرفة القياس؟" (Onde fica o provador?).',
      examples: [
        { target: 'هل يوجد من هذه السترة مقاس أكبر؟', translit: 'Hal yuujadu min haadhihi as-sutra maqaas akbar?', pt: 'Existe um tamanho maior desta jaqueta?' },
        { target: 'أين تقع غرفة قياس الملابس؟', translit: 'Ayna taqa\'u ghurfat qiyaas al-malaabis?', pt: 'Onde fica o provador de roupas?' },
        { target: 'هذا البنطال ضيق قليلا علي.', translit: 'Haadhaa al-binTaal Dayyiq qaliilan \'alayya.', pt: 'Esta calça está um pouco apertada em mim.' },
        { target: 'اللون الأزرق الداكن يليق بك كثيرا.', translit: 'Al-lawn al-azraq ad-daakin yaliiqu bika kathiiran.', pt: 'O azul-escuro combina muito com você.' },
        { target: 'أشاهد المعروضات فقط حاليا، شكرا.', translit: 'Ushaahidu al-ma\'ruuDaat faqaT Haaliyyan, shukran.', pt: 'Estou apenas olhando os produtos por enquanto, obrigado.' }
      ],
      exercise: 'Peça uma camisa em outro tamanho e pergunte onde fica o provador.'
    },
    {
      number: 37,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Preços, descontos e comparações',
      focus: 'Use "أرخص من" (mais barato que), "أغلى من" (mais caro que) e "أفضل من" (melhor que).',
      examples: [
        { target: 'كم سعر هذا الطراز بعد الخصم؟', translit: 'Kam si\'r haadhaa aT-Tiraaz ba\'da al-khaSm?', pt: 'Qual é o preço deste modelo após o desconto?' },
        { target: 'هذا الخيار أرخص من الآخر وجودته عالية.', translit: 'Haadhaa al-khiyaar arkhaS min al-aakhar wa jawdatuhu \'aaliya.', pt: 'Esta opção é mais barata que a outra e tem alta qualidade.' },
        { target: 'هل توجد ضمانة على المنتجات المخفضة؟', translit: 'Hal tuujadu Damaana \'alaa al-muntajaat al-mukhaffaDa?', pt: 'Existe garantia nos produtos em promoção?' },
        { target: 'أفضل النسخة الأخف وزنا للتنقل اليومي.', translit: 'UfaDDilu an-nuskha al-akhaff waznan lit-tanaqqul al-yawmii.', pt: 'Prefiro a versão mais leve para o deslocamento diário.' },
        { target: 'هل هذا الحذاء مصنوع من الجلد الطبيعي؟', translit: 'Hal haadhaa al-Hidhaa\' maSnuu\' min al-jild aT-Tabii\'ii?', pt: 'Este sapato é feito de couro natural?' }
      ],
      exercise: 'Compare dois produtos usando أرخص من e أفضل من.'
    },
    {
      number: 38,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Trocas, devoluções e recibo',
      focus: 'Guarde sempre "الفاتورة" (nota fiscal/recibo). Use استبدال (troca) e استرجاع (devolução).',
      examples: [
        { target: 'أرغب في استبدال هذا القميص بمقاس أصغر.', translit: 'Arghabu fii istibdaal haadhaa al-qamiiS bi-maqaas aSghar.', pt: 'Desejo trocar esta camisa por um tamanho menor.' },
        { target: 'هذه هي الفاتورة من الأسبوع الماضي.', translit: 'Haadhihi hiya al-faatuura min al-usbuu\' al-maaDii.', pt: 'Esta é a nota fiscal da semana passada.' },
        { target: 'للأسف الشاحن توقف عن العمل.', translit: 'Lil-asaf ash-shaaHin tawaqqafa \'an al-\'amal.', pt: 'Infelizmente o carregador parou de funcionar.' },
        { target: 'هل يمكن استرجاع المبلغ إلى البطاقة؟', translit: 'Hal yumkinu istirjaa\' al-mablagh ilaa al-biTaaqa?', pt: 'É possível estornar o valor para o cartão?' },
        { target: 'ملصق الإرجاع موجود داخل الصندوق.', translit: 'MulSaq al-irjaa\' mawjuud daakhil aS-Sunduuq.', pt: 'A etiqueta de devolução está dentro da caixa.' }
      ],
      exercise: 'Escreva duas frases relatando um defeito e pedindo troca com a nota fiscal.'
    },
    {
      number: 39,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Banco, conta e transferências',
      focus: 'Termos financeiros essenciais: حساب جاري (conta corrente), تحويل بنكي (transferência), صراف آلي (caixa eletrônico), رسوم (taxas).',
      examples: [
        { target: 'أريد فتح حساب جاري جديد.', translit: 'Uriidu fatH Hisaab jaarii jadiid.', pt: 'Quero abrir uma nova conta corrente.' },
        { target: 'يستغرق التحويل البنكي يومي عمل تقريبا.', translit: 'Yastaghriqu at-taHwiil al-bankii yawmay \'amal taqriiban.', pt: 'A transferência bancária leva cerca de dois dias úteis.' },
        { target: 'أين أجد أقرب جهاز صراف آلي؟', translit: 'Ayna ajidu aqrab jihaaz Sarraaf aalii?', pt: 'Onde encontro o caixa eletrônico mais próximo?' },
        { target: 'يرجى التأكد من رقم الآيبان في الإيصال.', translit: 'Yurjaa at-ta\'akkud min raqm al-aaybaan fii al-iiSaal.', pt: 'Por favor, confira o número do IBAN no comprovante.' },
        { target: 'هل توجد رسوم شهرية على هذه الباقة؟', translit: 'Hal tuujadu rusuum shahriyya \'alaa haadhihi al-baaqa?', pt: 'Existem taxas mensais neste pacote?' }
      ],
      exercise: 'Pergunte em um banco se há taxa mensal e quanto tempo leva uma transferência.'
    },
    {
      number: 40,
      module: 4,
      moduleTitle: 'Comida, Compras e Dinheiro',
      title: 'Orçamento pessoal e economia',
      focus: 'Use أدخر (economizo), أنفق (gasto), اشتراك (assinatura) e احتياطي مالي (reserva financeira).',
      examples: [
        { target: 'أدخر مبلغا ثابتا كل شهر.', translit: 'Addakhiru mablaghan thaabitan kull shahr.', pt: 'Economizo um valor fixo todo mês.' },
        { target: 'ننفق أقل على طلبات الطعام الخارجية الآن.', translit: 'Nunfiqu aqall \'alaa Talabaat aT-Ta\'aam al-khaarijiyya al-aan.', pt: 'Gastamos menos com pedidos de comida fora agora.' },
        { target: 'هل ألغيت الاشتراك القديم قبل التجديد؟', translit: 'Hal alghayta al-ishtiraak al-qadiim qabla at-tajdiid?', pt: 'Você cancelou a assinatura antiga antes da renovação?' },
        { target: 'الاحتياطي المالي يمنحك هدوءا في الطوارئ.', translit: 'Al-iHtiyaaTii al-maalii yamnaHuka huduu\'an fii aT-Tawaari\'.', pt: 'A reserva financeira traz tranquilidade nas emergências.' },
        { target: 'في نهاية الشهر أراجع جميع المصروفات.', translit: 'Fii nihaayat ash-shahr uraaji\'u jamii\' al-maSruufaat.', pt: 'No fim do mês reviso todas as despesas.' }
      ],
      exercise: 'Escreva uma meta financeira simples usando أدخر e ألغيت.'
    },
    {
      number: 41,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Pedindo e entendendo direções',
      focus: 'Direções básicas: مباشرة (em frente), يسارا (à esquerda), يمينا (à direita), مقابل (em frente a).',
      examples: [
        { target: 'سر مباشرة حتى التقاطع الكبير.', translit: 'Sir mubaasharatan Hattaa at-taqaaTu\' al-kabiir.', pt: 'Siga em frente até o cruzamento grande.' },
        { target: 'بعد الصيدلية انعطف يسارا مباشرة.', translit: 'Ba\'da aS-Saydaliyya in\'aTif yasaaran mubaasharatan.', pt: 'Depois da farmácia vire à esquerda diretamente.' },
        { target: 'مكتب البريد مقابل مبنى البلدية.', translit: 'Maktab al-bariid muqaabil mabnaa al-baladiyya.', pt: 'O correio fica em frente ao prédio da prefeitura.' },
        { target: 'تحتاج إلى نحو عشر دقائق سيرا على الأقدام.', translit: 'TaHtaaju ilaa naHw \'ashr daqaa\'iq sayran \'alaa al-aqdaam.', pt: 'Você leva cerca de dez minutos caminhando a pé.' },
        { target: 'اتبع اللوحات الإرشادية نحو المدينة القديمة.', translit: 'Ittabi\' al-lawHaat al-irshaadiyya naHwa al-madiina al-qadiima.', pt: 'Siga as placas indicativas em direção ao centro histórico.' }
      ],
      exercise: 'Dê instruções de três passos para chegar a um mercado perto de você.'
    },
    {
      number: 42,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Transporte público: metrô e ônibus',
      focus: 'Vocabulário urbano: محطة (estação/ponto), حافلة (ônibus), مترو (metrô), تبديل الخط (baldeação).',
      examples: [
        { target: 'المترو أسرع وسيلة للوصول إلى وسط المدينة.', translit: 'Al-mitruu asra\' wasiila lil-wuSuul ilaa wasaT al-madiina.', pt: 'O metrô é o meio mais rápido de chegar ao centro da cidade.' },
        { target: 'يجب تبديل الخط عند المحطة المركزية.', translit: 'Yajibu tabdiil al-khaTT \'inda al-maHaTTa al-markaziyya.', pt: 'É preciso trocar de linha na estação central.' },
        { target: 'سننزل في المحطة بعد القادمة.', translit: 'Sananzilu fii al-maHaTTa ba\'da al-qaadima.', pt: 'Vamos descer na estação depois da próxima.' },
        { target: 'تمر الحافلة هنا كل عشر دقائق.', translit: 'Tamurru al-Haafila hunaa kull \'ashr daqaa\'iq.', pt: 'O ônibus passa aqui a cada dez minutos.' },
        { target: 'لا تنس تفعيل التذكرة قبل الصعود.', translit: 'Laa tansa taf\'iil at-tadhkira qabla aS-Su\'uud.', pt: 'Não esqueça de validar o bilhete antes de embarcar.' }
      ],
      exercise: 'Explique qual transporte você usa e em qual estação desce.'
    },
    {
      number: 43,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Estação de trem e passagens',
      focus: 'Diga "ذهابا وإيابا" (ida e volta) e pergunte "من أي رصيف" (de qual plataforma).',
      examples: [
        { target: 'تذكرة واحدة ذهابا وإيابا من فضلك.', translit: 'Tadhkira waaHida dhahaaban wa iyaaban min faDlik.', pt: 'Uma passagem de ida e volta, por favor.' },
        { target: 'من أي رصيف ينطلق القطار السريع؟', translit: 'Min ayyi raSiif yanTaliqu al-qiTaar as-sarii\'?', pt: 'De qual plataforma parte o trem rápido?' },
        { target: 'أفضل حجز مقعد بجانب النافذة.', translit: 'UfaDDilu Hajz maq\'ad bi-jaanib an-naafidha.', pt: 'Prefiro reservar um assento junto à janela.' },
        { target: 'تأخر القطار قليلا بسبب أعمال الصيانة.', translit: 'Ta\'akhkhara al-qiTaar qaliilan bi-sabab a\'maal aS-Siyaana.', pt: 'O trem atrasou um pouco devido a obras de manutenção.' },
        { target: 'هل سنلحق برحلة الربط التالية؟', translit: 'Hal sanalHaqu bi-riHlat ar-rabT at-taaliya?', pt: 'Ainda vamos conseguir pegar o próximo trem de conexão?' }
      ],
      exercise: 'Formule duas perguntas para fazer na bilheteria de uma estação.'
    },
    {
      number: 44,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'No aeroporto: check-in e embarque',
      focus: 'Palavras obrigatórias: بطاقة الصعود (cartão de embarque), أمتعة اليد (bagagem de mão), بوابة (portão).',
      examples: [
        { target: 'أين أسلم الحقيبة الكبيرة للرحلة؟', translit: 'Ayna usallimu al-Haqiiba al-kabiira lir-riHla?', pt: 'Onde despacho a mala grande para o voo?' },
        { target: 'هل يسمح بهذه الحقيبة كأمتعة يد؟', translit: 'Hal yusmaHu bi-haadhihi al-Haqiiba ka-amti\'at yad?', pt: 'Esta bolsa é permitida como bagagem de mão?' },
        { target: 'تأجلت الرحلة لمدة ساعة واحدة.', translit: 'Ta\'ajjalat ar-riHla li-muddat saa\'a waaHida.', pt: 'O voo foi adiado por uma hora.' },
        { target: 'هل توجد سوائل داخل حقيبة الظهر؟', translit: 'Hal tuujadu sawaa\'il daakhil Haqiibat aZ-Zahr?', pt: 'Há líquidos dentro da mochila?' },
        { target: 'يبدأ الصعود إلى الطائرة من البوابة الرابعة.', translit: 'Yabda\' aS-Su\'uud ilaa aT-Taa\'ira min al-bawwaaba ar-raabi\'a.', pt: 'O embarque no avião começa pelo portão quatro.' }
      ],
      exercise: 'Pergunte se sua mochila pode ir como bagagem de mão e qual é o portão.'
    },
    {
      number: 45,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Imigração, passaporte e alfândega',
      focus: 'Responda com serenidade e precisão sobre motivo da viagem (السياحة ou العمل) e tempo de estadia.',
      examples: [
        { target: 'أسافر بغرض السياحة لمدة أسبوعين.', translit: 'Usaafir bi-gharaD as-siyaaHa li-muddat usbuu\'ayn.', pt: 'Viajo a turismo por duas semanas.' },
        { target: 'هذا حجز الفندق وتذكرة العودة.', translit: 'Haadhaa Hajz al-funduq wa tadhkirat al-\'awda.', pt: 'Aqui estão a reserva do hotel e a passagem de volta.' },
        { target: 'ليس لدي شيء للإفصاح الجمركي.', translit: 'Laysa ladayya shay\' lil-ifSaaH al-jumrukii.', pt: 'Não tenho nada a declarar na alfândega.' },
        { target: 'زيارتي للعمل لحضور مؤتمر تقني.', translit: 'Ziyaaratii lil-\'amal li-HuDuur mu\'tamar tiqnii.', pt: 'Minha visita é a trabalho para participar de uma conferência técnica.' },
        { target: 'جواز سفري صالح حتى العام القادم.', translit: 'Jawaaz safarii SaaliH Hattaa al-\'aam al-qaadim.', pt: 'Meu passaporte é válido até o próximo ano.' }
      ],
      exercise: 'Pratique responder qual o motivo da viagem e onde vai ficar.'
    },
    {
      number: 46,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Hotel: pedidos extras e conforto',
      focus: 'Faça pedidos educados com "هل يمكن..." (Seria possível...?) para travesseiro extra, quarto silencioso ou saída tardia.',
      examples: [
        { target: 'هل يمكن تسجيل المغادرة المتأخرة عند الظهر؟', translit: 'Hal yumkinu tasjiil al-mughaadara al-muta\'akhkhira \'inda aZ-Zuhr?', pt: 'É possível fazer check-out mais tarde ao meio-dia?' },
        { target: 'نفضل غرفة هادئة تطل على الفناء الداخلي.', translit: 'NufaDDilu ghurfa haadi\'a tuTillu \'alaa al-finaa\' ad-daakhilii.', pt: 'Preferimos um quarto silencioso com vista para o pátio interno.' },
        { target: 'جهاز التكييف لا يستجيب لجهاز التحكم.', translit: 'Jihaaz at-takyiif laa yastajiibu li-jihaaz at-taHakkum.', pt: 'O ar-condicionado não responde ao controle remoto.' },
        { target: 'أين يمكن حفظ الأمتعة بعد المغادرة؟', translit: 'Ayna yumkinu HifZ al-amti\'a ba\'da al-mughaadara?', pt: 'Onde posso guardar a bagagem após o check-out?' },
        { target: 'أحتاج إلى وسادة إضافية من فضلك.', translit: 'AHtaaju ilaa wisaada iDaafiyya min faDlik.', pt: 'Preciso de um travesseiro extra, por favor.' }
      ],
      exercise: 'Escreva uma mensagem à recepção pedindo mais um travesseiro.'
    },
    {
      number: 47,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Táxi, trânsito e aluguel de carro',
      focus: 'Peça ao motorista para parar com "توقف هنا من فضلك" (pare aqui, por favor) e confira tempo estimado até o destino.',
      examples: [
        { target: 'الطريق السريع مزدحم جدا الآن.', translit: 'AT-Tariiq as-sarii\' muzdaHim jiddan al-aan.', pt: 'A rodovia está muito congestionada agora.' },
        { target: 'توقف من فضلك بجانب المبنى الأخضر.', translit: 'Tawaqqaf min faDlik bi-jaanib al-mabnaa al-akhDar.', pt: 'Pare, por favor, ao lado do prédio verde.' },
        { target: 'كم تستغرق الرحلة إلى المطار؟', translit: 'Kam tastaghriqu ar-riHla ilaa al-maTaar?', pt: 'Quanto tempo leva a corrida até o aeroporto?' },
        { target: 'نحتاج إلى التزود بالوقود عند أقرب محطة.', translit: 'NaHtaaju ilaa at-tazawwud bil-waquud \'inda aqrab maHaTTa.', pt: 'Precisamos abastecer no posto mais próximo.' },
        { target: 'هل موقف السيارات هنا مجاني؟', translit: 'Hal mawqif as-sayyaaraat hunaa majjaanii?', pt: 'O estacionamento aqui é gratuito?' }
      ],
      exercise: 'Simule pedir ao motorista quanto tempo falta até o aeroporto.'
    },
    {
      number: 48,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Previsão do tempo e clima',
      focus: 'Palavras climáticas muito comuns: حار (quente), بارد (frio), مشمس (ensolarado), ممطر (chuvoso), رياح (ventos).',
      examples: [
        { target: 'يتوقع هطول أمطار غزيرة بعد الظهر.', translit: 'Yutawaqqa\' huTuul amTaar ghaziira ba\'da aZ-Zuhr.', pt: 'Há previsão de chuva forte à tarde.' },
        { target: 'غدا تنخفض درجة الحرارة بشكل واضح.', translit: 'Ghadan tankhafiDu darajat al-Haraara bi-shakl waaDiH.', pt: 'Amanhã a temperatura cai de forma clara.' },
        { target: 'تهب رياح باردة قرب الساحل اليوم.', translit: 'Tahubbu riyaaH baarida qurba as-saaHil al-yawm.', pt: 'Sopram ventos frios perto da costa hoje.' },
        { target: 'خذ مظلة معك تحسبا للمطر.', translit: 'Khudh miZalla ma\'aka taHassuban lil-maTar.', pt: 'Leve um guarda-chuva por precaução contra a chuva.' },
        { target: 'الشمس أشرقت أخيرا من خلف الغيوم.', translit: 'Ash-shams ashraqat akhiiran min khalf al-ghuyuum.', pt: 'O sol finalmente brilhou de trás das nuvens.' }
      ],
      exercise: 'Descreva o clima de hoje na sua cidade em duas frases.'
    },
    {
      number: 49,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Turismo, museus e visitas culturais',
      focus: 'Pergunte horário de fechamento ("متى يغلق"), audioguia e se fotos sem flash são permitidas.',
      examples: [
        { target: 'حتى أي ساعة يفتح المتحف اليوم؟', translit: 'Hattaa ayyi saa\'a yaftaHu al-matHaf al-yawm?', pt: 'Até que horas o museu abre hoje?' },
        { target: 'هل يتوفر دليل صوتي باللغة البرتغالية؟', translit: 'Hal yatawaffaru daliil Sawtii bil-lugha al-burtughaaliyya?', pt: 'Existe audioguia em língua portuguesa?' },
        { target: 'يوجد خصم خاص لبطاقة الطالب.', translit: 'Yuujadu khaSm khaaSS li-biTaaqat aT-Taalib.', pt: 'Há desconto especial para carteirinha de estudante.' },
        { target: 'هل يسمح بالتصوير بدون فلاش هنا؟', translit: 'Hal yusmaHu bit-taSwiir bi-duuni filaash hunaa?', pt: 'É permitido fotografar sem flash aqui?' },
        { target: 'تبدأ الجولة السياحية في الساحة القديمة الساعة الثانية.', translit: 'Tabda\' al-jawla as-siyaaHiyya fii as-saaHa al-qadiima as-saa\'a ath-thaaniya.', pt: 'O passeio guiado começa na praça antiga às duas horas.' }
      ],
      exercise: 'Crie duas perguntas para fazer na entrada de um museu.'
    },
    {
      number: 50,
      module: 5,
      moduleTitle: 'Cidade, Transporte e Viagens',
      title: 'Bagagem extraviada e objetos perdidos',
      focus: 'Use "فقدت" (perdi) e "نسيت" (esqueci), descrevendo cor e último local onde o item foi visto.',
      examples: [
        { target: 'لم تصل حقيبتي على حزام الأمتعة.', translit: 'Lam taSil Haqiibatii \'alaa Hizaam al-amti\'a.', pt: 'Minha mala não chegou na esteira de bagagem.' },
        { target: 'نسيت مظلتي السوداء في القطار.', translit: 'Nasiitu miZallatii as-sawdaa\' fii al-qiTaar.', pt: 'Esqueci meu guarda-chuva preto no trem.' },
        { target: 'أين مكتب المفقودات في المطار؟', translit: 'Ayna maktab al-mafquudaat fii al-maTaar?', pt: 'Onde fica o setor de achados e perdidos no aeroporto?' },
        { target: 'بطارية هاتفي أوشكت على النفاد.', translit: 'BaTTaariyyat haatifii awshakat \'alaa an-nafaad.', pt: 'A bateria do meu celular está quase acabando.' },
        { target: 'لحسن الحظ لدي نسخة من جوازي في البريد.', translit: 'Li-Husn al-HaZZ ladayya nuskha min jawaazii fii al-bariid.', pt: 'Por sorte tenho uma cópia do meu passaporte no e-mail.' }
      ],
      exercise: 'Explique que esqueceu sua mochila em um trem e pergunte pelos achados e perdidos.'
    },
    {
      number: 51,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Partes do corpo e dizendo onde dói',
      focus: 'A expressão mais natural é "أشعر بألم في + parte do corpo" (Sinto dor em...) ou "لدي صداع" (Estou com dor de cabeça).',
      examples: [
        { target: 'لدي صداع قوي منذ الصباح.', translit: 'Ladayya Sudaa\' qawii mundhu aS-SabaaH.', pt: 'Estou com uma dor de cabeça forte desde a manhã.' },
        { target: 'أشعر بألم في كاحلي الأيسر عند المشي.', translit: 'Ash\'uru bi-alam fii kaaHilii al-aysar \'inda al-mashy.', pt: 'Sinto dor no meu tornozelo esquerdo ao caminhar.' },
        { target: 'يؤلمني ظهري بعد حمل الصناديق.', translit: 'Yu\'limunii Zahrii ba\'da Haml aS-Sanaadiiq.', pt: 'Minhas costas doem depois de carregar as caixas.' },
        { target: 'عيناي متعبتان بسبب الشاشة الطويلة.', translit: '\'Aynaaya mut\'abataan bi-sabab ash-shaasha aT-Tawiila.', pt: 'Meus olhos estão cansados por causa de muito tempo de tela.' },
        { target: 'هل تعاني من ارتفاع في الحرارة؟', translit: 'Hal tu\'aanii min irtifaa\' fii al-Haraara?', pt: 'Você está com febre alta?' }
      ],
      exercise: 'Pratique dizer três sintomas diferentes com "أشعر بألم في...".'
    },
    {
      number: 52,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Na farmácia: remédios e posologia',
      focus: 'Distinga "بدون وصفة طبية" (sem receita) de "بوصفة طبية" (com receita) e pergunte quantas vezes ao dia tomar.',
      examples: [
        { target: 'هل لديكم دواء لالتهاب الحلق بدون وصفة؟', translit: 'Hal ladaykum dawaa\' li-ltihaab al-Halq bi-duuni waSfa?', pt: 'Vocês têm remédio para dor de garganta sem receita?' },
        { target: 'كم مرة في اليوم أتناول هذه الحبوب؟', translit: 'Kam marra fii al-yawm atanaawalu haadhihi al-Hubuub?', pt: 'Quantas vezes por dia tomo estes comprimidos?' },
        { target: 'يرجى تناول الدواء بعد الطعام.', translit: 'Yurjaa tanaawul ad-dawaa\' ba\'da aT-Ta\'aam.', pt: 'Por favor, tome o medicamento após as refeições.' },
        { target: 'هل توجد آثار جانبية لهذا الشراب؟', translit: 'Hal tuujadu aathaar jaanibiyya li-haadhaa ash-sharaab?', pt: 'Existem efeitos colaterais para este xarope?' },
        { target: 'أي صيدلية تعمل ليلا اليوم؟', translit: 'Ayyu Saydaliyya ta\'malu laylan al-yawm?', pt: 'Qual farmácia fica aberta hoje à noite?' }
      ],
      exercise: 'Simule pedir um remédio sem receita e perguntar se deve tomar após o almoço.'
    },
    {
      number: 53,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Marcando consulta médica e odontológica',
      focus: 'Use "حجز موعد مع الطبيب" (marcar consulta com o médico) e informe há quantos dias o sintoma começou.',
      examples: [
        { target: 'أود حجز موعد عاجل مع طبيب عام.', translit: 'Awaddu Hajz maw\'id \'aajil ma\'a Tabiib \'aamm.', pt: 'Gostaria de marcar uma consulta rápida com um clínico geral.' },
        { target: 'أعاني من سعال جاف منذ ثلاثة أيام.', translit: 'U\'aanii min su\'aal jaaff mundhu thalaathat ayyaam.', pt: 'Estou com tosse seca há três dias.' },
        { target: 'انكسر جزء صغير من ضرس اليوم.', translit: 'Inkasara juz\' Saghiir min Dirs al-yawm.', pt: 'Um pedacinho de um dente quebrou hoje.' },
        { target: 'لدي تأمين صحي شامل.', translit: 'Ladayya ta\'miin SiHHii shaamil.', pt: 'Eu tenho plano de saúde completo.' },
        { target: 'هل أحتاج إلى إجراء فحوصات إضافية؟', translit: 'Hal aHtaaju ilaa ijraa\' fuHuuSaat iDaafiyya?', pt: 'Preciso realizar exames adicionais?' }
      ],
      exercise: 'Escreva duas frases marcando consulta odontológica e citando um sintoma.'
    },
    {
      number: 54,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Atestado e aviso de doença no trabalho',
      focus: 'A expressão para licença médica é "إجازة مرضية" (ijaaza maraDiyya). Avise cedo e indique quem assume urgências.',
      examples: [
        { target: 'أشعر بتوعك اليوم وسأرتاح في المنزل.', translit: 'Ash\'uru bi-tawa\'\'uk al-yawm wa sa-artaaHu fii al-manzil.', pt: 'Estou indisposto hoje e vou descansar em casa.' },
        { target: 'منحني الطبيب إجازة مرضية حتى الأربعاء.', translit: 'ManaHanii aT-Tabiib ijaaza maraDiyya Hattaa al-arbi\'aa\'.', pt: 'O médico me deu atestado até quarta-feira.' },
        { target: 'تولى زميلي المهام العاجلة خلال غيابي.', translit: 'Tawallaa zamiilii al-mahaamm al-\'aajila khilaala ghiyaabii.', pt: 'Meu colega assumiu as tarefas urgentes durante minha ausência.' },
        { target: 'أرسلت التقرير الطبي للموارد البشرية.', translit: 'Arsaltu at-taqriir aT-Tibbii lil-mawaarid al-bashariyya.', pt: 'Enviei o laudo médico para o RH.' },
        { target: 'أتمنى لك الشفاء العاجل والصحة الدائمة.', translit: 'Atamannaa laka ash-shifaa\' al-\'aajil waS-SiHHa ad-daa\'ima.', pt: 'Desejo a você pronta recuperação e saúde constante.' }
      ],
      exercise: 'Escreva um aviso curto de ausência médica para seu gestor.'
    },
    {
      number: 55,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Emergências reais e pedido de socorro',
      focus: 'Memorize "اتصلوا بالإسعاف" (chamem uma ambulância) e "أحتاج إلى مساعدة عاجلة" (preciso de ajuda urgente).',
      examples: [
        { target: 'من فضلك اتصل بسيارة الإسعاف فورا!', translit: 'Min faDlik ittaSil bi-sayyaarat al-is\'aaf fawran!', pt: 'Por favor, chame uma ambulância imediatamente!' },
        { target: 'وقع حادث عند زاوية الشارع.', translit: 'Waqa\'a Haadith \'inda zaawiyat ash-shaari\'.', pt: 'Aconteceu um acidente na esquina da rua.' },
        { target: 'الشخص واع لكنه يشعر بدوار.', translit: 'Ash-shakhS waa\'in laakinnahu yash\'uru bi-duwaar.', pt: 'A pessoa está consciente, mas sente tontura.' },
        { target: 'أين توجد حقيبة الإسعافات الأولية؟', translit: 'Ayna tuujadu Haqiibat al-is\'aafaat al-awwaliyya?', pt: 'Onde fica o kit de primeiros socorros?' },
        { target: 'ابق معي حتى يصل الفريق الطبي.', translit: 'Ibqa ma\'ii Hattaa yaSila al-fariiq aT-Tibbii.', pt: 'Fique comigo até a equipe médica chegar.' }
      ],
      exercise: 'Fale em voz alta o pedido de ambulância seguido do seu endereço.'
    },
    {
      number: 56,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Sono, pausa e controle do estresse',
      focus: 'Use "أستريح" (descanso), "أركز" (me concentro) e "أتنفس بعمق" (respiro fundo).',
      examples: [
        { target: 'بعد أسبوع طويل أحتاج إلى راحة حقيقية.', translit: 'Ba\'da usbuu\' Tawiil aHtaaju ilaa raaHa Haqiiqiyya.', pt: 'Depois de uma semana longa preciso de descanso real.' },
        { target: 'عندما أنام قليلا يصعب علي التركيز.', translit: '\'Indamaa anaamu qaliilan yaS\'ubu \'alayya at-tarkiiz.', pt: 'Quando durmo pouco fica difícil me concentrar.' },
        { target: 'المشي القصير يخفف التوتر بسرعة.', translit: 'Al-mashy al-qaSiir yukhaffifu at-tawattur bi-sur\'a.', pt: 'Uma caminhada curta alivia a tensão rapidamente.' },
        { target: 'أضع هاتفي جانبا قبل النوم بساعة.', translit: 'ADa\'u haatifii jaaniban qabla an-nawm bi-saa\'a.', pt: 'Deixo meu celular de lado uma hora antes de dormir.' },
        { target: 'تمارين التنفس تساعدني على الهدوء.', translit: 'Tamaariin at-tanaffus tusaa\'idunii \'alaa al-huduu\'.', pt: 'Exercícios de respiração me ajudam a ficar calmo.' }
      ],
      exercise: 'Escreva dois hábitos simples que melhoram seu sono ou diminuem o estresse.'
    },
    {
      number: 57,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Esportes e hábitos saudáveis',
      focus: 'Use "أمارس" (eu pratico) para esportes e atividades contínuas: أمارس السباحة، أمارس الجري.',
      examples: [
        { target: 'أذهب إلى النادي الرياضي ثلاث مرات أسبوعيا.', translit: 'Adhhabu ilaa an-naadii ar-riyaaDii thalaatha marraat usbuu\'iyyan.', pt: 'Vou à academia três vezes por semana.' },
        { target: 'أقوم بالإحماء عشر دقائق قبل التمرين.', translit: 'Aquumu bil-iHmaa\' \'ashr daqaa\'iq qabla at-tamriin.', pt: 'Faço aquecimento por dez minutos antes do treino.' },
        { target: 'أحب السباحة في الصباح الباكر.', translit: 'UHibbu as-sibaaHa fii aS-SabaaH al-baakir.', pt: 'Gosto de nadar bem cedo pela manhã.' },
        { target: 'بعد الرياضة أشرب الكثير من الماء.', translit: 'Ba\'da ar-riyaaDa ashrabu al-kathiira min al-maa\'.', pt: 'Depois do esporte bebo bastante água.' },
        { target: 'الحركة اليومية تحسن المزاج والصحة.', translit: 'Al-Haraka al-yawmiyya tuHassinu al-mizaaj waS-SiHHa.', pt: 'O movimento diário melhora o humor e a saúde.' }
      ],
      exercise: 'Conte qual atividade física você faz usando "أمارس" ou "أذهب إلى".'
    },
    {
      number: 58,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Alergias e restrições alimentares',
      focus: 'A construção é "لدي حساسية من + item" (tenho alergia a...).',
      examples: [
        { target: 'لدي حساسية شديدة من الفول السوداني.', translit: 'Ladayya Hasaasiyya shadiida min al-fuul as-suudaanii.', pt: 'Tenho alergia forte a amendoim.' },
        { target: 'تزداد حساسية الربيع عند الكثيرين في هذا الموسم.', translit: 'Tazdaadu Hasaasiyyat ar-rabii\' \'inda al-kathiiriina fii haadhaa al-mawsim.', pt: 'A alergia de primavera aumenta em muitos nesta estação.' },
        { target: 'يرجى فحص المكونات الموجودة على العبوة.', translit: 'Yurjaa faHS al-mukawwinaat al-mawjuuda \'alaa al-\'ubuwwa.', pt: 'Por favor, verifique os ingredientes na embalagem.' },
        { target: 'هل هذه الحلوى خالية من اللاكتوز؟', translit: 'Hal haadhihi al-Halwaa khaaliya min al-laaktuuz?', pt: 'Este doce é livre de lactose?' },
        { target: 'أحمل دواء الحساسية معي دائما للطوارئ.', translit: 'AHmilu dawaa\' al-Hasaasiyya ma\'ii daa\'iman liT-Tawaari\'.', pt: 'Levo sempre o remédio de alergia comigo para emergências.' }
      ],
      exercise: 'Pergunte em árabe se um produto é livre de determinado ingrediente.'
    },
    {
      number: 59,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Dando conselhos práticos com delicadeza',
      focus: 'Use "أنصحك بـ" (eu lhe aconselho) ou "من الأفضل أن" (é melhor que) para dar orientação suave.',
      examples: [
        { target: 'من الأفضل أن تأخذ استراحة قصيرة الآن.', translit: 'Min al-afDal an ta\'khudha istiraaHa qaSiira al-aan.', pt: 'É melhor você fazer uma pausa curta agora.' },
        { target: 'أنصحك بشرب شاي دافئ مع الزنجبيل.', translit: 'AnSaHuka bi-shurb shaay daafi\' ma\'a az-zanjabiil.', pt: 'Aconselho beber chá morno com gengibre.' },
        { target: 'لو كنت مكانك لراجعت الطبيب للاطمئنان.', translit: 'Law kuntu makaanaka la-raaja\'tu aT-Tabiib lil-iTmi\'naan.', pt: 'Se eu estivesse no seu lugar consultaria o médico para tranquilidade.' },
        { target: 'أغلق الحاسوب اليوم واسترح جيدا.', translit: 'Aghliq al-Haasuub al-yawm wa-stariH jayyidan.', pt: 'Desligue o computador hoje e descanse bem.' },
        { target: 'ضع طبقة خفيفة من المرهم صباحا ومساء.', translit: 'Da\' Tabaqa khafiifa min al-marham SabaaHan wa masaa\'an.', pt: 'Aplique uma camada fina da pomada de manhã e à noite.' }
      ],
      exercise: 'Dê dois conselhos gentis a um colega cansado usando "أنصحك" e "من الأفضل".'
    },
    {
      number: 60,
      module: 6,
      moduleTitle: 'Saúde, Bem-estar e Imprevistos',
      title: 'Seguro, polícia e perda de documentos',
      focus: 'Termos úteis em imprevistos: بلاغ فقدان (boletim de perda), تجميد البطاقة (bloquear cartão), شركة التأمين (seguradora).',
      examples: [
        { target: 'اضطررت إلى إيقاف بطاقتي الائتمانية فورا.', translit: 'IDTarartu ilaa iiqaaf biTaaqatii al-i\'timaaniyya fawran.', pt: 'Tive que bloquear meu cartão de crédito imediatamente.' },
        { target: 'متى يمكنني استلام محضر الفقدان؟', translit: 'Mataa yumkinunii istilaam maHDar al-fuqdaan?', pt: 'Quando posso retirar o registro de perda?' },
        { target: 'هل يغطي التأمين الحوادث خارج البلاد؟', translit: 'Hal yughaTTii at-ta\'miin al-Hawaadith khaarija al-bilaad?', pt: 'O seguro cobre incidentes fora do país?' },
        { target: 'احتفظ بجميع الإيصالات لتقديم طلب التعويض.', translit: 'IhtafiZ bi-jamii\' al-iiSaalaat li-taqdiim Talab at-ta\'wiiD.', pt: 'Guarde todos os recibos para solicitar o reembolso.' },
        { target: 'أبلغت الجهات المختصة بالواقعة هذا الصباح.', translit: 'Ablaghtu al-jihaat al-mukhtaSSa bil-waaqi\'a haadhaa aS-SabaaH.', pt: 'Comuniquei o ocorrido aos órgãos competentes hoje de manhã.' }
      ],
      exercise: 'Escreva duas ações imediatas em caso de perda de carteira em viagem.'
    },
    {
      number: 61,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Organizando estudos e falando de aprendizado',
      focus: 'Conecte razão e motivo com "لأن" (porque): أدرس يوميا لأن الاستمرار هو الأهم.',
      examples: [
        { target: 'أتعلم عشرين دقيقة يوميا لأن الاستمرار يصنع الفرق.', translit: 'Ata\'allamu \'ishriina daqiiqa yawmiyyan li-anna al-istimraar yaSna\'u al-farq.', pt: 'Estudo vinte minutos por dia porque a constância faz a diferença.' },
        { target: 'أحفظ الكلمات الجديدة بسهولة أكبر في الصباح.', translit: 'AHfaZu al-kalimaat al-jadiida bi-suhuula akbar fii aS-SabaaH.', pt: 'Memorizo palavras novas com mais facilidade de manhã.' },
        { target: 'أكتب الأفعال الصعبة داخل جمل كاملة.', translit: 'Aktubu al-af\'aal aS-Sa\'ba daakhil jumal kaamila.', pt: 'Escrevo verbos difíceis dentro de frases completas.' },
        { target: 'أصبح فهم الاستماع أسهل بكثير من البداية.', translit: 'ASbaHa fahm al-istimaa\' as-hal bi-kathiir min al-bidaaya.', pt: 'A compreensão auditiva ficou muito mais fácil que no início.' },
        { target: 'أراجع جميع ملاحظات الأسبوع يوم الأحد.', translit: 'Uraaji\'u jamii\' mulaaHaZaat al-usbuu\' yawm al-aHad.', pt: 'Reviso todas as anotações da semana no domingo.' }
      ],
      exercise: 'Explique por que você está estudando árabe em uma frase com "لأن".'
    },
    {
      number: 62,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Aulas, dúvidas e pedidos ao professor',
      focus: 'Pergunte sem hesitar: "هل يمكنك توضيح..." (Você pode esclarecer...) e "مثال عملي" (exemplo prático).',
      examples: [
        { target: 'هل يمكنك توضيح الفرق بين هاتين الكلمتين؟', translit: 'Hal yumkinuka tawDiiH al-farq bayna haatayn al-kalimatayn?', pt: 'Você pode esclarecer a diferença entre estas duas palavras?' },
        { target: 'أنهيت معظم الواجب لكن السؤال الرابع غير واضح.', translit: 'Anhaytu mu\'Zam al-waajib laakinna as-su\'aal ar-raabi\' ghayr waaDiH.', pt: 'Terminei quase toda a tarefa, mas a quarta pergunta não está clara.' },
        { target: 'هل لدينا مثال واقعي من الحياة اليومية؟', translit: 'Hal ladaynaa mithaal waaqi\'ii min al-Hayaat al-yawmiyya?', pt: 'Temos um exemplo real do cotidiano?' },
        { target: 'هل أستطيع تلخيص الفكرة بأسلوبي الخاص؟', translit: 'Hal astaTii\'u talkhiiS al-fikra bi-usluubii al-khaaSS?', pt: 'Posso resumir a ideia com as minhas próprias palavras?' },
        { target: 'متى آخر موعد لتسليم المشروع؟', translit: 'Mataa aakhir maw\'id li-tasliim al-mashruu\'?', pt: 'Qual é o prazo final para entregar o projeto?' }
      ],
      exercise: 'Escreva uma pergunta polida pedindo um exemplo prático durante a aula.'
    },
    {
      number: 63,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Computador, arquivos e nuvem',
      focus: 'Verbos digitais frequentes: أحفظ (salvo), أحذف (apago), أحمل (baixo), أرفع (subo/envio), أطبع (imprimo).',
      examples: [
        { target: 'احفظ الجدول على الجهاز وفي السحابة.', translit: 'IHfaZ al-jadwal \'alaa al-jihaaz wa fii as-saHaaba.', pt: 'Salve a planilha no aparelho e na nuvem.' },
        { target: 'أقوم الآن بتنزيل النسخة الجديدة من الملف.', translit: 'Aquumu al-aan bi-tanziil an-nuskha al-jadiida min al-malaff.', pt: 'Estou baixando agora a nova versão do arquivo.' },
        { target: 'حذفت المسودة الصحيحة عن طريق الخطأ.', translit: 'Hadhaftu al-musawwada aS-SaHiiHa \'an Tariiq al-khaTa\'.', pt: 'Apaguei o rascunho certo por engano.' },
        { target: 'الطابعة لا تتصل بجهاز الحاسوب المحمول.', translit: 'AT-Taabi\'a laa tattaSilu bi-jihaaz al-Haasuub al-maHmuul.', pt: 'A impressora não se conecta ao notebook.' },
        { target: 'أرسل لي رابط المجلد المشترك من فضلك.', translit: 'Arsil lii raabiT al-mujallad al-mushtarak min faDlik.', pt: 'Envie-me o link da pasta compartilhada, por favor.' }
      ],
      exercise: 'Escreva duas instruções curtas envolvendo salvar e compartilhar um arquivo.'
    },
    {
      number: 64,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Internet, Wi-Fi e problemas em chamadas',
      focus: 'Explique falhas rapidamente: "الاتصال ينقطع" (a conexão está caindo), "الصوت مكتوم" (áudio mutado).',
      examples: [
        { target: 'الاتصال ينقطع باستمرار أثناء المكالمة.', translit: 'Al-ittiSaal yanqaTi\'u bi-stimraar athnaa\' al-mukaalama.', pt: 'A conexão cai constantemente durante a chamada.' },
        { target: 'هل جربت إعادة تشغيل جهاز التوجيه؟', translit: 'Hal jarrabta i\'aadat tashghiil jihaaz at-tawjiih?', pt: 'Você tentou reiniciar o roteador?' },
        { target: 'يبدو أن الميكروفون مكتوم في المتصفح.', translit: 'Yabduu anna al-miikruufuun maktuum fii al-mutaSaffiH.', pt: 'Parece que o microfone está mutado no navegador.' },
        { target: 'الصفحة تحمل ببطء شديد اليوم.', translit: 'AS-SafHa tuHammilu bi-buT\' shadiid al-yawm.', pt: 'A página está carregando muito devagar hoje.' },
        { target: 'سأغلق الكاميرا مؤقتا ليظل الصوت مستقرا.', translit: 'Sa-ughliqu al-kaamiiraa mu\'aqqatan li-yaZalla aS-Sawt mustaqirran.', pt: 'Vou desligar a câmera temporariamente para o áudio ficar estável.' }
      ],
      exercise: 'Avise em uma chamada que vai desligar a câmera para manter o som claro.'
    },
    {
      number: 65,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Segurança digital e privacidade',
      focus: 'Vocabulário moderno: كلمة مرور قوية (senha forte), تحقق ثنائي (2FA), نسخة احتياطية (backup).',
      examples: [
        { target: 'استخدم كلمة مرور طويلة ومختلفة لكل حساب.', translit: 'Istakhdim kalimat muruur Tawiila wa mukhtalifa li-kull Hisaab.', pt: 'Use uma senha longa e diferente para cada conta.' },
        { target: 'فعلت التحقق الثنائي في بريدي الإلكتروني.', translit: 'Fa\'\'altu at-taHaqquq ath-thunaa\'ii fii bariidii al-iliktruunii.', pt: 'Ativei a verificação em dois fatores no meu e-mail.' },
        { target: 'لا تضغط أبدا على روابط مشبوهة في رسائل مجهولة.', translit: 'Laa taDghaT abadan \'alaa rawaabiT mashbuuha fii rasaa\'il majhuula.', pt: 'Nunca clique em links suspeitos em mensagens desconhecidas.' },
        { target: 'هذا التطبيق يطلب صلاحيات أكثر من اللازم.', translit: 'Haadhaa at-taTbiiq yaTlubu SalaaHiyyaat akthara min al-laazim.', pt: 'Este aplicativo pede permissões além do necessário.' },
        { target: 'النسخ الاحتياطي التلقائي يعمل كل ليلة.', translit: 'An-naskh al-iHtiyaaTii at-tilqaa\'ii ya\'malu kull layla.', pt: 'O backup automático roda toda noite.' }
      ],
      exercise: 'Liste duas práticas essenciais de segurança digital em árabe.'
    },
    {
      number: 66,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Redes sociais e foco digital',
      focus: 'Use "ألاحظ أن" (percebo que) e "أعتقد أن" (acredito que) para compartilhar reflexões sobre tecnologia.',
      examples: [
        { target: 'ألاحظ أنني أعمل بهدوء أكبر بدون إشعارات.', translit: 'UlaaHiZu annanii a\'malu bi-huduu\' akbar bi-duuni ish\'aaraat.', pt: 'Percebo que trabalho com mais calma sem notificações.' },
        { target: 'تشارك بعض القنوات نصائح قصيرة ومفيدة فعلا.', translit: 'Tushaariku ba\'D al-qanawaat naSaa\'iH qaSiira wa mufiida fi\'lan.', pt: 'Alguns canais compartilham dicas curtas e realmente úteis.' },
        { target: 'أحدد وقت الشاشة مساء بوعي.', translit: 'UHaddidu waqt ash-shaasha masaa\'an bi-wa\'y.', pt: 'Eu limito meu tempo de tela à noite com consciência.' },
        { target: 'أتحقق من المصدر مرتين قبل مشاركة أي خبر.', translit: 'AtaHaqqaqu min al-maSdar marratayn qabla mushaarakat ayyi khabar.', pt: 'Verifico a fonte duas vezes antes de compartilhar qualquer notícia.' },
        { target: 'كان هذا الفيديو القصير مليئا بأفكار عملية.', translit: 'Kaana haadhaa al-fiidyuu al-qaSiir malii\'an bi-afkaar \'amaliyya.', pt: 'Este vídeo curto estava cheio de ideias práticas.' }
      ],
      exercise: 'Escreva uma frase com "ألاحظ أن" sobre seu uso do celular.'
    },
    {
      number: 67,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Inteligência artificial e ferramentas modernas',
      focus: 'Use "لـ" ou "لكي" (para que) ao explicar como a automação apoia o seu trabalho.',
      examples: [
        { target: 'أستخدم أدوات الذكاء الاصطناعي لكي أنظم المسودات بسرعة.', translit: 'Astakhdimu adawaat adh-dhakaa\' al-iSTinaa\'ii li-kay unaZZima al-musawwadaat bi-sur\'a.', pt: 'Uso ferramentas de inteligência artificial para organizar rascunhos rapidamente.' },
        { target: 'الأتمتة توفر الوقت في التقارير المتكررة.', translit: 'Al-atmata tuwaffiru al-waqt fii at-taqaariir al-mutakarrira.', pt: 'A automação economiza tempo em relatórios repetitivos.' },
        { target: 'يجب دائما مراجعة النتائج بعين نقدية.', translit: 'Yajibu daa\'iman muraaja\'at an-nataa\'ij bi-\'ayn naqdiyya.', pt: 'É preciso sempre revisar os resultados com olhar crítico.' },
        { target: 'المثال الواضح يساعد النظام على فهم النبرة المطلوبة.', translit: 'Al-mithaal al-waaDiH yusaa\'idu an-niZaam \'alaa fahm an-nabra al-maTluuba.', pt: 'Um exemplo claro ajuda o sistema a entender o tom desejado.' },
        { target: 'بهذه الطريقة يبقى وقت أكبر للقرارات المهمة.', translit: 'Bi-haadhihi aT-Tariiqa yabqaa waqt akbar lil-qaraaraat al-muhimma.', pt: 'Desse modo sobra mais tempo para as decisões importantes.' }
      ],
      exercise: 'Explique uma utilidade da tecnologia no estudo de idiomas usando "لكي".'
    },
    {
      number: 68,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Notícias, artigos e podcasts',
      focus: 'Use "وفقا للتقرير" (segundo o relatório) e "يتناول هذا المقال" (este artigo aborda).',
      examples: [
        { target: 'تتناول هذه الحلقة موضوع البناء المستدام.', translit: 'Tatanaawalu haadhihi al-Halqa mawDuu\' al-binaa\' al-mustadaam.', pt: 'Este episódio aborda o tema da construção sustentável.' },
        { target: 'وفقا للتقرير ارتفعت الأرقام في الربع الثاني.', translit: 'Wafqan lit-taqriir irtafa\'at al-arqaam fii ar-rub\' ath-thaanii.', pt: 'Segundo o relatório os números subiram no segundo trimestre.' },
        { target: 'أستمع صباحا إلى موجز أخبار قصير.', translit: 'Astami\'u SabaaHan ilaa muujaz akhbaar qaSiir.', pt: 'Ouço de manhã um resumo curto de notícias.' },
        { target: 'يمكن تلخيص الفكرة الرئيسية في جملتين.', translit: 'Yumkinu talkhiiS al-fikra ar-ra\'iisiyya fii jumlatayn.', pt: 'Pode-se resumir a ideia principal em duas frases.' },
        { target: 'يجب الانتباه دائما إلى تاريخ نشر الدراسة.', translit: 'Yajibu al-intibaah daa\'iman ilaa taariikh nashr ad-diraasa.', pt: 'É preciso sempre prestar atenção à data de publicação do estudo.' }
      ],
      exercise: 'Resuma o tema principal de um artigo ou vídeo que você viu recentemente.'
    },
    {
      number: 69,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Suporte técnico e reporte de bugs',
      focus: 'Ao abrir um chamado técnico, informe quando começou, dispositivo afetado e captura de tela anexa.',
      examples: [
        { target: 'بعد التحديث الأخير لم يعد التطبيق يعمل.', translit: 'Ba\'da at-taHdiith al-akhiir lam ya\'ud at-taTbiiq ya\'malu.', pt: 'Após a última atualização o aplicativo parou de funcionar.' },
        { target: 'أرفقت لقطة شاشة لرسالة الخطأ.', translit: 'Arfaqtu laqTat shaasha li-risaalat al-khaTa\'.', pt: 'Anexei uma captura de tela da mensagem de erro.' },
        { target: 'تظهر المشكلة على الهاتف المحمول فقط.', translit: 'TaZharu al-mushkila \'alaa al-haatif al-maHmuul faqaT.', pt: 'O problema aparece apenas no celular.' },
        { target: 'هل يمكنكم منح هذا الطلب أولوية عاجلة؟', translit: 'Hal yumkinukum manH haadhaa aT-Talab awlawiyya \'aajila?', pt: 'Vocês podem dar prioridade urgente a este chamado?' },
        { target: 'إعادة ضبط الإعدادات حلت المشكلة تماما.', translit: 'I\'aadat DabT al-i\'daadaat Hallat al-mushkila tamaaman.', pt: 'Restaurar as configurações resolveu o problema completamente.' }
      ],
      exercise: 'Escreva duas frases reportando um erro no app e anexando captura de tela.'
    },
    {
      number: 70,
      module: 7,
      moduleTitle: 'Estudos, Tecnologia e Internet',
      title: 'Estudo autônomo e metas de 90 dias',
      focus: 'Use "إذا" (se) para ligar hábitos constantes a resultados concretos.',
      examples: [
        { target: 'إذا تدربت صباحا فسأحقق هدفي بانتظام أكبر.', translit: 'Idhaa tadarrabtu SabaaHan fa-sa-uHaqqiqu hadafii bi-ntiZaam akbar.', pt: 'Se eu treinar de manhã, cumprirei minha meta com mais constância.' },
        { target: 'بنهاية يونيو أرغب في إجراء محادثات يومية سلسة.', translit: 'Bi-nihaayat yuunyuu arghabu fii ijraa\' muHaadathaat yawmiyya salisa.', pt: 'Até o fim de junho desejo conduzir conversas diárias fluidas.' },
        { target: 'الاختبارات الأسبوعية القصيرة تظهر التقدم الحقيقي.', translit: 'Al-ikhtibaaraat al-usbuu\'iyya al-qaSiira tuZhiru at-taqaddum al-Haqiiqii.', pt: 'Pequenos testes semanais mostram o progresso real.' },
        { target: 'أركز حاليا بشكل أكبر على الاستماع الطبيعي.', translit: 'Urakkizu Haaliyyan bi-shakl akbar \'alaa al-istimaa\' aT-Tabii\'ii.', pt: 'Foco agora ainda mais na escuta natural.' },
        { target: 'الأخطاء جزء من التعلم طالما نستفيد منها.', translit: 'Al-akhTaa\' juz\' min at-ta\'allum Taalamaa nastafiidu minhaa.', pt: 'Erros fazem parte do aprendizado enquanto aprendemos com eles.' }
      ],
      exercise: 'Escreva sua meta de árabe para os próximos três meses usando "إذا".'
    },
    {
      number: 71,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentando sua função e equipe',
      focus: 'Use "أنا مسؤول عن" (sou responsável por) e "أتعاون مع" (colaboro com) para apresentar seu papel profissional.',
      examples: [
        { target: 'أنا مسؤول عن تنسيق الموردين والمواعيد.', translit: 'Ana mas\'uul \'an tansiiq al-muwarridiin wal-mawaa\'iid.', pt: 'Sou responsável pela coordenação dos fornecedores e prazos.' },
        { target: 'في دوري أتابع فحص الجودة باستمرار.', translit: 'Fii dawrii utaabi\'u faHS al-jawda bi-stimraar.', pt: 'No meu cargo acompanho a verificação de qualidade continuamente.' },
        { target: 'أعمل عن قرب مع فريقي المبيعات والتقنية.', translit: 'A\'malu \'an qurb ma\'a fariiqay al-mabii\'aat wat-tiqniyya.', pt: 'Trabalho de perto com as equipes de vendas e tecnologia.' },
        { target: 'يتكون فريقنا حاليا من سبعة متخصصين.', translit: 'Yatakawwanu fariiqunaa Haaliyyan min sab\'at mutakhaSSiSiin.', pt: 'Nossa equipe é composta atualmente por sete especialistas.' },
        { target: 'أقود اجتماع المتابعة الأسبوعي كل يوم ثلاثاء.', translit: 'Aquudu ijtimaa\' al-mutaaba\'a al-usbuu\'ii kull yawm thulaathaa\'.', pt: 'Conduzo a reunião semanal de acompanhamento toda terça-feira.' }
      ],
      exercise: 'Apresente seu cargo e uma responsabilidade em duas frases.'
    },
    {
      number: 72,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Abrindo reuniões e alinhando pauta',
      focus: 'Inicie reuniões citando "جدول الأعمال" (pauta), "الهدف" (objetivo) e tempo disponível.',
      examples: [
        { target: 'يسعدني انضمام الجميع في الوقت المحدد.', translit: 'Yus\'idunii inDimaam al-jamii\' fii al-waqt al-muHaddad.', pt: 'Fico feliz com a entrada de todos no horário combinado.' },
        { target: 'دعونا نراجع جدول أعمال اليوم بسرعة.', translit: 'Da\'uunaa nuraaji\'u jadwal a\'maal al-yawm bi-sur\'a.', pt: 'Vamos revisar rapidamente a pauta de hoje.' },
        { target: 'لدينا خمس وأربعون دقيقة لهذا اللقاء.', translit: 'Ladaynaa khams wa arba\'uuna daqiiqa li-haadhaa al-liqaa\'.', pt: 'Temos quarenta e cinco minutos para este encontro.' },
        { target: 'هدف الاجتماع هو الوصول إلى قرار واضح.', translit: 'Hadaf al-ijtimaa\' huwa al-wuSuul ilaa qaraar waaDiH.', pt: 'O objetivo da reunião é chegar a uma decisão clara.' },
        { target: 'قبل البدء، هل هناك إضافات على الجدول؟', translit: 'Qabla al-bad\', hal hunaaka iDaafaat \'alaa al-jadwal?', pt: 'Antes de começar, há algum acréscimo à pauta?' }
      ],
      exercise: 'Abra uma reunião simulada dizendo objetivo e duração.'
    },
    {
      number: 73,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Participando e concordando com elegância',
      focus: 'Use "هل أسمح لي بإضافة..." (posso acrescentar...) e "أتفق معك تماما" (concordo plenamente).',
      examples: [
        { target: 'هل تسمح لي بإضافة نقطة سريعة هنا؟', translit: 'Hal tasmaHu lii bi-iDaafat nuqTa sarii\'a hunaa?', pt: 'Permite que eu acrescente um ponto rápido aqui?' },
        { target: 'أتفق معكم تماما في هذا الرأي.', translit: 'Attafiqu ma\'akum tamaaman fii haadhaa ar-ra\'y.', pt: 'Concordo plenamente com vocês nessa opinião.' },
        { target: 'أرى الفكرة مشابهة لكن لدي ملاحظة إضافية.', translit: 'Araa al-fikra mushaabiha laakinna ladayya mulaaHaZa iDaafiyya.', pt: 'Vejo a ideia de forma parecida, mas tenho uma observação adicional.' },
        { target: 'هل يمكننا مناقشة هذا الجزء لاحقا بشكل منفصل؟', translit: 'Hal yumkinunaa munaaqashat haadhaa al-juz\' laaHiqan bi-shakl munfaSil?', pt: 'Podemos discutir esta parte depois separadamente?' },
        { target: 'شكرا على هذا التلخيص الواضح للنقاط.', translit: 'Shukran \'alaa haadhaa at-talkhiiS al-waaDiH lin-niqaaT.', pt: 'Obrigado por este resumo claro dos pontos.' }
      ],
      exercise: 'Escreva uma forma educada de concordar parcialmente e complementar a ideia.'
    },
    {
      number: 74,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Andamento de projeto, marcos e prazos',
      focus: 'Vocabulário de gestão: ضمن الجدول (no prazo), تأخر (atrasou), اكتمل (foi concluído).',
      examples: [
        { target: 'المرحلة الأولى تسير ضمن الجدول الزمني.', translit: 'Al-marHala al-uulaa tasiiru Dimna al-jadwal az-zamanii.', pt: 'A primeira fase segue dentro do cronograma.' },
        { target: 'تأجلت الموافقة النهائية إلى يوم الخميس.', translit: 'Ta\'ajjalat al-muwaafaqa an-nihaa\'iyya ilaa yawm al-khamiis.', pt: 'A aprovação final foi adiada para quinta-feira.' },
        { target: 'أنهينا مرحلة الاختبار بنجاح.', translit: 'Anhaynaa marHalat al-ikhtibaar bi-najaaH.', pt: 'Concluímos a fase de testes com sucesso.' },
        { target: 'الخطوة التالية تعتمد على بيانات المستودع.', translit: 'Al-khuTwa at-taaliya ta\'tamidu \'alaa bayaanaat al-mustawda\'.', pt: 'O próximo passo depende dos dados do depósito.' },
        { target: 'نهدف إلى إغلاق الترحيل قبل نهاية الشهر.', translit: 'Nahdifu ilaa ighlaaq at-tarHiil qabla nihaayat ash-shahr.', pt: 'Nosso objetivo é concluir a migração antes do fim do mês.' }
      ],
      exercise: 'Informe o status de um projeto dizendo o que terminou e o que falta.'
    },
    {
      number: 75,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'E-mails corporativos claros e respeitosos',
      focus: 'Use "مرفق لكم" (em anexo) e encerre com "مع خالص التحية" (com cordiais cumprimentos).',
      examples: [
        { target: 'تجدون في المرفقات العرض المحدث.', translit: 'Tajiduuna fii al-murfaqaat al-\'arD al-muHaddath.', pt: 'Vocês encontram em anexo a apresentação atualizada.' },
        { target: 'شكرا لكم على الرد السريع يوم أمس.', translit: 'Shukran lakum \'alaa ar-radd as-sarii\' yawm ams.', pt: 'Obrigado pelo retorno rápido de ontem.' },
        { target: 'هل يمكن إرسال المستند قبل يوم الجمعة؟', translit: 'Hal yumkinu irsaal al-mustanad qabla yawm al-jumu\'a?', pt: 'É possível enviar o documento antes de sexta-feira?' },
        { target: 'سأبقيكم على اطلاع بجميع الخطوات القادمة.', translit: 'Sa-ubqiikum \'alaa iTTilaa\' bi-jamii\' al-khuTuwaat al-qaadima.', pt: 'Manterei vocês informados sobre todos os próximos passos.' },
        { target: 'أنا تحت تصرفكم لأي استفسار إضافي.', translit: 'Ana taHta taSarrufikum li-ayyi istifsaar iDaafii.', pt: 'Estou à disposição para qualquer dúvida adicional.' }
      ],
      exercise: 'Escreva um e-mail curto de três linhas encaminhando um documento em anexo.'
    },
    {
      number: 76,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Delegando tarefas e prioridades',
      focus: 'Defina claramente responsável, prioridade ("أولوية قصوى") e prazo final ("في موعد أقصاه").',
      examples: [
        { target: 'هل يمكنك تحديث الجداول قبل ظهر الغد؟', translit: 'Hal yumkinuka taHdiith al-jadaawil qabla Zuhr al-ghad?', pt: 'Você poderia atualizar as planilhas antes do meio-dia de amanhã?' },
        { target: 'لهذا الملف أولوية قصوى هذا الأسبوع.', translit: 'Li-haadhaa al-malaff awlawiyya quSwaa haadhaa al-usbuu\'.', pt: 'Este tema tem prioridade máxima nesta semana.' },
        { target: 'يرجى تنسيق التعديلات مع ليلى قبل الإرسال.', translit: 'Yurjaa tansiiq at-ta\'diilaat ma\'a Laylaa qabla al-irsaal.', pt: 'Por favor, alinhe os ajustes com Layla antes do envio.' },
        { target: 'من سيتولى كتابة محضر الاجتماع اليوم؟', translit: 'Man sayatawallaa kitaabat maHDar al-ijtimaa\' al-yawm?', pt: 'Quem vai assumir a ata da reunião de hoje?' },
        { target: 'أبلغني بمجرد جاهزية المسودة.', translit: 'Ablighnii bi-mujarrad jaahiziyyat al-musawwada.', pt: 'Avise-me assim que o rascunho estiver pronto.' }
      ],
      exercise: 'Delegue uma tarefa citando ação, colega e prazo.'
    },
    {
      number: 77,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Feedback construtivo para a equipe',
      focus: 'Reconheça o ponto positivo específico antes de sugerir uma melhoria concreta.',
      examples: [
        { target: 'كان تنظيم الشرائح واضحا ومرتبا للغاية.', translit: 'Kaana tanZiim ash-sharaa\'iH waaDiHan wa murattaban lil-ghaaya.', pt: 'A organização dos slides ficou extremamente clara.' },
        { target: 'في المرة القادمة سيكون التحديث المبكر مفيدا جدا.', translit: 'Fii al-marra al-qaadima sayakuunu at-taHdiith al-mubakkir mufiidan jiddan.', pt: 'Da próxima vez uma atualização mais cedo será muito útil.' },
        { target: 'أعجبني هدوؤك أثناء الإجابة على الأسئلة.', translit: 'A\'jabanii huduu\'uka athnaa\' al-ijaaba \'alaa al-as\'ila.', pt: 'Gostei da sua calma ao responder às perguntas.' },
        { target: 'أقترح اختصار المقدمة قليلا.', translit: 'AqtariHu ikhtiSaar al-muqaddima qaliilan.', pt: 'Sugiro encurtar um pouco a introdução.' },
        { target: 'شكرا على صراحتك، سأطبق هذه الملاحظة فورا.', translit: 'Shukran \'alaa SaraaHatika, sa-uTabbiqu haadhihi al-mulaaHaZa fawran.', pt: 'Obrigado pela franqueza, vou aplicar esta observação imediatamente.' }
      ],
      exercise: 'Escreva um feedback com um elogio objetivo e uma sugestão de melhoria.'
    },
    {
      number: 78,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Apresentando números, metas e indicadores',
      focus: 'Verbos para relatórios: ارتفع (subiu), انخفض (caiu), بلغ (atingiu), ينمو (cresce).',
      examples: [
        { target: 'ارتفعت إيراداتنا بنسبة اثني عشر بالمئة مقارنة بالعام الماضي.', translit: 'Irtafa\'at iiraadaatunaa bi-nisbat ithnay \'ashara bil-mi\'a muqaaranatan bil-\'aam al-maaDii.', pt: 'Nossa receita subiu doze por cento em comparação ao ano passado.' },
        { target: 'انخفض متوسط وقت المعالجة إلى يومين.', translit: 'InkhafaDa mutawassiT waqt al-mu\'aalaja ilaa yawmayn.', pt: 'O tempo médio de processamento caiu para dois dias.' },
        { target: 'تبقى نسبة رضا العملاء فوق تسعين بالمئة.', translit: 'Tabqaa nisbat riDaa al-\'umalaa\' fawqa tis\'iina bil-mi\'a.', pt: 'O índice de satisfação dos clientes se mantém acima de noventa por cento.' },
        { target: 'كما يظهر في الرسم البياني، تنمو هذه القناة بثبات.', translit: 'Kamaa yaZharu fii ar-rasm al-bayaanii, tanmuu haadhihi al-qanaat bi-thabaat.', pt: 'Como mostra o gráfico, este canal cresce de forma constante.' },
        { target: 'بلغت التكلفة الإجمالية أربعة عشر ألف دولار.', translit: 'Balaghat at-taklifa al-ijmaaliyya arba\'ata \'ashara alf duulaar.', pt: 'O custo total atingiu catorze mil dólares.' }
      ],
      exercise: 'Escreva duas frases comentando um indicador que subiu e outro que caiu.'
    },
    {
      number: 79,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Trabalho remoto e fuso horário',
      focus: 'Alinhe horários com clareza usando "فارق التوقيت" (diferença de fuso) e "متاح عبر الإنترنت" (disponível online).',
      examples: [
        { target: 'بسبب فارق التوقيت أكون متاحا من الثانية بعد الظهر.', translit: 'Bi-sabab faariq at-tawqiit akuunu mutaaHan min ath-thaaniya ba\'da aZ-Zuhr.', pt: 'Devido ao fuso horário estou disponível a partir das duas da tarde.' },
        { target: 'أعمل عن بعد كل يوم أربعاء.', translit: 'A\'malu \'an bu\'d kull yawm arbi\'aa\'.', pt: 'Trabalho remotamente toda quarta-feira.' },
        { target: 'فعلت رسالة الغياب التلقائي للأسبوع القادم.', translit: 'Fa\'\'altu risaalat al-ghiyaab at-tilqaa\'ii lil-usbuu\' al-qaadim.', pt: 'Ativei a mensagem automática de ausência para a próxima semana.' },
        { target: 'للاستفسارات السريعة تجدني في الدردشة العملية.', translit: 'Lil-istifsaaraat as-sarii\'a tajidunii fii ad-dardasha al-\'amaliyya.', pt: 'Para dúvidas rápidas você me encontra no chat de trabalho.' },
        { target: 'أنهي يوم عملي اليوم في الساعة الخامسة.', translit: 'Unhii yawm \'amalii al-yawm fii as-saa\'a al-khaamisa.', pt: 'Encerro meu dia de trabalho hoje às cinco horas.' }
      ],
      exercise: 'Escreva uma nota informando seu horário online considerando diferença de fuso.'
    },
    {
      number: 80,
      module: 8,
      moduleTitle: 'Trabalho, Reuniões e Projetos',
      title: 'Encerrando reuniões com ata e próximos passos',
      focus: 'Resumo final protege o projeto: diga a decisão tomada, o responsável e a data da próxima reunião.',
      examples: [
        { target: 'سألخص نتائج اجتماعنا الثلاث بسرعة.', translit: 'Sa-ulakhkhiSu nataa\'ij ijtimaa\'inaa ath-thalaath bi-sur\'a.', pt: 'Vou resumir rapidamente os três resultados da nossa reunião.' },
        { target: 'سيصلكم المحضر اليوم مساء عبر البريد.', translit: 'SayaSilukum al-maHDar al-yawm masaa\'an \'abra al-bariid.', pt: 'A ata chegará para vocês hoje à noite por e-mail.' },
        { target: 'سيراجع طارق التكاليف ويرد يوم الأربعاء.', translit: 'Sayuraaji\'u Taariq at-takaaliif wa yaruddu yawm al-arbi\'aa\'.', pt: 'Tariq vai revisar os custos e responde na quarta-feira.' },
        { target: 'اجتماعنا القادم سيكون بعد أسبوعين تماما.', translit: 'Ijtimaa\'unaa al-qaadim sayakuunu ba\'da usbuu\'ayn tamaaman.', pt: 'Nossa próxima reunião será exatamente daqui a duas semanas.' },
        { target: 'شكرا لكم جميعا على التعاون المثمر.', translit: 'Shukran lakum jamii\'an \'alaa at-ta\'aawun al-muthmir.', pt: 'Obrigado a todos pela colaboração produtiva.' }
      ],
      exercise: 'Feche uma reunião simulada listando resumo, responsável e data.'
    },
    {
      number: 81,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Resumo profissional e currículo em árabe',
      focus: 'Destaque anos de experiência, foco técnico e resultados de forma direta e sóbria.',
      examples: [
        { target: 'لدي خمس سنوات من الخبرة في تطوير البرمجيات.', translit: 'Ladayya khams sanawaat min al-khibra fii taTwiir al-barmajiyyaat.', pt: 'Tenho cinco anos de experiência em desenvolvimento de software.' },
        { target: 'في منصبي السابق قدت فريقا متعدد التخصصات.', translit: 'Fii manSibii as-saabiq qudtu fariiqan muta\'addid at-takhaSSuSaat.', pt: 'No meu cargo anterior liderei uma equipe multidisciplinar.' },
        { target: 'تتركز خبرتي في الأتمتة وتحسين العمليات.', translit: 'Tatarakkazu khibratii fii al-atmata wa taHsiin al-\'amaliyyaat.', pt: 'Minha experiência se concentra em automação e melhoria de processos.' },
        { target: 'أحمل شهادة جامعية في مجال الاقتصاد.', translit: 'AHmilu shahaada jaami\'iyya fii majaal al-iqtiSaad.', pt: 'Tenho diploma universitário na área de economia.' },
        { target: 'يسعدني إرسال نماذج من أعمالي عند الطلب.', translit: 'Yus\'idunii irsaal namaadhij min a\'maalii \'inda aT-Talab.', pt: 'Terei prazer em enviar amostras do meu trabalho sob solicitação.' }
      ],
      exercise: 'Redija duas frases de apresentação para o topo do seu perfil profissional.'
    },
    {
      number: 82,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Respostas estruturadas em entrevistas',
      focus: 'Organize histórias usando أول (primeiro), ثم (depois) e بفضل ذلك (graças a isso).',
      examples: [
        { target: 'نقطة قوتي الأساسية هي تنظيم المشكلات المعقدة بهدوء.', translit: 'NuqTat quwwatii al-asaasiyya hiya tanZiim al-mushkilaat al-mu\'aqqada bi-huduu\'.', pt: 'Meu principal ponto forte é estruturar problemas complexos com calma.' },
        { target: 'في البداية حللت العقبة وتحدثت مع الفريق.', translit: 'Fii al-bidaaya Hallaltu al-\'aqaba wa taHaddathtu ma\'a al-fariiq.', pt: 'No início analisei o gargalo e conversei com a equipe.' },
        { target: 'ثم قمنا بتبسيط سير العمل إلى النصف.', translit: 'Thumma qumnaa bi-tabsiiT sayr al-\'amal ilaa an-niSf.', pt: 'Depois simplificamos o fluxo de trabalho pela metade.' },
        { target: 'وبفضل ذلك انخفضت نسبة الأخطاء خلال شهر.', translit: 'Wa bi-faDl dhaalika inkhafaDat nisbat al-akhTaa\' khilaala shahr.', pt: 'Graças a isso a taxa de erros caiu em um mês.' },
        { target: 'تقدير ثقافة التعلم الصريح مهم جدا بالنسبة لي.', translit: 'Taqdiir thaqaafat at-ta\'allum aS-SariiH muhimm jiddan bin-nisba lii.', pt: 'Valorizar uma cultura aberta de aprendizado é muito importante para mim.' }
      ],
      exercise: 'Conte uma conquista profissional usando في البداية، ثم e بفضل ذلك.'
    },
    {
      number: 83,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Perguntas inteligentes para fazer ao recrutador',
      focus: 'Perguntar sobre critérios de sucesso e desafios mostra maturidade profissional.',
      examples: [
        { target: 'كيف يقاس النجاح في هذا الدور بعد ستة أشهر؟', translit: 'Kayfa yuqaasu an-najaaH fii haadhaa ad-dawr ba\'da sittat ashhur?', pt: 'Como o sucesso é medido nesta função após seis meses?' },
        { target: 'ما أبرز التحديات التي يواجهها الفريق حاليا؟', translit: 'Maa abraz at-taHaddiyaat allatii yuwaajihuhaa al-fariiq Haaliyyan?', pt: 'Quais são os maiores desafios enfrentados pela equipe atualmente?' },
        { target: 'كيف تسير عملية دمج الموظف الجديد في الأسابيع الأولى؟', translit: 'Kayfa tasiiru \'amaliyyat damj al-muwaZZaf al-jadiid fii al-asaabii\' al-uulaa?', pt: 'Como funciona a integração do novo colaborador nas primeiras semanas?' },
        { target: 'هل تتوفر فرص للتطوير المهني والتدريب؟', translit: 'Hal tatawaffaru furaS lit-taTwiir al-mihanii wat-tadriib?', pt: 'Existem oportunidades de desenvolvimento profissional e treinamento?' },
        { target: 'ما هي الخطوات التالية في عملية التوظيف؟', translit: 'Maa hiya al-khuTuwaat at-taaliya fii \'amaliyyat at-tawZiif?', pt: 'Quais são os próximos passos no processo seletivo?' }
      ],
      exercise: 'Adapte duas perguntas desta lição para a vaga que você almeja.'
    },
    {
      number: 84,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Salário, diária e negociação de condições',
      focus: 'Termos úteis: الراتب المتوقع (pretensão salarial), أجر يومي (diária), عمل حر (freelance).',
      examples: [
        { target: 'توقعاتي للراتب تعتمد على حجم المسؤوليات.', translit: 'Tawaqqu\'aatii lir-raatib ta\'tamidu \'alaa Hajm al-mas\'uuliyyaat.', pt: 'Minha pretensão salarial depende do escopo de responsabilidades.' },
        { target: 'للمشاريع الحرة أعتمد أجرا يوميا ثابتا.', translit: 'Lil-mashaarii\' al-Hurra a\'tamidu ajran yawmiyyan thaabitan.', pt: 'Para projetos freelancer adoto uma diária fixa.' },
        { target: 'في التعاون طويل الأمد يمكن مرونة السعر.', translit: 'Fii at-ta\'aawun Tawiil al-amad yumkinu muruunat as-si\'r.', pt: 'Em colaboração de longo prazo há flexibilidade no preço.' },
        { target: 'هل يشمل العرض ميزانية للتعلم والمعدات؟', translit: 'Hal yashmalu al-\'arD miizaaniyya lit-ta\'allum wal-mu\'iddaat?', pt: 'A oferta inclui verba para aprendizado e equipamentos?' },
        { target: 'متى يكون أقرب موعد يمكنني فيه البدء؟', translit: 'Mataa yakuunu aqrab maw\'id yumkinunii fiihi al-bad\'?', pt: 'Qual seria a data mais próxima para eu começar?' }
      ],
      exercise: 'Escreva uma resposta segura sobre sua faixa de preço ou salário.'
    },
    {
      number: 85,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Prospecção respeitosa para clientes',
      focus: 'Mencione uma observação real sobre o negócio do cliente e convide para uma conversa curta sem pressão.',
      examples: [
        { target: 'أتابع منتجكم منذ فترة وأعجبتني فكرته.', translit: 'Utaabi\'u muntajakum mundhu fatra wa a\'jabatnii fikratuhu.', pt: 'Acompanho seu produto há algum tempo e gostei da proposta.' },
        { target: 'لاحظت أن سرعة النسخة المحمولة قابلة للتحسين.', translit: 'LaaHaZtu anna sur\'at an-nuskha al-maHmuula qaabila lit-taHsiin.', pt: 'Notei que a velocidade da versão móvel pode ser melhorada.' },
        { target: 'يسعدني إرسال تقييم موجز بدون أي التزام.', translit: 'Yus\'idunii irsaal taqyiim muujaz bi-duuni ayyi iltizaam.', pt: 'Envio com prazer uma avaliação breve sem compromisso.' },
        { target: 'هل لديكم خمس عشرة دقيقة للتعارف الأسبوع القادم؟', translit: 'Hal ladaykum khams \'ashrata daqiiqa lit-ta\'aaruf al-usbuu\' al-qaadim?', pt: 'Vocês teriam quinze minutos para nos conhecermos na próxima semana?' },
        { target: 'لا بأس إطلاقا إذا لم يكن الموضوع ضمن أولوياتكم الآن.', translit: 'Laa ba\'sa iTlaaqan idhaa lam yakun al-mawDuu\' Dimna awlawiyyaatikum al-aan.', pt: 'Sem problema algum se o assunto não for prioridade agora.' }
      ],
      exercise: 'Redija uma mensagem de prospecção de três linhas oferecendo seu serviço.'
    },
    {
      number: 86,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Escopo, entregas e número de revisões',
      focus: 'Alinhe o que está incluído ("يتضمن العرض") e o que é faturado à parte ("خارج النطاق").',
      examples: [
        { target: 'يتضمن العرض المتفق عليه جولتين من التعديلات.', translit: 'YataDammanu al-\'arD al-muttafaq \'alayhi jawlatayn min at-ta\'diilaat.', pt: 'O pacote combinado inclui duas rodadas de revisão.' },
        { target: 'المزايا الإضافية يتم تسعيرها بشكل منفصل.', translit: 'Al-mazaayaa al-iDaafiyya yatimmu tas\'iiruhaa bi-shakl munfaSil.', pt: 'Recursos adicionais são orçados separadamente.' },
        { target: 'أحتاج النصوص النهائية يوم الاثنين لنبدأ.', translit: 'AHtaaju an-nuSuuS an-nihaa\'iyya yawm al-ithnayn li-nabda\'.', pt: 'Preciso dos textos finais na segunda-feira para começarmos.' },
        { target: 'أوثق تقدم العمل بوضوح على اللوحة المشتركة.', translit: 'Uwaththiqu taqaddum al-\'amal bi-wuDuuH \'alaa al-lawHa al-mushtaraka.', pt: 'Registro o avanço do trabalho claramente no quadro compartilhado.' },
        { target: 'هل يناسب هذا النطاق توقعاتكم؟', translit: 'Hal yunaasibu haadhaa an-niTaaq tawaqqu\'aatikum?', pt: 'Este escopo atende às suas expectativas?' }
      ],
      exercise: 'Defina em três linhas entregáveis, revisões e regra para extras.'
    },
    {
      number: 87,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Negociando prazos e objeções de preço',
      focus: 'Mantenha o valor do trabalho ajustando fases ou prazo quando o orçamento for apertado.',
      examples: [
        { target: 'بسبب حجم العمل لا يمكنني خفض السعر المذكور.', translit: 'Bi-sabab Hajm al-\'amal laa yumkinunii khafD as-si\'r al-madhkuur.', pt: 'Pelo tamanho do trabalho não consigo reduzir o preço citado.' },
        { target: 'إذا بدأنا بالمرحلة الأولى سنبقى ضمن الميزانية.', translit: 'Idhaa bada\'naa bil-marHala al-uulaa sanabqaa Dimna al-miizaaniyya.', pt: 'Se começarmos pela primeira fase ficaremos dentro do orçamento.' },
        { target: 'التسليم الأسرع يتطلب العمل خلال عطلة الأسبوع.', translit: 'At-tasliim al-asra\' yataTallabu al-\'amal khilaala \'uTlat al-usbuu\'.', pt: 'Uma entrega mais rápida exige trabalho no fim de semana.' },
        { target: 'يمكننا بدلا من ذلك تأجيل البداية أسبوعين.', translit: 'Yumkinunaa badalan min dhaalika ta\'jiil al-bidaaya usbuu\'ayn.', pt: 'Podemos alternativamente adiar o início em duas semanas.' },
        { target: 'أحرص على أن تبقى الجودة النهائية ممتازة.', translit: 'AHriSu \'alaa an tabqaa al-jawda an-nihaa\'iyya mumtaaza.', pt: 'Faço questão de que a qualidade final permaneça excelente.' }
      ],
      exercise: 'Responda com calma a uma objeção de preço sugerindo começar por uma fase menor.'
    },
    {
      number: 88,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Contratos, sigilo e faturamento',
      focus: 'Termos formais de prestação internacional: فاتورة (fatura), اتفاقية عدم إفشاء (NDA), دفعة مقدمة (adiantamento).',
      examples: [
        { target: 'أرسل إليكم الفاتورة بمهلة سداد أربعة عشر يوما.', translit: 'Ursilu ilaykum al-faatuura bi-muhlat sadaad arba\'ata \'ashara yawman.', pt: 'Envio a fatura com prazo de pagamento de catorze dias.' },
        { target: 'راجعت ووقعت اتفاقية السرية.', translit: 'Raaja\'tu wa waqqa\'tu ittifaaqiyyat as-sirriyya.', pt: 'Revisei e assinei o acordo de confidencialidade.' },
        { target: 'يرجى تحويل المبلغ إلى الحساب المذكور.', translit: 'Yurjaa taHwiil al-mablagh ilaa al-Hisaab al-madhkuur.', pt: 'Por favor, transfira o valor para a conta indicada.' },
        { target: 'عند وصول الدفعة سأرسل تأكيدا فوريا.', translit: '\'Inda wuSuul ad-duf\'a sa-ursilu ta\'kiidan fawriyyan.', pt: 'Ao receber o pagamento enviarei confirmação imediata.' },
        { target: 'نتفق على دفعة مقدمة بنسبة خمسين بالمئة عند البدء.', translit: 'Nattafiqu \'alaa duf\'a muqaddama bi-nisbat khamsiina bil-mi\'a \'inda al-bad\'.', pt: 'Combinamos um sinal de cinquenta por cento no início.' }
      ],
      exercise: 'Escreva duas frases enviando uma fatura com vencimento em 14 dias.'
    },
    {
      number: 89,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Tratando reclamações com profissionalismo',
      focus: 'Reconheça o transtorno, dê prazo exato de solução e explique a prevenção adotada.',
      examples: [
        { target: 'أعتذر بشدة عن هذا التأخير غير المتوقع.', translit: 'A\'tadhiru bi-shidda \'an haadhaa at-ta\'khiir ghayr al-mutawaqqa\'.', pt: 'Peço sinceras desculpas por este atraso inesperado.' },
        { target: 'أتفهم انزعاجكم وأعالج الأمر حالا.', translit: 'Atafahhamu inzi\'aajakum wa u\'aaliju al-amr Haalan.', pt: 'Entendo sua insatisfação e estou resolvendo agora mesmo.' },
        { target: 'ستصلكم النسخة المصححة قبل الساعة الخامسة.', translit: 'SataSilukum an-nuskha al-muSaHHaHa qabla as-saa\'a al-khaamisa.', pt: 'Vocês receberão a versão corrigida antes das cinco horas.' },
        { target: 'أضفت خطوة مراجعة إضافية لتجنب تكرار ذلك.', translit: 'ADaftu khuTwat muraaja\'a iDaafiyya li-tajannub tikraar dhaalika.', pt: 'Adicionei uma etapa extra de revisão para evitar que isso se repita.' },
        { target: 'أشكركم على ملاحظتكم الصريحة وصبركم.', translit: 'Ashkurukum \'alaa mulaaHaZatikum aS-SariiHa wa Sabrikum.', pt: 'Agradeço pela observação franca e pela paciência.' }
      ],
      exercise: 'Redija uma resposta curta assumindo um erro e informando horário da correção.'
    },
    {
      number: 90,
      module: 9,
      moduleTitle: 'Entrevistas, Clientes e Renda Remota',
      title: 'Networking, indicações e parcerias recorrentes',
      focus: 'Mantenha portas abertas com "البقاء على تواصل" (manter contato) e "توصية" (indicação).',
      examples: [
        { target: 'لنبق على تواصل عبر الشبكة المهنية.', translit: 'Li-nabqa \'alaa tawaaSul \'abra ash-shabaka al-mihaniyya.', pt: 'Vamos manter contato pela rede profissional.' },
        { target: 'سأوصي بخدماتكم بكل سرور لأصدقائي.', translit: 'Sa-uuSii bi-khidmaatikum bi-kull suruur li-aSdiqaa\'ii.', pt: 'Vou recomendar seus serviços com prazer aos meus amigos.' },
        { target: 'لقد كان العمل معكم ممتعا ومريحا.', translit: 'Laqad kaana al-\'amal ma\'akum mumti\'an wa muriiHan.', pt: 'Foi agradável e tranquilo trabalhar com vocês.' },
        { target: 'هل أستطيع إدراج هذا المشروع في ملف أعمالي؟', translit: 'Hal astaTii\'u idraaj haadhaa al-mashruu\' fii malaff a\'maalii?', pt: 'Posso incluir este projeto no meu portfólio?' },
        { target: 'سأتواصل الشهر القادم مع تحديث مختصر.', translit: 'Sa-atawaaSal ash-shahr al-qaadim ma\'a taHdiith mukhtaSar.', pt: 'Entrarei em contato no próximo mês com uma atualização breve.' }
      ],
      exercise: 'Peça autorização para citar um projeto no seu portfólio.'
    },
    {
      number: 91,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Opiniões com nuances e equilíbrio',
      focus: 'Vá além de "أعتقد" usando "في رأيي" (na minha opinião) e "من جهة ... ومن جهة أخرى" (por um lado ... por outro).',
      examples: [
        { target: 'في رأيي يجب تقديم الجودة على السرعة.', translit: 'Fii ra\'yii yajibu taqdiim al-jawda \'alaa as-sur\'a.', pt: 'Na minha opinião deve-se priorizar qualidade sobre velocidade.' },
        { target: 'من جهة يوفر هذا المال، ومن جهة أخرى يأخذ وقتا.', translit: 'Min jiha yuwaffiru haadhaa al-maal, wa min jiha ukhraa ya\'khudhu waqtan.', pt: 'Por um lado economiza dinheiro, por outro toma tempo.' },
        { target: 'أشعر بأن الطرفين مستعدان للتوصل إلى حل.', translit: 'Ash\'uru bi-anna aT-Tarafayn musta\'iddaan lit-tawaSSul ilaa Hall.', pt: 'Sinto que os dois lados estão dispostos a chegar a uma solução.' },
        { target: 'بشكل عام أنا راض تماما عن النتيجة.', translit: 'Bi-shakl \'aamm ana raaDin tamaaman \'an an-natiija.', pt: 'No geral estou muito satisfeito com o resultado.' },
        { target: 'لا يوجد هنا حل واحد بسيط للجميع.', translit: 'Laa yuujadu hunaa Hall waaHid basiiT lil-jamii\'.', pt: 'Não existe aqui uma solução única e simples para todos.' }
      ],
      exercise: 'Dê sua opinião sobre estudo remoto usando "من جهة ... ومن جهة أخرى".'
    },
    {
      number: 92,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contrastando ideias com رغم أن e مع ذلك',
      focus: 'Use "رغم أن" (embora) e "مع ذلك" (mesmo assim) para construir raciocínio mais maduro.',
      examples: [
        { target: 'رغم أن المطر كان غزيرا وصل الجميع في الموعد.', translit: 'Raghma anna al-maTar kaana ghaziiran waSala al-jamii\' fii al-maw\'id.', pt: 'Embora a chuva estivesse forte, todos chegaram no horário.' },
        { target: 'كنت متعبا، ومع ذلك أنهيت الدرس.', translit: 'Kuntu mut\'aban, wa ma\'a dhaalika anhaytu ad-dars.', pt: 'Eu estava cansado, mas mesmo assim terminei a lição.' },
        { target: 'الموضوع معقد لكنه أصبح الآن أوضح بكثير.', translit: 'Al-mawDuu\' mu\'aqqad laakinnahu aSbaHa al-aan awDaH bi-kathiir.', pt: 'O tema é complexo, mas agora ficou bem mais claro.' },
        { target: 'الطريق كان طويلا، إلا أن الرحلة استحقت العناء.', translit: 'AT-Tariiq kaana Tawiilan, illaa anna ar-riHla istaHaqqat al-\'anaa\'.', pt: 'O caminho era longo, mas a viagem valeu o esforço.' },
        { target: 'قبلت المشروع رغم ضيق المهلة.', translit: 'Qabilat al-mashruu\' raghma Diiq al-muhla.', pt: 'Ela aceitou o projeto apesar do prazo apertado.' }
      ],
      exercise: 'Escreva uma frase com "رغم أن" e outra com "مع ذلك".'
    },
    {
      number: 93,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Hipóteses com لو (se irreal)',
      focus: 'Para situações imaginárias use "لو" seguido do verbo no passado e resposta iniciada por "لـ".',
      examples: [
        { target: 'لو كان لدي وقت أطول لتعلمت آلة موسيقية.', translit: 'Law kaana ladayya waqt aTwal la-ta\'allamtu aala muusiiqiyya.', pt: 'Se eu tivesse mais tempo, aprenderia um instrumento musical.' },
        { target: 'لولا مساعدتك لما انتهينا اليوم.', translit: 'Lawlaa musaa\'adatuka lamaa intahaynaa al-yawm.', pt: 'Sem a sua ajuda não teríamos terminado hoje.' },
        { target: 'قد تكون هذه فرصة مشوقة لنا جميعا.', translit: 'Qad takuunu haadhihi furSa mushawwiqa lanaa jamii\'an.', pt: 'Esta pode ser uma oportunidade empolgante para todos nós.' },
        { target: 'سيكون من الحكمة تجربة نموذج أولي أولا.', translit: 'Sayakuunu min al-Hikma tajribat namuudhaj awwalii awwalan.', pt: 'Seria sensato testar um protótipo primeiro.' },
        { target: 'لو نظرت إلى الأمر بهدوء لوجدت خيارات أفضل.', translit: 'Law naZarta ilaa al-amr bi-huduu\' la-wajadta khiyaaraat afDal.', pt: 'Se olhasse o assunto com calma encontraria opções melhores.' }
      ],
      exercise: 'Complete a frase "لو كان لدي عام كامل حر..." com uma ideia pessoal.'
    },
    {
      number: 94,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Contando histórias e episódios do passado',
      focus: 'Conecte o relato com حينها (na época), فجأة (de repente), لحسن الحظ (por sorte) e في النهاية (no final).',
      examples: [
        { target: 'حينها كنت ما أزال أسكن في شقة صغيرة.', translit: 'Hiinahaa kuntu maa azaalu askunu fii shaqqa Saghiira.', pt: 'Naquela época eu ainda morava em um apartamento pequeno.' },
        { target: 'فجأة انقطعت الكهرباء عن الحي بأكمله.', translit: 'Faj\'atan inqaTa\'at al-kahrabaa\' \'an al-Hayy bi-akmalihi.', pt: 'De repente acabou a luz no bairro inteiro.' },
        { target: 'في البداية لم نعرف ماذا نفعل.', translit: 'Fii al-bidaaya lam na\'rif maadhaa naf\'alu.', pt: 'A princípio não sabíamos o que fazer.' },
        { target: 'لحسن الحظ كانت هناك شموع في الخزانة.', translit: 'Li-Husn al-HaZZ kaanat hunaaka shumuu\' fii al-khizaana.', pt: 'Por sorte havia velas no armário.' },
        { target: 'في النهاية ضحكنا طوال المساء من الموقف.', translit: 'Fii an-nihaaya DaHiknaa Tiwaal al-masaa\' min al-mawqif.', pt: 'No final rimos a noite inteira da situação.' }
      ],
      exercise: 'Conte uma situação inesperada usando فجأة e في النهاية.'
    },
    {
      number: 95,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Expressões culturais e provérbios úteis',
      focus: 'Provérbios e expressões criam ponte cultural imediata: "الصبر مفتاح الفرج" (a paciência é a chave da solução), "خطوة بخطوة" (passo a passo).',
      examples: [
        { target: 'خطوة بخطوة ستصل إلى هدفك بإذن الله.', translit: 'KhuTwa bi-khuTwa sataSilu ilaa hadafika bi-idhn Allaah.', pt: 'Passo a passo você chegará ao seu objetivo.' },
        { target: 'الصبر مفتاح الفرج في الأمور الصعبة.', translit: 'AS-Sabr miftaaH al-faraj fii al-umuur aS-Sa\'ba.', pt: 'A paciência é a chave da solução nos momentos difíceis.' },
        { target: 'الأمر بسيط جدا، سنحله بسرعة.', translit: 'Al-amr basiiT jiddan, sanaHulluhu bi-sur\'a.', pt: 'Não é nada complicado, resolveremos rapidinho.' },
        { target: 'أصبت كبد الحقيقة بهذا التعليق.', translit: 'ASabta kabid al-Haqiiqa bi-haadhaa at-ta\'liiq.', pt: 'Você acertou em cheio com esse comentário.' },
        { target: 'الإتقان يأتي مع التكرار اليومي الهادئ.', translit: 'Al-itqaan ya\'tii ma\'a at-tikraar al-yawmii al-haadi\'.', pt: 'A maestria vem com a repetição diária tranquila.' }
      ],
      exercise: 'Use "خطوة بخطوة" em uma frase sobre aprendizado de idiomas.'
    },
    {
      number: 96,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Ganhando tempo para pensar ao falar',
      focus: 'Em vez de silêncio travado, use "دعني أفكر لحظة" (deixe-me pensar um instante) ou "سؤال جيد" (boa pergunta).',
      examples: [
        { target: 'هذا سؤال جيد، دعني أفكر لحظة.', translit: 'Haadhaa su\'aal jayyid, da\'nii ufakkiru laHZa.', pt: 'Essa é uma boa pergunta, deixe-me pensar um instante.' },
        { target: 'بصراحة لم أنظر إلى الأمر من هذه الزاوية سابقا.', translit: 'Bi-SaraaHa lam anZur ilaa al-amr min haadhihi az-zaawiya saabiqan.', pt: 'Sinceramente não tinha olhado por esse ângulo antes.' },
        { target: 'كيف أعبر عن ذلك بدقة أكبر؟', translit: 'Kayfa u\'abbiru \'an dhaalika bi-diqqa akbar?', pt: 'Como expressar isso com mais precisão?' },
        { target: 'غابت عني الكلمة الدقيقة، أقصد الثقة.', translit: 'Ghaabat \'annii al-kalima ad-daqiiqa, aqSidu ath-thiqa.', pt: 'Fugiu-me a palavra exata, quero dizer confiança.' },
        { target: 'باختصار أرى هنا جانبين أساسيين.', translit: 'Bi-khtiSaar araa hunaa jaanibayn asaasiyyayn.', pt: 'Em resumo vejo aqui dois aspectos essenciais.' }
      ],
      exercise: 'Grave uma resposta espontânea começando com "هذا سؤال جيد، دعني أفكر...".'
    },
    {
      number: 97,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Argumentação, evidências e concessões',
      focus: 'Conecte ideias fortes com "علاوة على ذلك" (além disso) e "ومع هذا" (mesmo assim).',
      examples: [
        { target: 'أفهم حجتكم لكنني أرى خطرا واضحا هنا.', translit: 'Afhamu Hujjatakum laakinnanii araa khaTaran waaDiHan hunaa.', pt: 'Entendo seu argumento, mas vejo um risco claro aqui.' },
        { target: 'علاوة على ذلك يجب حساب التكاليف الطويلة الأمد.', translit: '\'Alaawatan \'alaa dhaalika yajibu Hisaab at-takaaliif aT-Tawiilat al-amad.', pt: 'Além disso é preciso calcular os custos de longo prazo.' },
        { target: 'الأدلة في هذه الحالة تدعم الرأي الآخر.', translit: 'Al-adilla fii haadhihi al-Haala tad\'amu ar-ra\'y al-aakhar.', pt: 'As evidências neste caso apoiam a outra opinião.' },
        { target: 'تبقى هذه الطريقة فعالة وموثوقة.', translit: 'Tabqaa haadhihi aT-Tariiqa fa\'\'aala wa mawthuuqa.', pt: 'Este método continua eficaz e confiável.' },
        { target: 'هل يمكننا الاتفاق على حل وسط واقعي؟', translit: 'Hal yumkinunaa al-ittifaaq \'alaa Hall wasaT waaqi\'ii?', pt: 'Podemos chegar a um meio-termo realista?' }
      ],
      exercise: 'Escreva um argumento curto usando "علاوة على ذلك".'
    },
    {
      number: 98,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Árabe padrão (Fusha) e dialetos regionais',
      focus: 'O Fusha é a língua comum de jornais, reuniões e educação; os dialetos (egípcio, levantino, golfo) variam na fala informal do dia a dia.',
      examples: [
        { target: 'العربية الفصحى مفهومة في جميع الدول العربية.', translit: 'Al-\'arabiyya al-fuSHaa mafhuuma fii jamii\' ad-duwal al-\'arabiyya.', pt: 'O árabe padrão é compreendido em todos os países árabes.' },
        { target: 'في المحادثة اليومية تختلف اللهجات من بلد لآخر.', translit: 'Fii al-muHaadatha al-yawmiyya takhtalifu al-lahajaat min balad li-aakhar.', pt: 'Na conversa cotidiana os dialetos variam de um país para outro.' },
        { target: 'اللهجة المصرية منتشرة بفضل السينما والأغاني.', translit: 'Al-lahja al-miSriyya muntashira bi-faDl as-siinimaa wal-aghaanii.', pt: 'O dialeto egípcio é amplamente conhecido graças ao cinema e às músicas.' },
        { target: 'إتقان الفصحى يسهل تعلم أي لهجة لاحقا.', translit: 'Itqaan al-fuSHaa yusahhilu ta\'allum ayyi lahja laaHiqan.', pt: 'Dominar o padrão facilita aprender qualquer dialeto depois.' },
        { target: 'لكل منطقة إيقاعها الخاص ومفرداتها المميزة.', translit: 'Li-kull minTaqa iiqaa\'uhaa al-khaaSS wa mufradaatuhaa al-mumayyaza.', pt: 'Cada região tem seu próprio ritmo e vocabulário marcante.' }
      ],
      exercise: 'Anote a diferença prática entre usar Fusha em reuniões e dialetos na rua.'
    },
    {
      number: 99,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Discurso indireto: relatando o que foi dito',
      focus: 'Lembre-se do detalhe clássico: após "قال" (disse) usa-se "إن" (inna), e após outros verbos usa-se "أن" (anna).',
      examples: [
        { target: 'قالت زميلتي إن الميزانية تمت الموافقة عليها.', translit: 'Qaalat zamiilatii inna al-miizaaniyya tammat al-muwaafaqa \'alayhaa.', pt: 'Minha colega disse que o orçamento foi aprovado.' },
        { target: 'أكد العميل أنه لا يحتاج إلى تعديلات إضافية.', translit: 'Akkada al-\'amiil annahu laa yaHtaaju ilaa ta\'diilaat iDaafiyya.', pt: 'O cliente confirmou que não precisa de ajustes extras.' },
        { target: 'سألني إن كنت سأشارك في المؤتمر القادم.', translit: 'Sa\'alanii in kuntu sa-ushaariku fii al-mu\'tamar al-qaadim.', pt: 'Ele me perguntou se eu vou participar da próxima conferência.' },
        { target: 'أخبرتني الجارة أن الشارع سيعاد تعبيده.', translit: 'Akhbaratnii al-jaara anna ash-shaari\' sayu\'aadu ta\'biiduhu.', pt: 'A vizinha me contou que a rua será recapeada.' },
        { target: 'فهمت أننا سنبدأ غدا أبكر بساعة.', translit: 'Fahimtu annanaa sanabda\' ghadan abkar bi-saa\'a.', pt: 'Entendi que vamos começar amanhã uma hora mais cedo.' }
      ],
      exercise: 'Relate duas mensagens recebidas hoje usando "قال إن..." e "أكد أن...".'
    },
    {
      number: 100,
      module: 10,
      moduleTitle: 'Fluência Prática, Opiniões e Histórias',
      title: 'Plano contínuo de fluência em árabe',
      focus: 'Consolide leitura, escuta e fala toda semana usando temas reais do seu interesse e contatos com falantes nativos.',
      examples: [
        { target: 'اليوم أستطيع التعبير عن أفكاري بالعربية بوضوح.', translit: 'Al-yawm astaTii\'u at-ta\'biir \'an afkaarii bil-\'arabiyya bi-wuDuuH.', pt: 'Hoje consigo expressar minhas ideias em árabe com clareza.' },
        { target: 'سأشاهد كل أسبوع تقريرا قصيرا باللغة العربية.', translit: 'Sa-ushaahidu kull usbuu\' taqriiran qaSiiran bil-lugha al-\'arabiyya.', pt: 'Vou assistir toda semana a uma reportagem curta em árabe.' },
        { target: 'أبحث عن شريك لغوي لمحادثة أسبوعية هادئة.', translit: 'AbHathu \'an shariik lughawii li-muHaadatha usbuu\'iyya haadi\'a.', pt: 'Vou buscar um parceiro linguístico para conversa semanal tranquila.' },
        { target: 'أحفظ المفردات الجديدة داخل سياقها الحقيقي فقط.', translit: 'AHfaZu al-mufradaat al-jadiida daakhil siyaaqihaa al-Haqiiqii faqaT.', pt: 'Memorizo vocabulário novo apenas dentro do seu contexto real.' },
        { target: 'هدفي القادم هو تقديم عرض قصير بدون ملاحظات.', translit: 'Hadafii al-qaadim huwa taqdiim \'arD qaSiir bi-duuni mulaaHaZaat.', pt: 'Minha próxima meta é fazer uma apresentação curta sem anotações.' }
      ],
      exercise: 'Escreva um plano de manutenção de árabe em quatro linhas para os próximos 30 dias.'
    }
  ]
};
