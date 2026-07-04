// ==========================================================================
// QUIZ QUESTIONS DATA
// ==========================================================================
const QUESTIONS = [
  {
    question: "Quando você envia uma mensagem para uma mulher que te interessa, qual é a resposta mais comum que você recebe?",
    options: [
      { text: '"Ok", "blz", "uhum" ou respostas curtas que matam o assunto rapidamente.', category: 'C' },
      { text: 'Um vácuo completo por horas (ou dias) que te faz se sentir invisível.', category: 'B' },
      { text: 'Ela responde de forma amigável, mas só você se esforça para a conversa não morrer.', category: 'A' },
      { text: 'Ela inicia novos assuntos e faz perguntas para te conhecer melhor.', category: 'D' }
    ]
  },
  {
    question: "Você já percebeu como alguns caras parecem prender a atenção de qualquer mulher sem esforço? O que você acha que eles têm de diferente?",
    options: [
      { text: 'Uma autoconfiança inabalável que eu simplesmente sinto que não possuo.', category: 'B' },
      { text: 'Eles sabem exatamente o que falar para deixar a conversa instigante e divertida.', category: 'A' },
      { text: 'Apenas sorte, dinheiro ou beleza física diferenciada.', category: 'C' },
      { text: 'Eles usam uma estrutura lógica de comunicação que eu ainda não aprendi.', category: 'D' }
    ]
  },
  {
    question: "Na tentativa de não deixar o assunto morrer no meio do papo, qual costuma ser a sua postura padrão?",
    options: [
      { text: 'Faço várias perguntas seguidas sobre a rotina dela ("como foi seu dia?", "o que está fazendo?").', category: 'A' },
      { text: 'Mando textões explicativos ou elogios longos para tentar demonstrar interesse real.', category: 'C' },
      { text: 'Penso por minutos antes de responder para não falar nada de errado, o que gera conversas lentas.', category: 'B' },
      { text: 'Fico esperando ela mandar mensagem primeiro para não parecer desesperado.', category: 'D' }
    ]
  },
  {
    question: "Qual é o seu maior medo ou receio interno quando decide iniciar uma conversa com ela?",
    options: [
      { text: 'Sentir que estou sendo inconveniente, chato ou incomodando o dia dela.', category: 'B' },
      { text: 'O assunto sumir de repente e ficar aquele silêncio constrangedor.', category: 'A' },
      { text: 'Ser ignorado por completo e ver que ela visualizou, mas não respondeu.', category: 'C' },
      { text: 'Parecer bobo, bobinho ou amigável demais (cair na friendzone).', category: 'D' }
    ]
  },
  {
    question: "Como você se sente após passar dias tentando conversar com alguém, apenas para ver a interação esfriar sem qualquer motivo aparente?",
    options: [
      { text: 'Frustrado, sentindo que há algo de errado comigo ou com a minha personalidade.', category: 'A' },
      { text: 'Esgotado mentalmente de tentar dar meu melhor e nunca ter reciprocidade.', category: 'C' },
      { text: 'Conformado, achando que conquistar alguém por mensagem simplesmente não é para mim.', category: 'B' },
      { text: 'Ansioso, checando as redes sociais dela a cada instante para ver se ela está online.', category: 'D' }
    ]
  },
  {
    question: "Qual destas frases você mais costuma usar para iniciar uma conversa no WhatsApp ou no Instagram?",
    options: [
      { text: '"Oi, tudo bem?" ou "Oi, boa noite!" (O clássico padrão).', category: 'B' },
      { text: 'Comento algo muito específico sobre um Story que ela postou.', category: 'A' },
      { text: 'Elogio a aparência dela ou alguma foto recente de forma marcante.', category: 'C' },
      { text: 'Mando memes, figurinhas ou piadas para tentar quebrar o gelo.', category: 'D' }
    ]
  },
  {
    question: "Se você descobrisse que ter uma conversa envolvente não depende de beleza ou dinheiro, mas sim de uma estrutura de comunicação... Como reagiria?",
    options: [
      { text: 'Ficaria aliviado em saber que posso treinar isso como qualquer outra habilidade prática.', category: 'A' },
      { text: 'Gostaria de entender essa estrutura agora para parar de cometer os mesmos erros.', category: 'C' },
      { text: 'Ficaria um pouco desconfiado no começo, mas testaria com certeza.', category: 'B' },
      { text: 'Perceberia que perdi meses sofrendo por algo que era apenas falta de método.', category: 'D' }
    ]
  },
  {
    question: "Imagine seu celular vibrando agora e, ao abrir, você vê uma mensagem dela interessada, querendo puxar assunto. Como seria sua rotina se isso acontecesse sempre?",
    options: [
      { text: 'Minha confiança subiria absurdamente; eu me sentiria muito mais seguro.', category: 'A' },
      { text: 'Pararia de sofrer por ansiedade e não perderia mais tempo decifrando respostas frias.', category: 'B' },
      { text: 'Teria facilidade para marcar encontros reais sem precisar insistir ou implorar.', category: 'C' },
      { text: 'Sentiria que finalmente domino a dinâmica dos relacionamentos modernos.', category: 'D' }
    ]
  },
  {
    question: "Para gerarmos o seu diagnóstico exato sobre comunicação, você está disposto a encarar a verdade sobre os seus erros invisíveis no chat?",
    options: [
      { text: 'Sim, quero saber exatamente onde erro para mudar isso a partir de hoje.', category: 'A' },
      { text: 'Sim, mesmo que doa, preciso entender por que minhas conversas dão errado.', category: 'B' },
      { text: 'Prefiro apenas um caminho prático do que devo fazer a partir de agora.', category: 'C' },
      { text: 'Estou pronto para mudar de postura e destravar minha conversa de vez.', category: 'D' }
    ]
  },
  {
    question: "Melhorar a conversa exige atitude. Se você receber as chaves para destravar suas mensagens hoje, você assume o compromisso de aplicar o que aprender?",
    options: [
      { text: 'Sim, assumo o compromisso total de testar novas formas de falar e agir.', category: 'A' },
      { text: 'Sim, estou cansado dos mesmos resultados e farei o necessário para evoluir.', category: 'B' },
      { text: 'Vou começar aplicando devagar, mas com certeza quero ver mudanças reais.', category: 'C' },
      { text: 'Com certeza, estou extremamente motivado para transformar minha comunicação.', category: 'D' }
    ]
  }
];

