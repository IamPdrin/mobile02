# appAsync - React Native com Expo

Um aplicativo mobile desenvolvido com **React Native** e **Expo**, utilizando autenticação, gerenciamento de estado com AsyncStorage e funcionalidades de cadastro e dashboard.

## 📋 Instruções do Projeto

O aplicativo foi desenvolvido com a seguinte estrutura:

- ✅ **Tela de Login** - Autenticação com validação de email e senha
- ✅ **Tela de Cadastro** - Registro de novos usuários com persistência de dados
- ✅ **Tela Dashboard** - Listagem de produtos com visualização em cards
- ✅ **Tela de Detalhes** - Exibição detalhada de produtos selecionados
- ✅ **Componentes Reutilizáveis** - Botões e cards como componentes separados
- ✅ **Armazenamento Local** - Utilização de AsyncStorage para persistência de dados

## 🏗️ Estrutura do Projeto

```
appAsync/
├── app/
│   ├── _layout.tsx          # Layout principal com navegação
│   ├── index.tsx            # Tela de login (entrada da aplicação)
│   ├── telaCadastro.tsx     # Tela para cadastro de usuários
│   ├── telaDashboard.tsx    # Tela com listagem de produtos
│   └── telaDetalhes.tsx     # Tela de detalhes do produto
├── components/
│   ├── botaoLogin.js        # Componente de botão login
│   ├── botaoCadastro.js     # Componente de botão cadastro
│   ├── botaoSair.js         # Componente de botão sair
│   ├── botaoSalvar.js       # Componente de botão salvar
│   └── card.js              # Componente de card reutilizável
├── assets/                  # Imagens e ícones
├── styles/
│   └── style.js             # Estilos globais da aplicação
├── app.json                 # Configuração do Expo
├── package.json             # Dependências do projeto
├── tsconfig.json            # Configuração TypeScript
└── README.md                # Documentação do projeto
```

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento e distribuição de apps React Native
- **Expo Router** - Sistema de roteamento baseado em arquivo
- **TypeScript** - Tipagem estática para JavaScript
- **AsyncStorage** - Armazenamento local de dados persistentes
- **React Native Screens** - Otimização de performance para navegação

### Dependências Principais

```json
{
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo": "~54.0.23",
  "expo-router": "~6.0.14",
  "@react-native-async-storage/async-storage": "2.2.0",
  "typescript": "~5.9.2"
}
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js e npm instalados
- Expo CLI instalado globalmente (`npm install -g expo-cli`)

### Instalação

1. Navegue até a pasta do projeto:
```bash
cd appAsync
```

2. Instale as dependências:
```bash
npm install
```

### Executar o Projeto

- **Iniciar o servidor Expo**:
```bash
npm start
```

- **Executar no Android**:
```bash
npm run android
```

- **Executar no iOS**:
```bash
npm run ios
```

- **Executar na Web**:
```bash
npm run web
```

## 📱 Componentes Principais

### Tela de Login
Tela inicial da aplicação com:
- Campo de email
- Campo de senha
- Botão de login com validação
- Opção para cadastro de novo usuário

### Tela de Cadastro
Permite o registro de novos usuários com:
- Validação de dados de entrada
- Armazenamento em AsyncStorage
- Redirecionamento para login após cadastro

### Tela Dashboard
Exibe uma listagem de produtos com:
- Cards reutilizáveis que mostram imagem, título e preço
- Navegação para tela de detalhes ao clicar em um produto
- Opção de sair da aplicação

### Tela de Detalhes
Apresenta informações completas do produto:
- Imagem em alta resolução
- Descrição completa
- Preço e disponibilidade
- Botão para retornar ao dashboard

### Card Reutilizável
Componente `card.js` que exibe:
- Imagem do produto
- Título
- Preço
- Interatividade ao toque

**Props:**
```javascript
{
  data: Array,  // Array de objetos com id, image, title, price
}
```

### Botões Reutilizáveis
- **BotaoLogin** - Valida credenciais e acessa o dashboard
- **BotaoCadastro** - Navega para tela de cadastro
- **BotaoSair** - Faz logout e retorna ao login
- **BotaoSalvar** - Salva dados no cadastro

## 💾 Persistência de Dados

O aplicativo utiliza **AsyncStorage** para:
- Armazenar dados de usuários cadastrados
- Manter informações de login
- Persistir dados entre sessões do aplicativo

## 🎨 Estilos

Os estilos da aplicação estão centralizados em `styles/style.js`, permitindo:
- Consistência visual em toda a aplicação
- Facilidade de manutenção
- Reutilização de estilos comuns

## 📝 Notas de Desenvolvimento

- O layout é responsivo e se adapta a diferentes tamanhos de tela
- Os componentes são totalmente reutilizáveis e recebem dados via props
- A tipagem TypeScript está presente nos arquivos TSX para melhor controle de tipos
- AsyncStorage garante que os dados persistam mesmo após o fechamento do app

## ✨ Funcionalidades Principais

- ✅ Cadastro funcional
- ✅ Login validando AsyncStorage
- ✅ Dashboard personalizada com nome do usuário
- ✅ Consumo da FakeStore API
- ✅ Cards reutilizáveis mostrando dados do produto
- ✅ Navegação com Expo Router
- ✅ Tela de detalhes completa
- ✅ Logout funcional
- ⭐ Estrutura organizada e clara

## 👨‍💻 Autor

Desenvolvido por Pedro Henrique Bomfim Wolski.
