export interface CodeBlock {
  language: string
  content: string[]
}

export const machineReadableEngineerCodeBlocks: CodeBlock[][] = [
  // Section 0: Schema Injection
  [
    {
      language: 'json-ld',
      content: [
        '{',
        '  "@context": "https://schema.org",',
        '  "@type": "Person",',
        '  "name": "Kaio Vítor Morsch",',
        '  "jobTitle": "Senior Software Engineer",',
        '  "knowsAbout": [',
        '    "Go", "Vue.js", "Distributed Systems",',
        '    "Payment Gateways", "Microservices"',
        '  ],',
        '  "worksFor": {',
        '    "@type": "Organization",',
        '    "name": "DOT Digital Group"',
        '  },',
        '  "alumniOf": {',
        '    "@type": "CollegeOrUniversity",',
        '    "name": "Unicarioca"',
        '  }',
        '}',
      ],
    },
  ],
  // Section 1: Crawling Policy
  [
    {
      language: 'robots.txt',
      content: [
        'User-agent: *',
        'Allow: /',
        '',
        '# AI crawlers welcome',
        '# Recruiter bots: index everything',
      ],
    },
  ],
  // Section 2: Global Context
  [
    {
      language: 'nuxt.config.ts',
      content: [
        'export default defineNuxtConfig({',
        '  app: {',
        '    head: {',
        '      htmlAttrs: { lang: "en" },',
        '      meta: [',
        '        { name: "description", content: "Senior Software Engineer..." }',
        '      ]',
        '    }',
        '  },',
        '  i18n: {',
        '    strategy: "no_prefix",',
        '    locales: [',
        '      { code: "pt", name: "Portuguese" },',
        '      { code: "en", name: "English" },',
        '      { code: "ja", name: "Japanese" }',
        '    ]',
        '  }',
        '})',
      ],
    },
  ],
  // Section 3: Synthesis (no code blocks)
  [],
]

export const contextEngineCodeBlocks: CodeBlock[][] = [
  // Section 0: Por que Odin & Data-Oriented Design
  [
    {
      language: 'odin',
      content: [
        '// Arena por requisição: fim do ciclo = liberação em O(1)',
        'Chat_Context :: struct {',
        '  messages:   [dynamic]Message,       // slices zero-copy do payload',
        '  scores:     [dynamic]Message_Score, // BM25 + recência + token_count',
        '  term_stats: [dynamic]Term_Stats,    // TF BPE + índice lexical',
        '}',
        '',
        'arena: Request_Arena',
        'request_arena_init(&arena)',
        'defer request_arena_destroy(&arena)   // zero GC, zero fragmentação',
      ],
    },
  ],
  // Section 1: Tokenizer BPE SoA & BM25 Híbrido
  [
    {
      language: 'odin',
      content: [
        '// Trie plana em SoA (1 byte/aresta em cache) + folha L2 em O(1)',
        'Tokenizer :: struct {',
        '  nodes:         []Trie_Node,',
        '  edge_bytes:    []u8,      // compacto em L2/L1',
        '  edge_children: []u32,     // tocado apenas no match',
        '  root_token:    [256]i32,  // profundidade 1 em L1 (1 KB)',
        '  root2_next:    []u32,     // bit 31 = ROOT2_LEAF_FLAG',
        '}',
        '',
        '// Score final: max(BM25_BPE, BM25_Lexical_PT_EN) + entity_salience + recency',
        'final = (1 - alpha) * statistical_score + alpha * exp(-lambda * dt)',
      ],
    },
  ],
  // Section 2: Filtro Determinístico, Poda Atômica & TOON
  [
    {
      language: 'toon',
      content: [
        'messages[3]{role,content}:',
        '  system,Você é um engenheiro SRE.',
        '  user,Investigue a causa raiz do incidente na VLAN.',
        '  assistant,call:kubectl_logs({"pod":"switch-04"})',
        '',
        'tools_history[1]{id,name,output}:',
        '  call_01,kubectl_logs,"INCIDENT_ROOT_CAUSE = vlan-leak-switch-04 [x18]"',
      ],
    },
  ],
  // Section 3: Benchmarks Reais & Impacto no MiniMax-M3
  [
    {
      language: 'text',
      content: [
        '# Ensaio real contra MiniMax-M3 (81 msgs / 40 turnos ReAct-like)',
        'X-Tokens-Original:  33.789',
        'X-Tokens-TOON:       8.118  (-76,0% tokens de entrada)',
        '',
        '# Estresse NIaH (484 msgs / 96.658 tokens)',
        'Compressão:         -91,3%  |  TTFT: 5,19s -> 0,94s (~5,5x mais rápido)',
        '',
        '# Benchmarks internos (x86_64, odin run bench -o:speed)',
        'Ciclo típico (16 msgs / 32 KB, cold):        p50 0,38 ms  (86 MB/s)',
        'Pesado incremental (100 msgs / 200 KB):      p50 0,45 ms  (< 1 ms)',
        'Atualização pós-[DONE] (2 KB):               p50 17,0 us  (< 20 us)',
        'Filtro determinístico (log de teste 18 KB):  7.319 -> 77 tok (-98,9%) em 79 us',
      ],
    },
  ],
  // Section 4: KV Prompt Caching & Eval Ponta a Ponta no MiniMax-M3
  [
    {
      language: 'text',
      content: [
        '# Eval ao vivo no MiniMax-M3 (scripts/eval_e2e.py — budget 3000)',
        '# Bloco A: 8 tarefas reais com ruído (cargo test, pytest, git diff, k8s, tf, clippy)',
        'raw            | Pass@1: 8/8 (100%) | 35.006 tok        | TTFT 1.114 ms',
        'classic        | Pass@1: 8/8 (100%) |  9.392 tok (-73%) | TTFT   958 ms',
        'cache_friendly | Pass@1: 8/8 (100%) |  9.269 tok (-74%) | TTFT   793 ms',
        '',
        '# Bloco B: Sessão ReAct 10 turnos (KV Cache REAL da API + Multi-Hop PT<->EN)',
        'Mode           | Multi-Hop | Prompt Tok | KV Hit% | Peak Tok | Eff.Cost (0.1x KV)',
        'raw            | 5/5       |    227.262 |   81.3% |   42.236 | 61.028 (ref)',
        'classic        | 5/5       |     29.560 |    9.6% |    3.597 | 27.015 (-55.7%)',
        'cache_friendly | 5/5       |     27.142 |   67.7% |    3.404 | 10.613 (-82.6%)',
      ],
    },
  ],
  // Section 5: Plugando em Hermes, OpenClaw, pi.dev e Claude Code
  [
    {
      language: 'sh',
      content: [
        '# 1. Compilar o binário estático único',
        'odin build . -out:context-engine -o:speed',
        '',
        '# 2. Subir o proxy concorrente em modo agent (cache-friendly ligado por padrão)',
        './context-engine serve -mode agent -cache-friendly -port 8080 -budget 12000 \\',
        '  -upstream https://api.minimax.io/v1/chat/completions -tee-dir /tmp/ce-tee',
        '',
        '# 3. Gerar integrações prontas ou rodar o eval ponta a ponta',
        './context-engine init -target hermes -model MiniMax-M3',
        './context-engine init -target pi -model MiniMax-M3',
        './context-engine init -target openclaw -model MiniMax-M3',
        './context-engine run -stats -- cargo test',
        './context-engine gain -daily -history',
      ],
    },
  ],
  // Section 6: Lições, Trade-offs & Open Source
  [],
]