// ==========================================================================
// PROFILE RESULT DATA
// ==========================================================================
const PROFILES = {
  A: {
    title: "O Interrogador Ansioso",
    desc: "Você conduz as conversas como se fossem um questionário de entrevista de emprego. Por medo de receber silêncio ou vácuo, você emenda perguntas genéricas atrás de perguntas sem deixar espaço para a naturalidade.",
    error: "O excesso de perguntas básicas ('o que faz?', 'tudo bem?', 'como foi seu dia?') cria um clima burocrático e cansativo. A conversa perde todo o mistério e a diversão rapidamente.",
    reason: "A ansiedade pelo controle da conversa e o medo inconsciente de que o assunto acabe fazem você forçar o diálogo. Isso sobrecarrega a pessoa e faz com que ela responda de forma fria ou simplesmente suma."
  },
  B: {
    title: "O Espectador Invisível",
    desc: "Você joga excessivamente na defensiva. Para evitar parecer chato, inconveniente ou cometer deslizes, você prefere concordar com tudo ou enviar mensagens extremamente seguras e padronizadas.",
    error: "Falta de atitude, personalidade e humor. Sua conversa não gera oscilações emocionais, o que faz você cair na lista de homens comuns do WhatsApp dela, recebendo apenas 'ok', 'blz' ou respostas monossilábicas.",
    reason: "A timidez e o medo paralisante da rejeição fazem você se esconder atrás de uma postura neutra. No entanto, mulheres se conectam através de emoções e tensão sutil, coisas que a neutralidade mata por completo."
  },
  C: {
    title: "O Emissor de Monólogos",
    desc: "Você investe energia de forma desproporcional. Costuma enviar blocos longos de texto, fazer grandes elogios muito cedo e tentar provar o seu valor a cada linha, enquanto recebe pouquíssimo em troca.",
    error: "Demonstrar disponibilidade extrema e validação gratuita. Quando você se esforça dez vezes mais do que ela para manter o papo ativo, você involuntariamente sinaliza alto desespero e baixa opção social.",
    reason: "Você sente uma necessidade inconsciente de aprovação rápida. Ao se vender demais, você elimina a curiosidade dela, pois não há mistério a ser desvendado ou esforço a ser feito do lado dela."
  }
};

