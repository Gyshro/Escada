# 🌟 Escadaria para os Céus

Um jogo 3D mobile especial criado para homenagear uma pessoa querida. Uma experiência interativa e emocional onde o usuário sobe uma escadaria infinita rumo aos céus, com textos carinhosos e mudanças de cenário.

## ✨ Características

- **Jogo 3D completo** usando Three.js
- **Otimizado para mobile** com joystick virtual
- **Escadaria infinita** branca que se estende aos céus
- **4 modais com textos especiais** e efeito de digitação
- **Mudanças de cenário** conforme a progressão
- **Sistema de música de fundo** automático
- **Suporte a imagens personalizadas**
- **Interface responsiva** para iPhone e outros dispositivos

## 🎮 Como Jogar

1. **Início**: O jogo começa com uma placa de boas-vindas
2. **Primeiro Modal**: Aparece automaticamente com texto de introdução
3. **Movimento**: Use o joystick virtual para mover o personagem
4. **Progressão**: Suba as escadas para ativar novos modais e cenários
5. **Experiência**: Aproveite os textos carinhosos e as mudanças visuais

## 🎯 Controles

- **Joystick Virtual**: Localizado no canto inferior esquerdo
- **Movimento**: Arraste para mover para frente, trás e laterais
- **Modais**: Toque para fechar após ler o conteúdo
- **Música**: Inicia automaticamente no primeiro modal

## 📁 Estrutura do Projeto

```
escadaria-ceus/
├── index.html              # Arquivo principal
├── js/
│   ├── config.js           # Configurações do jogo
│   ├── game.js             # Lógica principal 3D
│   ├── joystick.js         # Sistema de controle virtual
│   └── modals.js           # Sistema de modais e textos
├── assets/
│   ├── images/             # Imagens personalizadas
│   ├── audio/              # Música de fundo
│   └── backgrounds/        # Cenários de fundo
├── INSTRUCOES.md           # Guia de personalização
└── README.md               # Este arquivo
```

## 🎨 Personalização

### Textos dos Modais
Edite o arquivo `js/config.js` na seção `modalTexts` para personalizar as mensagens.

### Imagens
Adicione suas imagens na pasta `assets/images/`:
- `placa-inicial.jpg` - Imagem do primeiro modal
- `estrelas-especial.jpg` - Imagem do modal das estrelas

### Música
Adicione sua música em `assets/audio/background-music.mp3`

### Cenários de Fundo
Adicione imagens de pixel art em `assets/backgrounds/`:
- `ceu-nuvens.jpg` - Céu inicial
- `campo-rosas.jpg` - Campo de rosas
- `ceu-estrelas.jpg` - Céu estrelado
- `final.jpg` - Cenário final

## 🚀 Como Executar

### Método 1: Servidor Local (Recomendado)
```bash
cd escadaria-ceus
python3 -m http.server 8000
```
Acesse: `http://localhost:8000`

### Método 2: Arquivo Direto
Abra `index.html` diretamente no navegador (algumas funcionalidades podem não funcionar)

## 📱 Compatibilidade

- **Mobile**: iPhone, Android (Chrome, Safari)
- **Desktop**: Chrome, Firefox, Safari, Edge
- **Orientação**: Retrato e paisagem
- **Touch**: Suporte completo a gestos touch

## 🎵 Recursos de Áudio

- Música de fundo automática
- Volume ajustável (configurável)
- Loop contínuo
- Compatível com políticas de autoplay dos navegadores

## 🔧 Configurações Avançadas

Todas as configurações podem ser ajustadas no arquivo `js/config.js`:

- Velocidade do personagem
- Velocidade da digitação dos textos
- Posições dos triggers dos modais
- Cores dos cenários
- Configurações do joystick

## 💖 Sobre o Projeto

Este jogo foi criado com muito carinho como uma homenagem especial. Cada detalhe foi pensado para criar uma experiência única e emocionante:

- **Escadaria Infinita**: Simboliza a jornada da vida
- **Textos Carinhosos**: Mensagens especiais de amor e admiração
- **Cenários Progressivos**: Do céu às estrelas, representando crescimento
- **Interatividade**: Permite que a pessoa homenageada seja protagonista

## 🛠️ Tecnologias Utilizadas

- **Three.js**: Engine 3D para JavaScript
- **HTML5 Canvas**: Renderização gráfica
- **CSS3**: Estilização e responsividade
- **JavaScript ES6+**: Lógica do jogo
- **Web Audio API**: Sistema de áudio

## 📞 Suporte

Para dúvidas sobre personalização, consulte o arquivo `INSTRUCOES.md` ou verifique os comentários no código.

---

**Criado com 💖 para uma pessoa muito especial!** ✨

*"Que esta escadaria te leve sempre mais alto, assim como você eleva todos ao seu redor."*

