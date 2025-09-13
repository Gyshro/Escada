# 🌟 Escadaria para os Céus - Instruções de Personalização

## 📸 Como Adicionar Imagens Personalizadas

### 1. Imagem da Placa Inicial (Modal 1)
- Coloque sua imagem na pasta `assets/images/`
- Renomeie para `placa-inicial.jpg` ou `placa-inicial.png`
- Tamanho recomendado: 400x300 pixels

### 2. Imagem do Modal das Estrelas (Modal 3)
- Coloque sua imagem na pasta `assets/images/`
- Renomeie para `estrelas-especial.jpg` ou `estrelas-especial.png`
- Tamanho recomendado: 400x300 pixels

## 🎵 Como Adicionar Música de Fundo

### 1. Arquivo de Música
- Coloque seu arquivo de música na pasta `assets/audio/`
- Renomeie para `background-music.mp3`
- Formatos suportados: MP3, WAV, OGG

### 2. Ativação Automática
- A música começará automaticamente quando o usuário clicar em "Prosseguir" no primeiro modal
- A música tocará em loop durante toda a experiência

## 🎨 Como Adicionar Backgrounds de Pixel Art

### 1. Céu com Nuvens (Inicial)
- Arquivo: `assets/backgrounds/ceu-nuvens.jpg`
- Tamanho recomendado: 1920x1080 pixels

### 2. Campo de Rosas
- Arquivo: `assets/backgrounds/campo-rosas.jpg`
- Tamanho recomendado: 1920x1080 pixels

### 3. Céu Estrelado
- Arquivo: `assets/backgrounds/ceu-estrelas.jpg`
- Tamanho recomendado: 1920x1080 pixels

### 4. Background Final
- Arquivo: `assets/backgrounds/final.jpg`
- Tamanho recomendado: 1920x1080 pixels

## ✏️ Como Personalizar os Textos

Edite o arquivo `js/modals.js` e modifique os textos na seção `this.modalTexts`:

```javascript
this.modalTexts = {
    1: "Seu texto personalizado para o primeiro modal...",
    2: "Seu texto personalizado para o segundo modal...",
    3: "Seu texto personalizado para o terceiro modal...",
    4: "Seu texto personalizado para o quarto modal..."
};
```

## 🚀 Como Executar o Jogo

1. Abra o arquivo `index.html` em um navegador web
2. Para melhor experiência mobile, use um servidor local:
   ```bash
   python3 -m http.server 8000
   ```
3. Acesse `http://localhost:8000` no seu dispositivo

## 📱 Controles Mobile

- **Joystick Virtual**: Use o joystick no canto inferior esquerdo para mover
- **Modais**: Toque para fechar os modais após ler o texto
- **Orientação**: Funciona tanto em modo retrato quanto paisagem

## 🎯 Dicas de Personalização

1. **Imagens**: Use imagens com boa qualidade mas não muito pesadas (máximo 2MB cada)
2. **Música**: Escolha uma música calma e relaxante para a experiência
3. **Textos**: Mantenha os textos emocionais e significativos
4. **Backgrounds**: Use imagens em pixel art para manter o estilo do jogo

## 🔧 Solução de Problemas

- **Música não toca**: Verifique se o arquivo está na pasta correta e tem o nome correto
- **Imagens não aparecem**: Verifique os nomes dos arquivos e extensões
- **Jogo lento**: Reduza o tamanho das imagens de background
- **Controles não funcionam**: Teste em um dispositivo mobile real

---

💖 **Criado com amor para uma pessoa especial!** ✨