// Fallback profile if something fails or is perfectly tied
const DEFAULT_PROFILE = PROFILES.A;

// ==========================================================================
// STATE MANAGEMENT & VARIABLES
// ==========================================================================
let currentQuestionIndex = 0;
const userAnswers = [];

// DOM Elements
const screenIntro = document.getElementById('screen-intro');
const screenQuiz = document.getElementById('screen-quiz');
const screenProcessing = document.getElementById('screen-processing');
const screenResult = document.getElementById('screen-result');

const btnStart = document.getElementById('btn-start');
const btnRedirect = document.getElementById('btn-redirect');

const currentQuestionNum = document.getElementById('current-question-num');
const totalQuestionsNum = document.getElementById('total-questions-num');
const progressBarFill = document.getElementById('progress-bar-fill');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const profileTitle = document.getElementById('profile-title');
const profileDesc = document.getElementById('profile-desc');
const profileError = document.getElementById('profile-error');
const profileReason = document.getElementById('profile-reason');

// SVG Icon Constants for Checkmarks
const CHECK_SVG = `
  <svg viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
`;

// ==========================================================================
// RIPPLE EFFECT & CLICK DECORATORS
// ==========================================================================
function createRipple(event, element) {
  const rect = element.getBoundingClientRect();
  const circle = document.createElement('span');
  const diameter = Math.max(rect.width, rect.height);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');

  // Remove existing ripples if clicked fast
  const existingRipple = element.querySelector('.ripple');
  if (existingRipple) {
    existingRipple.remove();
  }

  element.appendChild(circle);
}

// ==========================================================================
// NAVIGATION FUNCTIONS
// ==========================================================================
function transitionScreen(fromScreen, toScreen) {
  fromScreen.classList.remove('active');
  
  setTimeout(() => {
    toScreen.classList.add('active');
  }, 400); // Wait for fade-out transition to complete
}

