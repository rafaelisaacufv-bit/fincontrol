# FinControl — Controle Financeiro Pessoal

## O que é
Aplicação web em HTML/CSS/JS puro (arquivo único `index.html`), sem servidor, sem instalação.
Todos os dados são salvos no `localStorage` do navegador.
Desenvolvida para uso do Rafael e esposa (futuramente sincronizar via Firebase + PWA).

---

## Estrutura do Projeto
```
Controle Financeiro e de Gastos/
├── index.html   ← aplicação completa (tudo em um arquivo)
└── CLAUDE.md    ← este arquivo
```

---

## Funcionalidades Implementadas

### 📊 Dashboard
- Filtro por mês no topo
- 3 cards: Total Entradas (verde) / Total Gastos (vermelho) / Saldo do período
- 4 cards por forma de pagamento: Crédito, Débito, Pix, Dinheiro (clicáveis — vão direto para a aba)
- 3 cards: Financiamento / Consórcio / Investimentos
- 3 gráficos: Por Categoria (rosca) / Por Forma de Pagamento (rosca) / Por Mês (barras)
- Top Categorias com barra de progresso
- Últimos 8 lançamentos

### 📋 Lançamentos (antigo "Cartão de Crédito")
- Abas por forma de pagamento: Todos / 📥 Entradas / 💳 Crédito / 🏦 Débito / ⚡ Pix / 💵 Dinheiro
- Abas por mês em ordem cronológica (Jan → Dez)
- Filtros: busca por texto, categoria, pagamento, ordenação
- Importação CSV e PDF
- Adição manual (com campos: data, descrição, valor, categoria, forma de pagamento, mês, parcela, observação)
- Edição individual (categoria, valor, obs, parcela, forma de pagamento, tipo)
- Checkboxes para seleção individual e em massa + botão "Excluir selecionadas"
- Tipo de lançamento: 💸 Gasto ou 📥 Entrada

### 🏷️ Categorias
- 12 categorias padrão:
  - 🍔 Alimentação, 🍻 Bares e Restaurantes, ✈️ Viagens, 🛒 Mercado
  - 🚗 Transporte, ⛽ Combustível, 💊 Saúde, 🎮 Lazer
  - 📚 Educação, 👕 Vestuário, 🏠 Moradia, 📱 Assinaturas, 💡 Outros
- Criar categorias personalizadas (nome, emoji, cor)
- Editar qualquer categoria
- Excluir categorias customizadas (transações vão para "Outros")
- Novas categorias padrão são mescladas automaticamente ao carregar

### 🚗 Financiamento Veicular
- Configurar: veículo, valor total, parcela, total de parcelas, pagas, início, juros
- Barra de progresso visual
- Lista de parcelas (pagas / atual / futuras)
- Total pago / saldo devedor / previsão de quitação
- Upload de extrato CSV

### 🏠 Consórcio Imobiliário
- Configurar: administradora, crédito, parcela, total/pagas, início, contemplado
- Progresso, total pago, saldo restante, previsão de encerramento
- Registro de assembleias (data, grupo, contemplados, obs)

### 📈 Investimentos
- Cadastrar ativos: nome, tipo, valor aplicado, valor atual, data, corretora
- Tipos: Renda Fixa, Ações, FIIs, Cripto, Tesouro Direto, Fundo, Poupança, Outros
- Patrimônio total, rendimento, % de rentabilidade
- Gráfico de distribuição por tipo (pizza)
- Alocação com barra de progresso
- Editar e excluir ativos

### 🎯 Metas Financeiras
- Criar metas com: nome, emoji, cor, valor alvo, valor atual, prazo
- Barra de progresso colorida por meta
- Badge ✅ quando meta é atingida
- Atualizar valor guardado direto no card (sem abrir modal)
- Cards de resumo: total / concluídas / em andamento
- Editar e excluir metas

---

## Importação de Arquivos

### CSV
- Funciona com qualquer banco
- Detecta separador automático (`;` ou `,`)
- Mapeamento de colunas configurável (Data, Descrição, Valor)
- Categorização automática por palavras-chave
- Após importar: abre direto na aba do mês importado

### PDF — Status atual
- Usa **PDF.js 3.11.174** (CDN)
- Detecta banco pelo conteúdo do texto
- Mostra **preview das transações** antes de confirmar importação
- Mês relido no momento de confirmar (não no upload)
- **Recomendação**: usar CSV sempre que possível

