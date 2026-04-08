# CCNP ENCOR 350-401 Quiz de Estudo

Quiz interativo para estudos do exame **CCNP ENCOR 350-401** - Implementing and Operating Cisco Enterprise Network Core Technologies.

## 🎯 Características

- ✅ 20 questões baseadas no exame oficial 350-401
- 🎲 Questões embaralhadas a cada execução
- 📊 Sistema de pontuação e estatísticas
- 💡 Explicações detalhadas para cada resposta
- 📱 Design responsivo (funciona em desktop e mobile)
- 🎨 Interface moderna e intuitiva
- 🌐 100% client-side (sem necessidade de servidor)

## 🚀 Como usar

### Acesso online

Acesse o quiz diretamente pelo GitHub Pages: `https://seu-usuario.github.io/ccnp-encor-quiz`

### Uso local

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` em seu navegador
3. Comece a estudar!

## 📦 Como hospedar no GitHub Pages

### Passo 1: Criar repositório

1. Vá para [GitHub](https://github.com) e faça login
2. Clique em "New repository"
3. Nome do repositório: `ccnp-encor-quiz` (ou qualquer nome de sua preferência)
4. Marque como **Público**
5. Clique em "Create repository"

### Passo 2: Fazer upload dos arquivos

Você tem duas opções:

#### Opção A: Via interface web do GitHub

1. No seu repositório, clique em "Add file" → "Upload files"
2. Arraste os seguintes arquivos:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `questions.js`
   - `README.md`
3. Clique em "Commit changes"

#### Opção B: Via Git (linha de comando)

```bash
# Clone o repositório que você criou
git clone https://github.com/SEU-USUARIO/ccnp-encor-quiz.git

# Entre na pasta
cd ccnp-encor-quiz

# Copie os arquivos do quiz para esta pasta
# (index.html, styles.css, app.js, questions.js, README.md)

# Adicione os arquivos ao Git
git add .

# Faça o commit
git commit -m "Initial commit - CCNP ENCOR Quiz"

# Envie para o GitHub
git push origin main
```

### Passo 3: Ativar GitHub Pages

1. No seu repositório, vá em **Settings** (Configurações)
2. No menu lateral, clique em **Pages**
3. Em "Source", selecione:
   - Branch: `main`
   - Folder: `/ (root)`
4. Clique em **Save**
5. Aguarde alguns minutos e seu site estará disponível em:
   `https://seu-usuario.github.io/ccnp-encor-quiz`

## 📁 Estrutura de arquivos

```
ccnp-encor-quiz/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── app.js             # Lógica do quiz
├── questions.js       # Banco de questões
└── README.md          # Este arquivo
```

## 🎓 Tópicos cobertos

As questões incluem os seguintes tópicos do exame CCNP ENCOR:

- Arquitetura e infraestrutura de rede
- Virtualização e automação
- Protocolos de roteamento (OSPF, BGP, EIGRP)
- Wireless e SD-Access
- Segurança de rede
- QoS e network services
- APIs e programabilidade de rede
- E muito mais...

## 🔧 Personalizando o quiz

### Adicionar mais questões

Edite o arquivo `questions.js` e adicione novas questões no formato:

```javascript
{
  "id": 21,
  "question": "Sua pergunta aqui?",
  "options": [
    "Opção A",
    "Opção B",
    "Opção C",
    "Opção D"
  ],
  "correct": [0],  // Índice da resposta correta (0 = primeira opção)
  "explanation": "Explicação da resposta correta.",
  "multipleAnswers": false  // true se houver mais de uma resposta correta
}
```

### Modificar cores e estilo

Edite as variáveis CSS no início do arquivo `styles.css`:

```css
:root {
    --primary: #2563eb;        /* Cor principal */
    --success: #10b981;        /* Cor de sucesso */
    --error: #ef4444;          /* Cor de erro */
    /* ... outras cores ... */
}
```

## 📱 Compatibilidade

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Navegadores mobile modernos

## ⚠️ Aviso Legal

Este quiz é para fins **educacionais** apenas. Não possui afiliação oficial com a Cisco Systems. As questões foram baseadas em materiais de estudo públicos e dumps de exemplo.

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

- Adicionar novas questões
- Melhorar o design
- Corrigir bugs
- Sugerir novas funcionalidades

## 📧 Contato

Se tiver dúvidas ou sugestões, abra uma **issue** no repositório.

---

**Boa sorte nos seus estudos! 🚀**

Desenvolvido com ❤️ para a comunidade CCNP
