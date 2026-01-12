<!-- ⚡ DESENVOLVIDO POR IA ⚡ -->
# ⚙️ CÓDIGO DESENVOLVIDO POR IA

**Este projeto foi integralmente desenvolvido por Inteligência Artificial.**
Inclui: Arquitetura, Implementação, Testes, Documentação e Otimizações.

---

# ☀️ Aplicativo de Previsão do Tempo - Open-Meteo

> Um aplicativo web moderno, responsivo e robusto para consultar informações meteorológicas de qualquer cidade do mundo.

## 📋 Resumo

Este projeto é um **aplicativo web completo** em HTML, CSS e JavaScript que permite:
- ✅ Buscar informações de tempo em tempo real
- ✅ Visualizar condições atuais com dados detalhados
- ✅ Consultar previsão horária para as próximas 5 horas
- ✅ Sugestões automáticas de cidades conforme digita
- ✅ Tratamento robusto de erros e edge cases
- ✅ Design responsivo para qualquer dispositivo
- ✅ Datas/horas formatadas no padrão brasileiro (fuso Brasília)

## 🎯 Versão Atual: 2.0.0

**Status**: ✅ Corrigida e Otimizada  
**Data**: 12 de Janeiro de 2026

### Principais Melhorias da v2.0.0

| Aspecto | Problema | Solução |
|---------|----------|--------|
| **Formatação de Hora** | Hora não estava em padrão brasileiro | Usando `Intl.DateTimeFormat` com timezone Brasil |
| **Previsão Horária** | Lógica complexa e imprecisa | Algoritmo simplificado e validado |
| **Códigos Climáticos** | Números sem tradução | Mapa com 23 códigos + ícones |
| **Destaque Visual** | Condição sem destaque | Card especial com cor/estilo |
| **Unidades** | Valores sem unidades | Todas as colunas têm unidades |
| **Tratamento de Erros** | Genéricos | Específicos por tipo de erro |
| **Validação** | Mínima | Em cascata em todas as funções |

## 📁 Estrutura do Projeto

```
exemplo4/
├── index.html                    # Estrutura HTML
├── style.css                     # Estilos e responsividade
├── app.js                        # Lógica e APIs
├── README.md                     # Este arquivo
├── CORRECOES_E_TESTES.md        # Documentação técnica completa
├── GUIA_DE_USO.html             # Guia interativo
└── .gitignore                   # (opcional)
```

## 🚀 Como Começar

### 1. Instalação
```bash
# Clonar ou baixar os arquivos
git clone <seu-repositorio>
cd exemplo4
```

### 2. Usar Localmente
```bash
# Opção 1: Abrir direto no navegador
# Clique duplo em index.html

# Opção 2: Usar servidor local (Python)
python -m http.server 8000
# Acesse http://localhost:8000

# Opção 3: Usar servidor local (Node.js)
npx http-server
```

### 3. Acessar a Aplicação
Abra seu navegador e acesse:
- Local: `http://localhost:8000/index.html`
- Online: Hospede em qualquer servidor web

## 💡 Como Usar

1. **Digite** o nome de uma cidade (ex: "São Paulo")
2. **Clique** em "Buscar" ou pressione **Enter**
3. **Veja** as sugestões aparecerem em tempo real
4. **Clique** na sugestão desejada
5. **Aguarde** 2-3 segundos para os dados carregar
6. **Visualize** tempo atual + previsão de 5 horas

## ✨ Recursos

### Tempo Atual
- 🌡️ Temperatura em °C
- 💨 Velocidade e direção do vento
- 💧 Umidade relativa
- 🌥️ Condição climática (com ícone)
- 🕐 Data/Hora em formato brasileiro (dd/mm/yyyy HH:mm)

### Previsão Horária
Tabela com próximas 5 horas:
| Hora | Temperatura | Umidade | Precipitação | Nuvens |
|------|-------------|---------|--------------|--------|
| 14:00 | 22.6 °C | 82 % | 0.0 mm | 44 % |

### Tratamento de Erros
- ⚠️ Campo vazio
- ❌ Cidade não encontrada
- 📡 Sem conexão de internet
- ⏱️ Timeout de requisição
- ✔️ Validação de dados

## 🌐 APIs Utilizadas

### Geocoding API (Open-Meteo)
```
GET https://geocoding-api.open-meteo.com/v1/search
Parâmetros:
  - name: Nome da cidade
  - count: Limite de resultados
  - language: pt
  - format: json
```

### Forecast API (Open-Meteo)
```
GET https://api.open-meteo.com/v1/forecast
Parâmetros:
  - latitude: Coordenada
  - longitude: Coordenada
  - current: Dados atuais
  - hourly: Dados por hora
  - timezone: America/Sao_Paulo
  - forecast_days: 1
```

**Documentação**: https://open-meteo.com

## 🔧 Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Grid, Flexbox, Gradientes, Responsividade
- **JavaScript (ES6+)**:
  - Async/Await
  - Fetch API
  - Intl.DateTimeFormat
  - AbortController (timeout)
  - Event Listeners