#### Parser Itaú — Estado atual
- PDF do Itaú tem layout de 2 colunas na página 2
- Usa **regex global** (`/g`) para capturar múltiplas transações por linha mesclada
- Agrupa itens com Y ±1pt na mesma linha (tolerância de 2pt)
- Corrige números quebrados pelo PDF: `"14 3,16"` → `"143,16"`
- Filtra: Mensalidade, Anuidade, Redução, pagamentos negativos (SKIP_DESC)
- Deduplica por (data + descrição base + valor) — remove "Compras parceladas futuras"
- Detecta categoria pela linha seguinte (padrão Itaú: `"categoria CIDADE"`)
- Ajuste automático de ano (nov/dez em fatura jan-abr = ano anterior)
- **Resultado atual**: ~22 de ~35-40 transações esperadas (ainda melhorando)
- **Pendente**: Nubank e XP ainda não testados

---

## Formas de Pagamento
- 💳 Crédito (padrão para importações)
- 🏦 Débito
- ⚡ Pix
- 💵 Dinheiro
- 📥 Entrada (tipo especial — não é gasto, usado para receitas)

---

## Reconhecimento Automático de Categorias
Palavras-chave no `autoCategoria()`:
- **Bares**: bar, boteco, cerveja, pub, balada, restaurante, lanchonete, mc donalds, pizza, sushi, ifood, rappi, padaria, cafe
- **Viagens**: hotel, pousada, airbnb, booking, hostel, passagem, latam, gol, azul, rodoviaria, decolar, localiza, movida
- **Mercado**: supermercado, mercado, atacado, carrefour, extra, assai, pao de acucar
- **Combustível**: gasolina, etanol, diesel, posto, shell, ipiranga, petrobras
- **Transporte**: uber, 99, taxi, estacionamento, pedagio, onibus, metro
- **Saúde**: farmacia, droga, medico, hospital, clinica, dentista, unimed
- **Assinaturas**: netflix, spotify, amazon, prime, disney, hbo, steam
- **Educação**: escola, curso, faculdade, livro, alura, udemy
- **Vestuário**: shopping, roupa, calcado, zara, renner, riachuelo

---

## Dados Salvos (localStorage key: `finctrl`)
```json
{
  "transacoes": [...],
  "categorias": [...],
  "financiamento": { veiculo, valorTotal, parcela, totalParcelas, parcelasPagas, inicio, juros },
  "consorcio": { admin, credito, parcela, totalParcelas, parcelasPagas, inicio, contemplado },
  "assembleias": [...],
  "investimentos": [...],
  "metas": [...],
  "mesSelecionado": "all"
}
```

### Estrutura de uma transação
```json
{
  "id": 1234567890,
  "data": "2026-04-15",
  "descricao": "Supermercado Extra",
  "valor": 123.45,
  "categoria": "mercado",
  "mes": "2026-04",
  "parcela": "2/12",
  "pagamento": "credito",
  "tipo": "gasto",
  "obs": ""
}
```

### Estrutura de uma meta
```json
{
  "id": 1234567890,
  "nome": "Viagem Europa",
  "alvo": 15000,
  "atual": 4500,
  "prazo": "2027-06",
  "emoji": "✈️",
  "cor": "#6c63ff"
}
```

---

## Planos Futuros
1. **Firebase** — sincronizar dados entre Rafael e esposa em tempo real
2. **PWA** — transformar em app instalável no celular (manifest.json + service-worker.js)
3. Ambos juntos = app do casal com dados sincronizados offline/online
4. **Parser PDF Nubank e XP** — ainda não testados

---

## Dependências CDN
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
```

---

## Observações Técnicas
- `goTo(page)` — navega entre páginas e chama o render correto
- `save()` / `load()` — persistência no localStorage
- `renderDashboard()` — recalcula tudo, lê `dash-mes-filtro` para filtrar por mês
- `renderCartao()` — reconstrói abas de mês (ordem cronológica) + chama `renderTransacoes()`
- `selectPagTab(p)` — seleciona aba de pagamento e sincroniza com o select de filtro
- `confirmarImportPDF()` — relê `import-mes` no momento da confirmação
- `parseCSV()` — após importar, define `state.mesSelecionado = mesImportado` e fecha modal
- `renderMetas()` — renderiza lista de metas com progresso e botão de atualização inline
- Categorias novas são mescladas no `load()` para não sumir ao atualizar
- `state.metas` inicializado no `load()` se não existir
