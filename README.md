# 🎯 System Stats Dashboard | Painel de Monitoramento do Sistema

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v4.18+-00b0ff?logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🚀 O que é o System Stats Dashboard?
Um painel de monitoramento em tempo real que exibe o uso de CPU, consumo de memória, espaço em disco e informações de rede. As atualizações acontecem a cada 2 segundos via conexões WebSocket, oferecendo feedback instantâneo.

## ⚡ Funcionalidades Principais
- **Monitoramento de CPU** — Uso da CPU em tempo real com gráfico de histórico
- **Estatísticas de Memória** — Uso de RAM com detalhamento de total/usado/livre
- **Uso de Disco** — Monitoramento do espaço em disco principal
- **Informações de Rede** — Exibição de interfaces de rede e IPs
- **Gráficos ao Vivo** — Visualização do histórico de CPU nos últimos 60 segundos
- **WebSocket** — Atualizações instantâneas sem necessidade de recarregar a página
- **Interface Bonita** — Design moderno com gradiente e efeito glassmorphism

## 🛠️ Tecnologias Utilizadas
- **Node.js** — Ambiente de execução
- [Express](https://expressjs.com/) — Framework web
- [WebSocket](https://github.com/websockets/ws) — Comunicação em tempo real
- [System Information](https://github.com/sebhildebrandt/systeminformation) — Métricas do sistema

## 📦 Como Usar

1. Execute `npm start` para iniciar o servidor
2. Abra o navegador e acesse `http://localhost:3001`
3. Acompanhe as estatísticas do sistema sendo atualizadas a cada 2 segundos

## 🔧 Como Instalar e Rodar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/yourusername/system-stats-dashboard.git
```

2. Navegue até o projeto e instale as dependências:
```bash
cd system-stats-dashboard
npm install
```

3. Inicie o servidor:
```bash
npm start
```

## 📁 Estrutura do Projeto

```
system-stats-dashboard/
├── server.js           # Servidor Express com WebSocket
├── public/
│   └── index.html      # Interface do painel
├── package.json        # Dependências
├── LICENSE             # Licença MIT
└── README.md           # Este arquivo
```

## 📊 Endpoints da API

- `GET /api/stats` — Obtém as estatísticas atuais do sistema
- `GET /api/history` — Obtém o histórico de estatísticas (últimas 60 leituras)

## 👤 Autor

[Nyox](https://github.com/yourusername) — Desenvolvedor apaixonado por ferramentas de produtividade para desenvolvedores.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
