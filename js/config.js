// Configurações do Jogo - Escadaria para os Céus
const GameConfig = {
    // Textos dos Modais (personalize aqui!)
    modalTexts: {
        1: `Bem vinda

Entre os sofrimentos em terra, as lágrimas e os caminhos que você enfrentou enquanto ainda caminhava em terra viva entre os comuns, você finalmente está aonde lhe pertence: os confins dos céus. Você que de beleza divina que antes habitava entre os mortais, que poderia ser eternizada em quadros, livros ou vitrais. Logo você que congrega olhares, desenhos e desperta tais curiosidades. Você que assentas em colinas, altares ou pedestais como alguém de uma raridade tão distinta e de natureza indizível e inominável. Você é mais do que bem vinda nessa escada que estrela o mais surreal que há em você. ✨`,

        2: `E se em meio a esse campo de rosas, onde cada pétala repousa como fragmento de eternidade, ainda houvesse algo capaz de sobressair, seria você e exatamente você, em todas as ocasiões. Pois, ainda que a terra inteira florescesse em cor e fragrância, nenhuma outra rosa teria o mesmo esplendor da tua existência e nem mesmo todas essas juntas das quais você está vendo. E no simples barulho do locomover de suas pétalas tocadas pelo vento, digo que até isso é importante em ti. Se talvez você conseguisse ver o reflexo dos meus sentimentos nas pequenas coisas do cotidiano, nos pequenos mínimos que te compõem, nos pequenos embalos e entusiasmos e loucuras. Você é a rosa que não se confunde entre as demais, mas que ergue sua forma em graça única como se a própria natureza houvesse escolhido concentrar em ti toda a essência de sua obra prima. No rubor de tuas pétalas se encontra a doçura que apazigua tormentas, e no segredo dos teus espinhos habita a força que resiste ao tempo. Entre milhares, é a única que não se perde na vastidão do campo mas que o transforma em altar para o teu ser. Você não é medida em algo simples, mesmo que no simples você ainda se destaque. Uma vastidão com diversidades, seja de cores ou da pluralidade de cheiros e de pétalas, porque você é um tanto de reflexos pelos quais em ti, eu encontro o ápice do inominável. Descrições banais não podem te recitar, porque a sua delicadeza e a sua intensidade embriaga, de uma forma que nem o meu vinho faz. Nenhum campo por mais vasto que seja pode comportar o tamanho da sua presença, porque eu precisaria de uma fauna inteira só pra te dedicar, nessa delicadeza e lindeza que você é. Por isso que mesmo murcha e dodói, te irrigaria infinitas vezes se preciso. 🌹`,

        3: `E quando a noite derrama seu manto sobre o campo de rosas, o céu responde em silêncio com o esplendor das estrelas que pairam sobre você, das quais acende se como uma multidão de pequenos faróis cada uma guardando um fragmento do teu nome e espalhando um pouco do estrelato que tem em você. Elas não brilham por acaso, parecem alinhar-se em mapas secretos que só os que te amam conseguem decifrar, pois formam constelações que desenham os contornos do teu riso, traçam a curva do teu lábio meio tímido quando te fazem rir e apontam, discretas, para o mais interessante que é cada feição que você esboça. Há nelas uma beleza antiga que nunca parou de triunfar, um olhar que atravessa séculos e volta para pousar em ti marcando o melhor dos seus antepassados em você, como se o universo inteiro fizesse reverência ao teu caminhar. As estrelas são como pétalas invertidas: caem luz em vez de cor, mas conservam a mesma tenacidade e resistem à escuridão e persistem, lembrando que mesmo a noite contém promessas. Quando sopram ventos que varrem o campo, é a constelação que segura o teu nome para que ele não se perca no silêncio. Quando a lua se curva, é para escutar o sussurro das tuas pequenas vitórias e até das pequenas lágrimas. E se alguém perguntar qual é a medida do teu brilho, eu direi que não cabe em graus nem em distâncias e nem mesmo em graus Celsius, nem mesmo na medição newtoniana. Teu brilho dobra a imensidão e a faz íntima, transforma céu em caminho e caminho em canto. Permite, então, que eu conte as estrelas por ti, não para enumerá-las ou coisa assim mas para nomear cada um dos gestos teus que merecem ser lembrados, de cada vez que lhe testaram a sanidade e pra cada vez que você acertou e assim, mesmo quando a madrugada cobre tudo de azul pálido, haverá sempre um ponto de luz que ditará que você passou como uma estrela cadente, e o mundo ficou mais vasto por isso. Por você estar aqui ainda.⭐`,

        4: `E eu te parabenizo não só por ser tudo isso, mas por chegar aonde você está mesmo que muitas vezes se arrastando. Quero que saiba que cada gesto, cada dadiva sua está registrado entre todas as constelações nesse vasto céu. Que você possa descansar e que eu possa mesmo que de longe, tentar orar e dedicar pra que pequenos risos lhe curem de você estando ruim. Leva contigo a paz das noites que guardam segredos e traz de volta a coragem das manhãs que nascerão, mesmo que te derrubem com enxurradas de catarro em sua garganta. Deixa que os espinhos te protejam de invejas e de infortunios que tentam te sabotar no dia a dia, e que as pétalas ensinem ternura, porque em ti coexistem essa resistência e essa doçura em perfeita harmonia e por isso e muito mais você merece o melhor que existe. Se o céu quiser medir teu valor, que o faça em luas e em longas claridades e se a terra insistir em te definir, que lhe falte vocabulário porque existe um infinito em você. Então por favor saiba que você importa, que você é grandiosa tanto quanto a vastidão do universo e você é o meu orgulho. No meu amor e na minha admiração, você sempre terá um lugar em que poderá repousar e ser admirada, assim como tantos se inspiram em você. 🌟`
    },

    // Configurações de Imagens
    images: {
        placaInicial: 'assets/images/placa-inicial.jpg', // ou .png
        estrelasEspecial: 'assets/images/estrelas-especial.png' // ou .png
    },

    // Configurações de Áudio
    audio: {
        backgroundMusic: 'assets/audio/musiquee.mp3',
        volume: 1.0,
        loop: true
    },

    // Configurações de Backgrounds
    backgrounds: {
        ceuNuvens: 'assets/backgrounds/ceu-nuvens.png',
        campoRosas: 'assets/backgrounds/campo-rosas.png',
        ceuEstrelas: 'assets/backgrounds/ceu-estrelas.png',
        final: 'assets/backgrounds/final.jpg'
    },

    // Configurações de Gameplay
    gameplay: {
        playerSpeed: 0.1,
        typingSpeed: 50, // velocidade da digitação em ms
        stairHeight: 0.2,
        stairDepth: 2,
        stairWidth: 4,
        
        // Posições onde os modais aparecem (em número de escadas)
        modalTriggers: [
            { position: 5, modal: 1 },   // Primeiro modal
            { position: 20, modal: 2 },  // Campo de rosas
            { position: 40, modal: 3 },  // Estrelas
            { position: 60, modal: 4 }   // Final
        ]
    },

    // Configurações Visuais
    visual: {
        fogColor: 0x87CEEB,
        fogNear: 10,
        fogFar: 100,
        
        // Cores dos backgrounds (fallback se não houver imagem)
        backgroundColors: {
            initial: 0x87CEEB,  // Céu azul
            roses: 0xFFB6C1,    // Rosa
            stars: 0x191970,    // Azul escuro
            final: 0x4B0082     // Roxo
        }
    },

    // Texto da placa inicial
    signText: "Você estará indo para os céus, aproveite a caminhada",

    // Configurações Mobile
    mobile: {
        joystickSize: 120,
        joystickPosition: { bottom: 50, left: 50 }
    }
};

// Função para verificar se um arquivo existe
async function checkFileExists(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
}

// Função para carregar imagem com fallback
async function loadImageWithFallback(url, fallbackColor = 0xffffff) {
    const exists = await checkFileExists(url);
    if (exists) {
        return new Promise((resolve) => {
            const loader = new THREE.TextureLoader();
            loader.load(url, resolve, undefined, () => {
                // Se falhar ao carregar, retorna cor sólida
                resolve(null);
            });
        });
    }
    return null;
}

// Exportar configuração globalmente
window.GameConfig = GameConfig;
window.checkFileExists = checkFileExists;
window.loadImageWithFallback = loadImageWithFallback;

