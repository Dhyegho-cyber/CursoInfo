# RS Trânsito em Tempo Real 🚗🚧

Um aplicativo moderno e futurista para monitoramento em tempo real de acidentes e obras nas estradas do Rio Grande do Sul.

## 🚀 Funcionalidades

### 📍 Mapa Interativo
- Visualização em tempo real de acidentes e obras
- Marcadores coloridos por severidade/impacto
- Popups informativos com detalhes completos
- Centralizado no RS com zoom otimizado

### 🚨 Monitoramento de Acidentes
- **Severidade**: Leve, Moderado, Grave
- **Informações**: Localização, descrição, vítimas, horário
- **Status**: Ativo ou Resolvido
- **Atualização**: Dados simulados a cada 5 minutos

### 🚧 Monitoramento de Obras
- **Impacto**: Baixo, Moderado, Alto
- **Período**: Data de início e previsão de conclusão
- **Status**: Em andamento, Concluída, Planejada
- **Localização**: Rodovia e quilômetros afetados

## 🎨 Design

- **Interface Futurista**: Gradientes escuros com acentos azuis
- **Glassmorphism**: Efeitos de vidro e transparência
- **Responsivo**: Adaptável a diferentes tamanhos de tela
- **Animações**: Transições suaves e efeitos hover

## 🛠️ Tecnologias

- **React 18** com TypeScript
- **Leaflet** para mapas interativos
- **Lucide React** para ícones
- **CSS3** com gradientes e animações
- **OpenStreetMap** como base de mapas

## �� Fontes de Dados

O app utiliza dados simulados baseados em fontes reais:
- [Gaúcha ZH - Trânsito](https://gauchazh.clicrbs.com.br/transito/ultimas-noticias/)
- [EGR RS - Em Tempo Real](https://www.egr.rs.gov.br/em-tempo-real)
- [Agora RS - Trânsito](https://agorars.com/agora-no-transito/)

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Executar em desenvolvimento:**
   ```bash
   npm start
   ```

3. **Build para produção:**
   ```bash
   npm run build
   ```

## 📊 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.tsx          # Cabeçalho com estatísticas
│   ├── TrafficMap.tsx      # Mapa interativo
│   ├── IncidentPanel.tsx   # Painel de acidentes
│   └── WorksPanel.tsx      # Painel de obras
├── types.ts                # Definições de tipos
├── App.tsx                 # Componente principal
└── App.css                 # Estilos globais
```

## 🎯 Próximos Passos

- [ ] Integração com APIs reais de trânsito
- [ ] Notificações push em tempo real
- [ ] Histórico de acidentes e obras
- [ ] Filtros por região e tipo
- [ ] Modo escuro/claro
- [ ] PWA para instalação mobile

## �� Licença

Este projeto é open source e está disponível sob a licença MIT.

---

**Desenvolvido com ❤️ para o Rio Grande do Sul**