// ==========================================================================
// QUIZ CORE LOGIC
// ==========================================================================
function initQuiz() {
  currentQuestionIndex = 0;
  userAnswers.length = 0;
  totalQuestionsNum.textContent = QUESTIONS.length;
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = QUESTIONS[currentQuestionIndex];
  
  // Set question text & index
  currentQuestionNum.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;
  
  // Update progress bar
  const progressPercent = ((currentQuestionIndex) / QUESTIONS.length) * 100;
  progressBarFill.style.width = `${progressPercent}%`;

  // Render options
  optionsContainer.innerHTML = '';
  currentQuestion.options.forEach((opt, idx) => {
    const letter = String.fromCharCode(65 + idx); // A, B, C, D
    
    const card = document.createElement('button');
    card.className = 'option-card';
    card.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-text">${escapeHtml(opt.text)}</span>
    `;

    // Handle Option Selection
    card.addEventListener('click', (e) => {
      createRipple(e, card);
      selectOption(card, opt.category);
    });

    optionsContainer.appendChild(card);
  });
}

function selectOption(selectedCard, category) {
  // Highlight selected card
  const cards = optionsContainer.querySelectorAll('.option-card');
  cards.forEach(c => c.classList.remove('selected'));
  selectedCard.classList.add('selected');

  // Save answer
  userAnswers.push(category);

  // Disable pointer events on options to prevent double clicks during transition
  optionsContainer.style.pointerEvents = 'none';

  // Advance to next question or end quiz after selection delay
  setTimeout(() => {
    currentQuestionIndex++;
    optionsContainer.style.pointerEvents = 'all';

    if (currentQuestionIndex < QUESTIONS.length) {
      loadQuestion();
    } else {
      // Final progress bar fill
      progressBarFill.style.width = '100%';
      setTimeout(() => {
        transitionScreen(screenQuiz, screenProcessing);
        runProcessingScreen();
      }, 300);
    }
  }, 550); // Generous delay to see selection state and ripple animation
}

// ==========================================================================
// PROCESSING SCREEN SIMULATION
// ==========================================================================
function runProcessingScreen() {
  const steps = [
    { id: 'step-0', duration: 1000 },
    { id: 'step-1', duration: 1200 },
    { id: 'step-2', duration: 1000 },
    { id: 'step-3', duration: 1200 },
    { id: 'step-4', duration: 800 }
  ];

  let currentStep = 0;

  function runNextStep() {
    if (currentStep >= steps.length) {
      // Transition to Result Screen
      setTimeout(() => {
        calculateAndShowResult();
      }, 400);
      return;
    }

    const stepData = steps[currentStep];
    const stepEl = document.getElementById(stepData.id);
    
    // Set active state
    stepEl.classList.add('active');
    
    // Replace spinner icon with dynamic dot
    const iconEl = stepEl.querySelector('.step-icon');
    iconEl.innerHTML = '<div class="spinner-dot"></div>';

    // Simulate work completion
    setTimeout(() => {
      // Mark as completed
      stepEl.classList.remove('active');
      stepEl.classList.add('completed');
      iconEl.innerHTML = CHECK_SVG;
      
      currentStep++;
      runNextStep();
    }, stepData.duration);
  }

  // Initialize processing elements
  steps.forEach(step => {
    const el = document.getElementById(step.id);
    el.classList.remove('active', 'completed');
    el.querySelector('.step-icon').innerHTML = '';
  });

  // Start sequential processing steps
  setTimeout(runNextStep, 500);
}

// ==========================================================================
// RESULT PROCESSING & ASSIGNMENT
// ==========================================================================
function calculateAndShowResult() {
  // Count frequency of answers
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  userAnswers.forEach(cat => {
    counts[cat] = (counts[cat] || 0) + 1;
  });

  // Determine primary category
  // Let's exclude D from primary diagnostic profiles since D represents ideal/solution responses.
  // We rank A, B, and C to find their primary communication flaw.
  let selectedCategory = 'A';
  let maxCount = -1;

  ['A', 'B', 'C'].forEach(cat => {
    if (counts[cat] > maxCount) {
      maxCount = counts[cat];
      selectedCategory = cat;
    }
  });

  // Tie-breaker: If D is somehow high or in case of equal weight, default to A or B based on specific weights
  if (maxCount === 0 || !PROFILES[selectedCategory]) {
    selectedCategory = 'A';
  }

  const profile = PROFILES[selectedCategory] || DEFAULT_PROFILE;

  // Inject content to UI
  profileTitle.textContent = profile.title;
  profileDesc.textContent = profile.desc;
  profileError.textContent = profile.error;
  profileReason.textContent = profile.reason;

  // Transition to Result Screen
  transitionScreen(screenProcessing, screenResult);
}

// ==========================================================================
// UTILITY FUNCTIONS & EVENT LISTENERS
// ==========================================================================
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Start button click
btnStart.addEventListener('click', (e) => {
  createRipple(e, btnStart);
  setTimeout(() => {
    transitionScreen(screenIntro, screenQuiz);
    initQuiz();
  }, 400);
});

// Redirect button click
btnRedirect.addEventListener('click', (e) => {
  createRipple(e, btnRedirect);
  setTimeout(() => {
    window.location.href = 'https://euwilliamsantos.github.io/manualdesalomao.com/';
  }, 400);
});