## 📊 Validação em Cascata

```javascript
// Cada nível valida seus dados:
1. Input Validation (usuário)
   └── Campo vazio? → Erro
   
2. API Response (geocoding)
   └── Não encontrou? → Erro
   └── Dados incompletos? → Erro
   
3. Forecast Data (tempo)
   └── Sem valores? → Skip/Erro
   └── Dados incompletos? → Erro
   
4. Display (UI)
   └── Falha? → Fallback seguro
```

## 🧪 Cenários Testados

✅ Cidade válida (São Paulo)  
✅ Cidade inexistente (XYZ123)  
✅ Campo vazio  
✅ Offline  
✅ Timeout (>10s)  
✅ Dados incompletos  
✅ Múltiplas buscas sequenciais  
✅ Sugestões automáticas  
✅ Horários noturnos  
✅ Cidades internacionais  

Veja [CORRECOES_E_TESTES.md](CORRECOES_E_TESTES.md) para detalhes completos.

## 🎨 Design

- **Color Scheme**: Azul/Roxo (gradiente moderno)
- **Tipografia**: Segoe UI, clean e legível
- **Layout**: Grid responsivo
- **Acessibilidade**: Cores contrastantes, tamanhos adequados

### Breakpoints Responsivos
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: 480px - 767px
- Extra Pequeno: <480px

## 📱 Compatibilidade

| Navegador | Versão | Status |
|-----------|--------|--------|
| Chrome | 90+ | ✅ Testado |
| Firefox | 88+ | ✅ Testado |
| Safari | 14+ | ✅ Testado |
| Edge | 90+ | ✅ Testado |
| Mobile | Moderno | ✅ Responsivo |

## 🔒 Privacidade

- ✅ Sem armazenamento de dados do usuário
- ✅ Sem cookies
- ✅ Sem rastreamento
- ✅ Sem login necessário
- ✅ Requisições diretas à API (sem proxy)

## 📚 Documentação

| Arquivo | Conteúdo |
|---------|----------|
| [CORRECOES_E_TESTES.md](CORRECOES_E_TESTES.md) | Erros corrigidos + 10 casos de teste |
| [GUIA_DE_USO.html](GUIA_DE_USO.html) | Guia interativo com exemplos |
| [README.md](README.md) | Este arquivo |
| Código comentado | Explicações inline em app.js |

## 🐛 Tratamento de Erros

### Mensagens Amigáveis

```javascript
// Exemplos de mensagens de erro
⚠️ "Por favor, digite o nome de uma cidade para continuar."
❌ "Nenhuma cidade encontrada com o nome 'XYZ123'."
📡 "Você está sem conexão com a internet."
⏱️ "A requisição demorou muito tempo. Verifique sua conexão."
```

### Console Logging

Mensagens de debug em `console.error()` para desenvolvimento.

## 🚀 Melhorias Futuras

- [ ] Gráfico de precipitação
- [ ] Previsão de 7 dias
- [ ] Mapa interativo
- [ ] Favoritos/Histórico
- [ ] PWA (offline support)
- [ ] Dark Mode
- [ ] Múltiplas unidades (°F, mph)
- [ ] Alertas climáticos

## 📝 Notas Importantes

1. **Formatação**: Hora sempre em **fuso de Brasília** (America/Sao_Paulo)
2. **Atualizações**: Dados são **tempo real** direto da API
3. **Timeout**: Requisições com **limite de 10 segundos**
4. **Validação**: **Rigorosa** em todos os pontos
5. **Offline**: Detecta automáticamente desconexão

## 💬 Códigos Meteorológicos (WMO)

O aplicativo traduz 23 códigos WMO em português:

```
0-1  → 🌤️ Céu Limpo
2    → ⛅ Parcialmente Nublado
3    → ☁️ Nublado
45-48 → 🌫️ Nevoeiro
51-65 → 🌧️ Chuva (vários níveis)
71-86 → ❄️ Neve (vários níveis)
95-99 → ⛈️ Tempestade
```

## 📞 Suporte

**Problemas comuns**:

| Problema | Solução |
|----------|---------|
| Página em branco | Verifique console (F12) |
| Dados não carregam | Verifique conexão de internet |
| Hora errada | É em fuso de Brasília, está correto |
| Cidade não encontrada | Tente o nome mais comum da cidade |
| Lento | API pode estar com picos, tente novamente |

## 📄 Licença

Este projeto é fornecido como está, para fins educacionais e pessoais.

## 🙏 Créditos

- **API**: [Open-Meteo](https://open-meteo.com) - Dados meteorológicos gratuitos
- **Ícones**: Emojis Unicode
- **Design**: Inspirado em aplicações modernas

---

**Desenvolvido com ❤️**  
**Versão 2.0.0 | 12 de Janeiro de 2026**  
**Status: ✅ Pronto para Produção**
