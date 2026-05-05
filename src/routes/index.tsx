import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: MicrobiomeWebsite,
})

// ─── Tooltip component ───────────────────────────────────────────────────────
const terms: Record<string, string> = {
  PRRs: 'Pattern Recognition Receptors — receptores imunes inatos que detetam padrões moleculares conservados de microrganismos (PAMPs) e desencadeiam respostas imunes.',
  TLR4: 'Toll-like Receptor 4 — reconhece lipopolissacarídeo (LPS) de bactérias Gram-negativas; ativa NF-κB e produção de citocinas pró-inflamatórias.',
  NOD2: 'Nucleotide-binding Oligomerization Domain 2 — receptor intracelular que reconhece muramil dipéptido (MDP) de peptidoglicano bacteriano; associado a Doença de Crohn.',
  SCFAs: 'Short-Chain Fatty Acids (Ácidos Gordos de Cadeia Curta) — metabolitos microbianos como butirato, propionato e acetato, produzidos pela fermentação de fibra dietética.',
  GALT: 'Gut-Associated Lymphoid Tissue — tecido linfoide associado ao intestino; interface primária entre microbiota e sistema imune, incluindo Placas de Peyer e lâmina própria.',
  Treg: 'Linfócitos T Reguladores (Foxp3+) — suprimem respostas imunes excessivas através de IL-10 e TGF-β; essenciais para tolerância oral e homeostase imune.',
  Th17: 'Linfócitos T Helper 17 — produzem IL-17A, IL-17F e IL-22; papel pró-inflamatório na defesa mucosa, mas implicados em doenças autoimunes quando desregulados.',
  'NF-κB': 'Nuclear Factor kappa B — fator de transcrição central nas vias inflamatórias; ativado por TLRs e NODs, regula expressão de citocinas como IL-6, TNF-α e IL-12.',
  Disbiose: 'Alteração qualitativa e/ou quantitativa da composição da microbiota, com perda de diversidade e equilíbrio microbiano, associada a múltiplas patologias.',
  FMT: 'Fecal Microbiota Transplantation — transferência de microbiota fecal de um dador saudável para um recetor, com o objetivo de restaurar a composição microbiana.',
  'IL-10': 'Interleucina-10 — citocina anti-inflamatória produzida por Treg, macrófagos e células dendríticas; inibe produção de citocinas pró-inflamatórias.',
  'TNF-α': 'Tumor Necrosis Factor alpha — citocina pró-inflamatória produzida por macrófagos e células dendríticas; papel central na inflamação aguda e crónica.',
  'IL-6': 'Interleucina-6 — citocina pleiotrópica com funções pró e anti-inflamatórias; papel na diferenciação de Th17 e na fase aguda de inflamação.',
}

function Tooltip({ term, children }: { term: string; children?: React.ReactNode }) {
  const def = terms[term]
  if (!def) return <span className="font-medium">{children ?? term}</span>
  return (
    <span className="tooltip-wrapper">
      <span className="tooltip-term">{children ?? term}</span>
      <span className="tooltip-content">{def}</span>
    </span>
  )
}

// ─── Scroll animation hook ────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function FadeSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useFadeIn()
  return (
    <div ref={ref} className={`fade-in-section ${className}`}>
      {children}
    </div>
  )
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  id,
  number,
  title,
  children,
  bg = 'white',
}: {
  id: string
  number: number
  title: string
  children: React.ReactNode
  bg?: string
}) {
  const bgClass = bg === 'white' ? 'bg-white' : bg === 'gray' ? 'bg-slate-50' : 'bg-blue-50'
  return (
    <section id={id} className={`${bgClass} py-16 px-4`}>
      <div className="max-w-4xl mx-auto">
        <FadeSection>
          <div className="flex items-center mb-8">
            <span className="section-badge">{number}</span>
            <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Merriweather, serif' }}>
              {title}
            </h2>
          </div>
          {children}
        </FadeSection>
      </div>
    </section>
  )
}

// ─── Pathway Diagram ──────────────────────────────────────────────────────────
const pathwayNodes = [
  {
    id: 'microbiota',
    label: 'Microbiota',
    sublabel: '~3.8×10¹³ células',
    x: 60, y: 120, w: 130, h: 56,
    color: '#16a34a', textColor: 'white',
    detail: {
      title: 'Microbiota Intestinal',
      body: 'O microbioma intestinal humano compreende cerca de 3.8×10¹³ microrganismos, predominantemente bactérias dos filos Firmicutes e Bacteroidetes. A composição varia entre indivíduos (enterótipos) e ao longo do trato gastrointestinal. Os principais géneros comensais incluem Lactobacillus, Bifidobacterium, Faecalibacterium prausnitzii e Akkermansia muciniphila, cada um com papéis imunomoduladores específicos.',
    },
  },
  {
    id: 'pamps',
    label: 'PAMPs / DAMPs',
    sublabel: 'LPS, MDP, flagelina',
    x: 240, y: 60, w: 140, h: 56,
    color: '#7c3aed', textColor: 'white',
    detail: {
      title: 'PAMPs e DAMPs Microbianos',
      body: 'Pathogen-Associated Molecular Patterns (PAMPs) são estruturas moleculares conservadas nos microrganismos: lipopolissacarídeo (LPS, Gram-negativas), peptidoglicano, flagelina, ácidos lipoteicóicos e CpG DNA. Damage-Associated Molecular Patterns (DAMPs) são sinais de alarme endógenos libertados por células danificadas. Ambos ativam PRRs e desencadeiam cascatas inflamatórias.',
    },
  },
  {
    id: 'scfa',
    label: 'SCFAs',
    sublabel: 'Butirato, Propionato',
    x: 240, y: 180, w: 140, h: 56,
    color: '#0891b2', textColor: 'white',
    detail: {
      title: 'Short-Chain Fatty Acids (SCFAs)',
      body: 'Os SCFAs — butirato, propionato e acetato — são metabolitos produzidos pela fermentação bacteriana de fibra dietética (polissacarídeos não digeríveis). O butirato é o principal substrato energético dos colonócitos e inibe histona desacetilases (HDACs), promovendo expressão de genes anti-inflamatórios. Induz diferenciação de Treg via recetor GPR109a e inibe ativação de NF-κB. Propionato e acetato ativam recetores GPR41/GPR43, modulando respostas imunes sistémicas.',
    },
  },
  {
    id: 'prr',
    label: 'PRRs',
    sublabel: 'TLR4, TLR5, NOD2',
    x: 430, y: 60, w: 140, h: 56,
    color: '#b45309', textColor: 'white',
    detail: {
      title: 'Pattern Recognition Receptors (PRRs)',
      body: 'TLR4 reconhece LPS via complexo MD-2/CD14; ativa MyD88→NF-κB e TRIF→IRF3. TLR5 deteta flagelina. TLR9 reconhece CpG DNA. NOD1 e NOD2 são PRRs intracelulares: NOD2 reconhece muramil dipéptido (MDP) de peptidoglicano; mutações em NOD2 (CARD15) são os fatores de risco genético mais bem estabelecidos para Doença de Crohn (Hugot et al., 2001; Ogura et al., 2001).',
    },
  },
  {
    id: 'dc',
    label: 'Células Dendríticas',
    sublabel: 'Ativação e maturação',
    x: 430, y: 180, w: 140, h: 56,
    color: '#b45309', textColor: 'white',
    detail: {
      title: 'Ativação de Células Dendríticas',
      body: 'As células dendríticas (DCs) são APCs (Antigen Presenting Cells) críticas na interface microbiota–imunidade adaptativa. Na mucosa intestinal, DCs plasmocitoides produzem IFN-α; DCs convencionais (cDC1 e cDC2) regulam diferenciação de Th1/Th17 versus Treg. DCs tolerogénicas, induzidas por SCFAs e pela microbiota comensal, produzem IL-10 e TGF-β, promovendo tolerância. DCs inflamatórias produzem IL-12, IL-23 e IL-6, favorecendo imunidade efetora.',
    },
  },
  {
    id: 'nfkb',
    label: 'NF-κB / MAPK',
    sublabel: 'Cascata inflamatória',
    x: 620, y: 120, w: 140, h: 56,
    color: '#dc2626', textColor: 'white',
    detail: {
      title: 'Via NF-κB e MAPK',
      body: 'NF-κB (Nuclear Factor kappa B) é o fator de transcrição central na resposta inflamatória. Ativado por TLRs via MyD88 e por NOD2 via RIP2, transloca para o núcleo e promove transcrição de TNF-α, IL-6, IL-12, IL-8 e outras citocinas. As vias MAPK (ERK, JNK, p38) ativam AP-1, outro regulador da inflamação. SCFAs inibem IKK, suprimindo NF-κB e reduzindo inflamação — mecanismo central pelo qual butirato é anti-inflamatório.',
    },
  },
  {
    id: 'cytokines',
    label: 'Citocinas',
    sublabel: 'IL-6, TNF-α, IL-10, IL-12',
    x: 810, y: 60, w: 140, h: 56,
    color: '#dc2626', textColor: 'white',
    detail: {
      title: 'Perfil de Citocinas',
      body: 'IL-6: pleitrópica; com TGF-β promove Th17; sozinha promove Tfh. TNF-α: pró-inflamatória; induz apoptose, ativa endotélio; alvo terapêutico em DII. IL-10: anti-inflamatória; produzida por Treg, DCs tolerogénicas e macrófagos M2; inibe IL-12, TNF-α e IL-6. IL-12/IL-23: promovem Th1 e Th17 respetivamente; IL-23 é essencial para manutenção de Th17 patogénicas. IL-17A: pró-inflamatória na mucosa; recruta neutrófilos e induz defensinas.',
    },
  },
  {
    id: 'treg',
    label: 'Treg (Foxp3+)',
    sublabel: 'Tolerância, IL-10, TGF-β',
    x: 810, y: 180, w: 140, h: 56,
    color: '#0891b2', textColor: 'white',
    detail: {
      title: 'Linfócitos T Reguladores (Treg)',
      body: 'Treg Foxp3+ são induzidas no intestino por SCFAs (especialmente butirato e propionato via HDAC), TGF-β e ácido retinoico (vitamina A). Suprimem respostas imunes via: (1) IL-10 e TGF-β; (2) consumo de IL-2 (CD25 elevado); (3) granzimas/perforina; (4) CTLA-4 (inibe coestimulação de DCs). Estudos em ratos germ-free demonstram severa deficiência de Treg intestinais, restaurada por colonização com Clostridiales do grupo IV e XIV (Atarashi et al., Science 2011).',
    },
  },
  {
    id: 'th17',
    label: 'Th17 (RORγt+)',
    sublabel: 'IL-17A, defesa vs. autoimunidade',
    x: 810, y: 300, w: 140, h: 56,
    color: '#7c3aed', textColor: 'white',
    detail: {
      title: 'Linfócitos Th17',
      body: 'Th17 diferenciam-se na presença de IL-6 + TGF-β (indução) e são mantidas por IL-23 (expansão/patogenicidade). Produzem IL-17A, IL-17F e IL-22. Na homeostase intestinal, IL-22 induz produção de peptídeos antimicrobianos (defensinas, RegIIIγ) pelos enterócitos, fortalecendo a barreira mucosa. Segmented Filamentous Bacteria (SFB) induzem Th17 intestinais em ratinhos (Ivanov et al., Cell 2009). Em disbiose, Th17 patogénicas promovem autoimunidade sistémica.',
    },
  },
]

const pathwayArrows = [
  { from: 'microbiota', to: 'pamps', label: 'PAMPs' },
  { from: 'microbiota', to: 'scfa', label: 'metabolitos' },
  { from: 'pamps', to: 'prr', label: '' },
  { from: 'scfa', to: 'dc', label: '' },
  { from: 'prr', to: 'nfkb', label: '' },
  { from: 'dc', to: 'nfkb', label: '' },
  { from: 'nfkb', to: 'cytokines', label: '' },
  { from: 'nfkb', to: 'treg', label: '' },
  { from: 'cytokines', to: 'th17', label: 'IL-6+IL-23' },
  { from: 'treg', to: 'th17', label: 'supressão' },
]

function getNodeCenter(id: string) {
  const n = pathwayNodes.find((n) => n.id === id)!
  return { x: n.x + n.w / 2, y: n.y + n.h / 2 }
}

function PathwayDiagram() {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const active = pathwayNodes.find((n) => n.id === activeNode)

  return (
    <div className="mt-8">
      <p className="text-sm text-slate-500 mb-3 italic text-center">
        Clique em cada nó para obter explicação científica detalhada
      </p>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 1000 380"
          className="w-full"
          style={{ minWidth: 600, fontFamily: 'Inter, sans-serif' }}
        >
          {/* Arrows */}
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="#94a3b8" />
            </marker>
          </defs>
          {pathwayArrows.map((a, i) => {
            const from = getNodeCenter(a.from)
            const to = getNodeCenter(a.to)
            const mx = (from.x + to.x) / 2
            const my = (from.y + to.y) / 2
            return (
              <g key={i}>
                <line
                  x1={from.x} y1={from.y}
                  x2={to.x} y2={to.y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow)"
                  strokeDasharray={a.label === 'supressão' ? '5,3' : undefined}
                />
                {a.label && (
                  <text x={mx} y={my - 5} textAnchor="middle" fontSize="10" fill="#64748b">{a.label}</text>
                )}
              </g>
            )
          })}
          {/* Nodes */}
          {pathwayNodes.map((node) => (
            <g
              key={node.id}
              className="pathway-node"
              onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={node.x} y={node.y}
                width={node.w} height={node.h}
                rx={10}
                fill={node.color}
                stroke={activeNode === node.id ? '#f59e0b' : 'transparent'}
                strokeWidth={activeNode === node.id ? 3 : 0}
                opacity={activeNode && activeNode !== node.id ? 0.6 : 1}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 20}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={node.textColor}
              >
                {node.label}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + 36}
                textAnchor="middle"
                fontSize="9.5"
                fill={node.textColor}
                opacity={0.85}
              >
                {node.sublabel}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {active && (
        <div className="mt-4 p-5 bg-slate-900 rounded-xl text-white border-l-4 border-amber-400 transition-all">
          <h4 className="font-bold text-amber-300 mb-2 text-base">{active.detail.title}</h4>
          <p className="text-slate-200 text-sm leading-relaxed">{active.detail.body}</p>
        </div>
      )}
    </div>
  )
}

// ─── Microbiome Composition Explorer ─────────────────────────────────────────
const microbiomeData = {
  healthy: {
    label: 'Microbiota Saudável',
    color: '#16a34a',
    groups: [
      { name: 'Firmicutes', value: 51, detail: 'Dominante em indivíduos saudáveis; inclui Lactobacillus, Clostridium, Faecalibacterium prausnitzii (potente anti-inflamatório).' },
      { name: 'Bacteroidetes', value: 42, detail: 'Segundo filo mais abundante; inclui Bacteroides thetaiotaomicron, importante para metabolismo de polissacarídeos.' },
      { name: 'Actinobacteria', value: 4, detail: 'Inclui Bifidobacterium; produtores de ácido láctico e importantes em saúde infantil.' },
      { name: 'Proteobacteria', value: 2, detail: 'Presente em baixas concentrações; inclui E. coli e outros Gram-negativos.' },
      { name: 'Outros', value: 1, detail: 'Verrucomicrobia (Akkermansia muciniphila), Fusobacteria, Spirochaetes.' },
    ],
    diversity: { label: 'Índice Shannon', value: '3.8–4.2', bar: 85 },
    butyrate: { label: 'Butirato luminal', value: '~70 mM', bar: 75 },
    permeability: { label: 'Permeabilidade intestinal', value: 'Baixa', bar: 20 },
  },
  dysbiosis: {
    label: 'Disbiose (DII/Obesidade)',
    color: '#dc2626',
    groups: [
      { name: 'Firmicutes', value: 28, detail: 'Redução acentuada de F. prausnitzii e Lachnospiraceae; perda de produtores de butirato.' },
      { name: 'Bacteroidetes', value: 30, detail: 'Variável; em DII pode observar-se redução relativa e alterações específicas de espécies.' },
      { name: 'Actinobacteria', value: 5, detail: 'Relativamente preservada, mas variável conforme etiologia.' },
      { name: 'Proteobacteria', value: 33, detail: 'Expansão marcada — "Proteobacteria bloom"; indicador de disbiose e inflamação mucosa.' },
      { name: 'Outros', value: 4, detail: 'Redução de Akkermansia muciniphila; associada a aumento de permeabilidade intestinal.' },
    ],
    diversity: { label: 'Índice Shannon', value: '2.1–2.8', bar: 40 },
    butyrate: { label: 'Butirato luminal', value: '~20 mM', bar: 22 },
    permeability: { label: 'Permeabilidade intestinal', value: 'Elevada', bar: 80 },
  },
}

const phyla_colors: Record<string, string> = {
  Firmicutes: '#16a34a',
  Bacteroidetes: '#0891b2',
  Actinobacteria: '#7c3aed',
  Proteobacteria: '#dc2626',
  Outros: '#94a3b8',
}

function MicrobiomeExplorer() {
  const [condition, setCondition] = useState<'healthy' | 'dysbiosis'>('healthy')
  const [activeGroup, setActiveGroup] = useState<string | null>(null)
  const data = microbiomeData[condition]

  return (
    <div className="mt-6">
      <div className="flex gap-3 mb-6">
        {(['healthy', 'dysbiosis'] as const).map((c) => (
          <button
            key={c}
            onClick={() => { setCondition(c); setActiveGroup(null) }}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              condition === c
                ? c === 'healthy'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-red-600 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
            }`}
          >
            {microbiomeData[c].label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
        <h4 className="font-semibold text-slate-700 mb-4 text-sm uppercase tracking-wide">
          Composição Microbiana (%) — {data.label}
        </h4>
        <div className="space-y-3">
          {data.groups.map((g) => (
            <div key={g.name}>
              <div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => setActiveGroup(activeGroup === g.name ? null : g.name)}
              >
                <div className="w-28 text-xs font-medium text-slate-600 flex-shrink-0">{g.name}</div>
                <div className="flex-1 bg-slate-100 rounded-full h-5 overflow-hidden">
                  <div
                    className="micro-bar-fill h-full rounded-full flex items-center justify-end pr-2"
                    style={{
                      width: `${g.value}%`,
                      backgroundColor: phyla_colors[g.name] ?? '#94a3b8',
                      minWidth: 30,
                    }}
                  >
                    <span className="text-white text-xs font-bold">{g.value}%</span>
                  </div>
                </div>
                <span className="text-xs text-blue-500 group-hover:underline">ℹ</span>
              </div>
              {activeGroup === g.name && (
                <div className="ml-32 mt-1 p-3 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-200">
                  {g.detail}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4 grid grid-cols-3 gap-4">
          {[data.diversity, data.butyrate, data.permeability].map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-xs text-slate-500 mb-1">{m.label}</div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-1">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${m.bar}%`,
                    backgroundColor: m.bar > 60 ? (m.label.includes('Permea') ? '#dc2626' : '#16a34a') : (m.label.includes('Permea') ? '#16a34a' : '#dc2626'),
                  }}
                />
              </div>
              <div className="text-sm font-semibold text-slate-700">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────
const quizQuestions = [
  {
    q: 'Qual dos seguintes mecanismos explica melhor a forma como o butirato exerce efeito anti-inflamatório?',
    options: [
      'Ativa diretamente TLR4 nos enterócitos',
      'Inibe histona desacetilases (HDACs) e suprime NF-κB',
      'Promove diferenciação de Th17 via IL-23',
      'Aumenta a permeabilidade da barreira epitelial intestinal',
    ],
    correct: 1,
    explanation: 'O butirato inibe HDACs, modificando epigeneticamente a expressão génica em direção a um perfil anti-inflamatório. Também inibe IKK, bloqueando ativação de NF-κB. Adicionalmente, ativa GPR109a em células dendríticas, promovendo diferenciação de Treg (Smith et al., Science 2013; Furusawa et al., Nature 2013).',
  },
  {
    q: 'Mutações no gene NOD2/CARD15 estão associadas a qual das seguintes condições?',
    options: [
      'Colite ulcerosa grave',
      'Doença de Crohn ileocolónica',
      'Síndrome do intestino irritável (SII)',
      'Doença celíaca',
    ],
    correct: 1,
    explanation: 'Variantes de perda de função em NOD2 (Arg702Trp, Gly908Arg, Leu1007fsinsC) triplicam o risco de Doença de Crohn, especialmente com envolvimento ileal. NOD2 reconhece muramil dipéptido (MDP) de peptidoglicano bacteriano e, quando mutado, compromete a resposta antimicrobiana e altera a composição da microbiota intestinal (Hugot et al., Nature 2001; Ogura et al., Nature 2001).',
  },
  {
    q: 'Em que condição clínica o Transplante de Microbiota Fecal (FMT) demonstra evidência mais robusta de eficácia?',
    options: [
      'Doença de Crohn moderada a grave',
      'Síndrome metabólica',
      'Infeção recorrente por Clostridioides difficile',
      'Esclerose múltipla',
    ],
    correct: 2,
    explanation: 'FMT para infeção recorrente por C. difficile demonstra eficácia superior a 85–90% em múltiplos ensaios clínicos randomizados, incluindo uma meta-análise de Rokkas et al. (2021). Este é o único contexto com recomendação forte (grau A) em guidelines internacionais (IDSA, ESCMID). Para as restantes indicações, a evidência é ainda preliminar ou inconsistente.',
  },
  {
    q: 'Qual das seguintes afirmações sobre a tolerância oral está mais correta?',
    options: [
      'É mediada principalmente por anticorpos IgE específicos contra antigénios alimentares',
      'Depende exclusivamente de linfócitos B reguladores no baço',
      'Envolve indução de Treg e supressão de respostas efetoras via IL-10 e TGF-β',
      'É um fenómeno independente da microbiota intestinal',
    ],
    correct: 2,
    explanation: 'A tolerância oral é mediada pela indução de Treg Foxp3+ na lâmina própria e nos gânglios mesentéricos, sob influência de DCs tolerogénicas, ácido retinoico e TGF-β. IL-10 e TGF-β suprimem respostas efetoras. A microbiota é essencial: ratinhos germ-free têm tolerância oral gravemente comprometida (Curotto de Lafaille & Lafaille, Immunity 2009).',
  },
  {
    q: 'Qual é a limitação epistemológica mais crítica na interpretação de estudos de associação microbioma–doença?',
    options: [
      'Técnicas de sequenciação 16S rRNA são excessivamente sensíveis',
      'Dificuldade em distinguir correlação de causalidade, e em determinar se a disbiose precede ou resulta da doença',
      'Impossibilidade técnica de quantificar bactérias anaeróbias',
      'Ausência de diversidade de participantes nos estudos publicados',
    ],
    correct: 1,
    explanation: 'O principal desafio metodológico é a distinção causalidade vs. correlação. Estudos transversais identificam associações mas não estabelecem temporalidade. Modelos animais (ratos germ-free) permitem manipulação experimental, mas a sua translação para humanos é limitada por diferenças imunológicas e ambientais. Estudos prospetivos e intervencionais controlados (como FMT) são necessários para estabelecer causalidade (Shreiner et al., Current Opinion in Gastroenterology, 2015).',
  },
]

function Quiz() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const q = quizQuestions[current]
  const progress = ((current) / quizQuestions.length) * 100

  function handleSelect(idx: number) {
    if (selected !== null) return
    setSelected(idx)
    setShowExplanation(true)
    if (idx === q.correct) setScore((s) => s + 1)
  }

  function handleNext() {
    if (current + 1 >= quizQuestions.length) {
      setFinished(true)
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
      setShowExplanation(false)
    }
  }

  function handleReset() {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
    setShowExplanation(false)
  }

  const feedback =
    score === 5
      ? { label: 'Domínio Avançado', desc: 'Excelente compreensão dos mecanismos moleculares e limitações epistemológicas.', color: '#16a34a' }
      : score >= 3
      ? { label: 'Compreensão Sólida', desc: 'Boa base conceptual. Reveja os mecanismos em que errou para aprofundamento.', color: '#0891b2' }
      : { label: 'Necessita Revisão', desc: 'Recomenda-se releitura das secções de mecanismos moleculares e evidência clínica.', color: '#dc2626' }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
      {!finished ? (
        <>
          {/* Progress */}
          <div className="mb-5">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Pergunta {current + 1} de {quizQuestions.length}</span>
              <span>Pontuação: {score}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <p className="font-semibold text-slate-800 mb-4 leading-snug">{q.q}</p>

          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`quiz-option ${
                  selected === null
                    ? ''
                    : i === q.correct
                    ? 'correct'
                    : selected === i
                    ? 'incorrect'
                    : 'opacity-50'
                }`}
              >
                <span className="font-medium text-slate-500 mr-2">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>

          {showExplanation && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs font-bold text-blue-700 mb-1 uppercase tracking-wide">Explicação científica</p>
              <p className="text-sm text-blue-900 leading-relaxed">{q.explanation}</p>
            </div>
          )}

          {selected !== null && (
            <button
              onClick={handleNext}
              className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              {current + 1 >= quizQuestions.length ? 'Ver resultado' : 'Próxima pergunta →'}
            </button>
          )}
        </>
      ) : (
        <div className="text-center py-4">
          <div className="text-5xl font-bold mb-2" style={{ color: feedback.color }}>
            {score}/{quizQuestions.length}
          </div>
          <div className="text-lg font-semibold mb-1" style={{ color: feedback.color }}>{feedback.label}</div>
          <p className="text-slate-600 text-sm mb-5">{feedback.desc}</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleReset}
              className="px-5 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Repetir Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Critical Thinking Section ────────────────────────────────────────────────
const ctStatements = [
  {
    statement: '"A microbiota controla o sistema imunitário."',
    explanation:
      'Esta afirmação é uma simplificação excessiva. A microbiota influencia significativamente o sistema imunitário — estudos em modelos germ-free demonstram defeitos imunológicos profundos na ausência de microbiota. No entanto, "controlar" implica uma relação unidirecional e determinista que a evidência não suporta. A relação é bidirecional: o sistema imune também molda a composição microbiana (selective pressure via IgA, antimicrobial peptides). Além disso, a genética do hospedeiro, o ambiente, a dieta e fatores epigenéticos são codeterminantes críticos da resposta imune. Uma formulação mais rigorosa seria: "A microbiota é um modulador significativo, mas não exclusivo, da homeostase imune."',
    verdict: 'Parcialmente verdadeiro',
    color: '#b45309',
  },
  {
    statement: '"Disbiose causa doenças autoimunes."',
    explanation:
      'A associação entre disbiose e doenças autoimunes (diabetes tipo 1, esclerose múltipla, artrite reumatoide, lúpus) é replicada em múltiplos estudos. Contudo, estabelecer causalidade é metodologicamente desafiante. A maioria dos estudos são transversais, impossibilitando determinar se a disbiose precede ou resulta da patologia. Estudos em modelos animais (ratos NOD, EAE) demonstram causalidade experimental, mas a translaçabilidade para humanos é incerta. Fatores de confundimento (dieta, antibióticos, genética HLA) raramente são completamente controlados. A hipótese mais defensável é que a disbiose pode ser um fator contribuinte em indivíduos geneticamente predispostos, não uma causa suficiente.',
    verdict: 'Correlação ≠ Causalidade',
    color: '#dc2626',
  },
  {
    statement: '"FMT é uma terapia promissora para múltiplas doenças."',
    explanation:
      'FMT demonstra eficácia robusta e bem estabelecida para infeção recorrente por C. difficile (evidência grau A). Para outras indicações, os dados são preliminares e frequentemente inconsistentes: em DII, ensaios randomizados mostram eficácia variável (19–32% de remissão em colite ulcerosa, inferior a biologics disponíveis). Para doenças metabólicas e autoimunes, os dados são esparsos e baseados em pequenas amostras. Adicionalmente, FMT acarreta riscos reais: transmissão de agentes infecciosos (incluindo ESBL produtores e SARS-CoV-2), com mortes documentadas em imunocomprometidos (FDA Safety Communication 2019–2020). Uma análise crítica impõe que o entusiasmo clínico seja calibrado pela qualidade da evidência disponível.',
    verdict: 'Evidência diferenciada por indicação',
    color: '#0891b2',
  },
]

function CriticalThinking() {
  const [revealed, setRevealed] = useState<Record<number, 'agree' | 'disagree' | null>>({})

  return (
    <div className="space-y-5">
      {ctStatements.map((s, i) => (
        <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100">
            <p className="font-semibold text-slate-800 text-base italic">{s.statement}</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wide">
              Análise de pensamento crítico — afirmação {i + 1} de {ctStatements.length}
            </p>
          </div>
          {!revealed[i] ? (
            <div className="p-4 flex gap-3">
              <button
                onClick={() => setRevealed((r) => ({ ...r, [i]: 'agree' }))}
                className="ct-button px-4 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700 font-semibold text-sm hover:bg-green-100"
              >
                ✓ Concordo
              </button>
              <button
                onClick={() => setRevealed((r) => ({ ...r, [i]: 'disagree' }))}
                className="ct-button px-4 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 font-semibold text-sm hover:bg-red-100"
              >
                ✗ Discordo
              </button>
            </div>
          ) : (
            <div className="p-5">
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                style={{ backgroundColor: s.color }}
              >
                {s.verdict}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{s.explanation}</p>
              <button
                onClick={() => setRevealed((r) => ({ ...r, [i]: null }))}
                className="mt-3 text-xs text-slate-400 hover:text-slate-600 underline"
              >
                Voltar
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const navItems = [
  { id: 'intro', label: 'Introdução' },
  { id: 'mechanisms', label: 'Mecanismos' },
  { id: 'galt', label: 'GALT' },
  { id: 'tolerance', label: 'Tolerância' },
  { id: 'dysbiosis', label: 'Disbiose' },
  { id: 'ibd', label: 'DII' },
  { id: 'fmt', label: 'FMT' },
  { id: 'references', label: 'Referências' },
  { id: 'conclusion', label: 'Conclusão' },
  { id: 'quiz', label: 'Quiz' },
]

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MicrobiomeWebsite() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fa' }}>
      {/* Top nav */}
      <header
        className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm no-print"
        style={{ backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.95)' }}
      >
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex-shrink-0">
            <div className="text-xs font-semibold text-blue-700 uppercase tracking-widest">Imunologia · Microbioma</div>
            <div className="text-sm font-bold text-slate-800 leading-tight">Microbiota & Sistema Imunitário</div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-wrap">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link text-xs font-medium text-slate-600 px-3 py-1.5 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="lg:hidden text-slate-600 p-2"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pb-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left text-sm text-slate-700 py-2 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <div
        className="py-20 px-4 text-center"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f3460 100%)',
        }}
      >
        <FadeSection>
          <div className="max-w-4xl mx-auto">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-blue-200 border border-blue-400 mb-6 uppercase tracking-widest">
              Análise Científica Académica · 2024–2025
            </div>
            <h1
              className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Microbioma e Sistema Imunitário
            </h1>
            <p className="text-xl text-blue-200 font-light mb-4" style={{ fontFamily: 'Merriweather, serif', fontStyle: 'italic' }}>
              Até que ponto a microbiota controla a imunidade?
            </p>
            <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
              Análise crítica e baseada em evidência científica, dirigida a estudantes de medicina,
              ciências biomédicas e docentes universitários. Inclui mecanismos moleculares,
              patologia clínica e limitações epistemológicas da literatura atual.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {['Medicina', 'Ciências Biomédicas', 'Imunologia', 'Gastroenterologia'].map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs text-blue-200 border border-blue-600 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </FadeSection>
      </div>

      {/* SECTION 1: Introduction */}
      <Section id="intro" number={1} title="Introdução: Microbiota, Microbioma e Homeostase Imunitária" bg="white">
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-blue-50 border border-blue-100">
              <h3 className="font-bold text-blue-800 mb-2 text-sm uppercase tracking-wide">Microbiota</h3>
              <p className="text-sm">
                Conjunto de microrganismos vivos — bactérias, vírus, fungos, arqueas e protozoários — que habitam um determinado nicho ecológico do hospedeiro. No contexto intestinal, a microbiota inclui cerca de{' '}
                <strong>3,8 × 10¹³ células bacterianas</strong>, número semelhante ao de células somáticas humanas (Sender et al., <em>Cell</em>, 2016).
              </p>
            </div>
            <div className="p-5 rounded-xl bg-purple-50 border border-purple-100">
              <h3 className="font-bold text-purple-800 mb-2 text-sm uppercase tracking-wide">Microbioma</h3>
              <p className="text-sm">
                Designação mais abrangente que inclui a microbiota e a totalidade do seu material genético e produtos metabólicos. O microbioma intestinal humano codifica{' '}
                <strong>~150× mais genes</strong> do que o genoma humano (projeto MetaHIT; Qin et al., <em>Nature</em>, 2010), conferindo-lhe capacidades metabólicas únicas.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
            <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Dados Quantitativos Fundamentais</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { value: '~3,8×10¹³', label: 'Células bacterianas (intestino)', color: '#16a34a' },
                { value: '~1000', label: 'Espécies bacterianas identificadas', color: '#0891b2' },
                { value: '>5 milhões', label: 'Genes no microbioma', color: '#7c3aed' },
                { value: '1,5–2 kg', label: 'Massa da microbiota intestinal', color: '#b45309' },
              ].map((d) => (
                <div key={d.label} className="bg-white rounded-lg p-3 shadow-sm border border-slate-100">
                  <div className="text-lg font-bold mb-1" style={{ color: d.color }}>{d.value}</div>
                  <div className="text-xs text-slate-500 leading-tight">{d.label}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            A microbiota intestinal adulta é dominada pelos filos <strong>Firmicutes</strong> (~51%) e <strong>Bacteroidetes</strong> (~42%),
            com representação menor de Actinobacteria, Proteobacteria e Verrucomicrobia. Esta composição é influenciada por fatores
            genéticos do hospedeiro, modo de parto, tipo de aleitamento, exposição a antibióticos e dieta ao longo da vida
            (Rothschild et al., <em>Nature</em>, 2018).
          </p>
          <p className="text-sm leading-relaxed">
            A relevância imunológica da microbiota é evidenciada por estudos com animais{' '}
            <strong>germ-free</strong> (axénicos): estes apresentam sistema imune gravemente subdesenvolvido —
            hipocelularidade dos gânglios linfáticos mesentéricos, Placas de Peyer rudimentares, deficiência de IgA secretora
            e ausência de Treg intestinais — restaurado após colonização microbiana controlada (Round & Mazmanian,
            <em> Nature Reviews Immunology</em>, 2009).
          </p>

          <div className="p-4 border-l-4 border-blue-400 bg-blue-50 rounded-r-xl">
            <p className="text-sm text-blue-800 italic font-medium">
              "The intestinal microbiota is now considered an essential component of the immune system,
              functioning as a microbial 'organ' that co-evolved with the host immune apparatus."
            </p>
            <p className="text-xs text-blue-600 mt-1">— Mazmanian et al., <em>Cell</em>, 2005</p>
          </div>
        </div>
      </Section>

      {/* SECTION 2: Molecular Mechanisms */}
      <Section id="mechanisms" number={2} title="Mecanismos Moleculares da Interação Microbiota–Imunidade" bg="gray">
        <div className="space-y-6 text-slate-700">
          <p className="text-sm leading-relaxed">
            A comunicação entre microbiota e sistema imune ocorre através de múltiplas vias paralelas e interdependentes.
            O reconhecimento de padrões microbianos por{' '}
            <Tooltip term="PRRs" /> e a produção de{' '}
            <Tooltip term="SCFAs" /> são as duas vias centrais, com consequências opostas sobre a inflamação.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide text-amber-700">
                Via Inflamatória (PAMPs → PRRs)
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-amber-500 flex-shrink-0">▸</span>
                  <span><strong><Tooltip term="TLR4" />:</strong> LPS de Gram-negativos → MyD88 → <Tooltip term="NF-κB" /> → TNF-α, IL-6, IL-12</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 flex-shrink-0">▸</span>
                  <span><strong>TLR5:</strong> flagelina bacteriana → IL-8, IL-6 (recrutamento de neutrófilos)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 flex-shrink-0">▸</span>
                  <span><strong><Tooltip term="NOD2" />:</strong> MDP → RIP2 → NF-κB → defensinas, citocinas</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-500 flex-shrink-0">▸</span>
                  <span>Células dendríticas ativadas → apresentação antigénica → diferenciação Th1/Th17</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide text-blue-700">
                Via Anti-inflamatória (SCFAs → Regulação)
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-500 flex-shrink-0">▸</span>
                  <span><strong>Butirato:</strong> Inibição HDACs → epigenética anti-inflamatória; inibição IKK → ↓ NF-κB</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500 flex-shrink-0">▸</span>
                  <span><strong>GPR109a:</strong> Ativação por butirato em DCs → ↑ IL-10, ↑ TGF-β → Indução Treg</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500 flex-shrink-0">▸</span>
                  <span><strong>GPR41/GPR43:</strong> Ativados por propionato/acetato → modulação sistémica</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500 flex-shrink-0">▸</span>
                  <span>Foxp3 promoter acetylation → estabilização e expansão de Treg intestinais</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">
              Diferenciação de Linfócitos T: Equilíbrio Treg/Th17
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-lg bg-cyan-50 border border-cyan-100">
                <div className="font-bold text-cyan-700 mb-2"><Tooltip term="Treg" /> (Foxp3+) — Anti-inflamatório</div>
                <ul className="space-y-1 text-xs">
                  <li>• Induzidas por SCFAs, TGF-β, ácido retinoico</li>
                  <li>• Produzem IL-10, TGF-β, IL-35</li>
                  <li>• Suprimem respostas Th1, Th2, Th17</li>
                  <li>• Essenciais para tolerância oral e homeostase</li>
                  <li>• Bactérias indutoras: Clostridiales grupos IV, XIV, XVIII</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-purple-50 border border-purple-100">
                <div className="font-bold text-purple-700 mb-2"><Tooltip term="Th17" /> (RORγt+) — Pró-inflamatório</div>
                <ul className="space-y-1 text-xs">
                  <li>• Induzidos por IL-6 + TGF-β; mantidos por IL-23</li>
                  <li>• Produzem IL-17A, IL-17F, IL-22</li>
                  <li>• IL-22 → defensinas → defesa mucosa (homeostático)</li>
                  <li>• Em excesso: autoimunidade, inflamação patológica</li>
                  <li>• SFB (Segmented Filamentous Bacteria) como indutores-chave</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-4">
            <h3 className="text-amber-300 font-bold text-sm mb-3 uppercase tracking-wide">
              Diagrama Interativo: Via Molecular Microbiota → Resposta Imune
            </h3>
            <PathwayDiagram />
          </div>
        </div>
      </Section>

      {/* SECTION 3: GALT */}
      <Section id="galt" number={3} title="GALT — Gut-Associated Lymphoid Tissue" bg="white">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <p>
            O <Tooltip term="GALT" /> é o maior compartimento imune do organismo humano, contendo{' '}
            <strong>~70% das células imunes totais</strong>. Funciona como interface crítica entre o lúmen intestinal — com
            10¹³ microrganismos — e o sistema imune do hospedeiro, devendo simultaneamente tolerar comensais e eliminar patógenos.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Placas de Peyer',
                icon: '🔵',
                desc: 'Estruturas linfoides organizadas no íleo. Contêm folículos de células B (centros germinativos), zonas de células T interfoliculares e DCs subepiteliais. Locais de indução de IgA secretora (sIgA) e de apresentação antigénica para antígenos luminais.',
              },
              {
                title: 'Células M (Microfold)',
                icon: '🟣',
                desc: 'Células epiteliais especializadas que cobrem as Placas de Peyer. Capturam antigénios e microrganismos do lúmen por transcitose, entregando-os às DCs subepiteliais. Porta de entrada de patógenos como Salmonella, Yersinia e Listeria.',
              },
              {
                title: 'Células Dendríticas Mucosas',
                icon: '🟠',
                desc: 'DCs na lâmina própria estendem dendrites transepiteliais ao lúmen (via junctions tight), amostrando diretamente bactérias. DCs CX₃CR1+ são "guardiãs" de patógenos; DCs CD103+ são tolerogénicas, induzindo Treg via ácido retinoico e TGF-β.',
              },
            ].map((c) => (
              <div key={c.title} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2 text-sm">{c.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3 text-sm uppercase tracking-wide">
              IgA Secretora: Imunoglobulina da Interface Mucosa
            </h3>
            <p className="text-sm text-blue-900">
              O intestino produz diariamente <strong>3–5 gramas de IgA secretora (sIgA)</strong>, mais do que qualquer outra classe de imunoglobulina.
              A sIgA, produzida pelas células plasmáticas na lâmina própria, é transportada ao lúmen pela cadeia J e pelo receptor pIgR.
              Liga-se a bactérias comensais (coating) e patogénicas, limitando a sua adesão ao epitélio
              (<em>immune exclusion</em>). Adicionalmente, molda a composição da microbiota — bactérias altamente cobertas por IgA
              são potencialmente cariogénicas ou patobiontes (Kau et al., <em>Nature</em>, 2015).
              DCs CD103+ nos gânglios mesentéricos promovem switching para IgA via TGF-β, IL-5 e ácido retinoico.
            </p>
          </div>

          <div className="p-4 border-l-4 border-slate-400 bg-slate-50">
            <p className="text-sm font-semibold text-slate-700">Migração para Circulação Sistémica</p>
            <p className="text-sm text-slate-600 mt-1">
              Células imunes ativadas no GALT (IgA+ plasmablastos, células T de memória) adquirem integrinas de homing (α4β7, CCR9)
              que as dirigem de volta à mucosa intestinal ou para locais mucosais remotos (glândulas mamárias, aparelho respiratório superior).
              Este circuito <em>entero-mamário</em> e <em>entero-brônquico</em> explica como a imunização mucosa pode conferir
              proteção a distância — relevante para desenvolvimento de vacinas mucosais.
            </p>
          </div>
        </div>
      </Section>

      {/* SECTION 4: Oral Tolerance */}
      <Section id="tolerance" number={4} title="Tolerância Oral" bg="gray">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <p>
            A tolerância oral é definida como a supressão específica de respostas imunes humorais e celulares a antigénios
            administrados por via oral. É um mecanismo essencial para evitar reatividade imune a proteínas alimentares
            e à microbiota comensal, evitando alergias e autoimunidade intestinal.
          </p>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide">Mecanismos Celulares e Moleculares</h3>
            <div className="space-y-3">
              {[
                {
                  step: '1',
                  title: 'Captura e Apresentação Antigénica',
                  desc: 'DCs CD103+ na lâmina própria capturam antigénios luminais e migram para gânglios mesentéricos. Em ambiente homeostático (TGF-β, ácido retinoico), apresentam antigénios de forma tolerogénica.',
                  color: '#0891b2',
                },
                {
                  step: '2',
                  title: 'Indução de Treg Periférico',
                  desc: 'DCs tolerogénicas induzem conversão de células T CD4+ naïve em Treg Foxp3+ via TGF-β e ácido retinoico (vitamina A). Estas Treg adquirem integrinas de homing intestinal (α4β7) e retornam à lâmina própria.',
                  color: '#16a34a',
                },
                {
                  step: '3',
                  title: 'Supressão Ativa e Ignorância Clonal',
                  desc: 'Treg suprimem respostas efetoras via IL-10, TGF-β e CTLA-4. Em paralelo, doses elevadas de antigénio oral podem induzir anergia clonal (bloqueio de IL-2) ou deleção de células T efetoras.',
                  color: '#7c3aed',
                },
              ].map((m) => (
                <div key={m.step} className="flex gap-4 items-start">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: m.color }}
                  >
                    {m.step}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm mb-1">{m.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <h4 className="font-bold text-orange-800 mb-2 text-sm">Falha na Tolerância → Alergia Alimentar</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Disrupção precoce da microbiota (cesariana, antibióticos, dieta pobre em fibra) compromete o desenvolvimento de
                Treg intestinais e DCs tolerogénicas. A hipótese da higiene (Strachan, 1989) e a hipótese da microbiota (Bach,
                2002) propõem que a diminuição da exposição microbiana nas primeiras semanas de vida redireciona respostas Th2
                (IgE), promovendo sensibilização a alergénios. Meta-análises mostram que exposição a bacterias comensais
                diversas no período neonatal reduz risco de eczema e asma (Arrieta et al., <em>Science Translational Medicine</em>, 2015).
              </p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <h4 className="font-bold text-red-800 mb-2 text-sm">Falha na Tolerância → Autoimunidade</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Défice de Treg intestinais, associado a perda de diversidade microbiana, pode comprometer a tolerância a
                autoantígenos. Em DM tipo 1, alterações na microbiota precedem o desenvolvimento de autoanticorpos anti-ilhéus
                em crianças de alto risco genético (Vatanen et al., <em>Cell</em>, 2016). Em ratos NOD (modelo de DM1), a microbiota
                modula a incidência de diabetes: colonização com certas bactérias é protetora, enquanto disbiose
                acelera a destruição de células β.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* SECTION 5: Dysbiosis */}
      <Section id="dysbiosis" number={5} title="Disbiose" bg="white">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <p>
            <Tooltip term="Disbiose" /> designa um estado de desequilíbrio qualitativo e/ou quantitativo da microbiota,
            caracterizado por redução da diversidade microbiana, perda de espécies benéficas e expansão de taxas potencialmente
            patogénicas ou pró-inflamatórias.
          </p>

          <div className="grid md:grid-cols-3 gap-3">
            {[
              {
                title: 'Antibióticos',
                desc: 'Causam disrupção aguda e profunda: redução de >50% das espécies em 24h. Ciprofloxacina destrói preferencialmente Firmicutes produtores de butirato. Recuperação parcial em semanas, mas alterações podem persistir meses a anos (Dethlefsen & Relman, Science 2011).',
                icon: '💊',
                color: '#b45309',
              },
              {
                title: 'Dieta Ocidental',
                desc: 'Dieta pobre em fibra e rica em gordura/açúcar reduz produtores de SCFAs (Faecalibacterium, Roseburia) e aumenta Proteobacteria. Em apenas 3–4 dias de alteração dietética é possível observar mudanças significativas na composição (David et al., Nature 2014).',
                icon: '🍔',
                color: '#7c3aed',
              },
              {
                title: 'Infeções & Stress',
                desc: 'Infeções entéricas (Salmonella, C. difficile) causam disbiose pós-inflamatória. Stress crónico altera motilidade intestinal e secreção de mucina, modificando nicho disponível. Modo de parto (cesariana) associado a disbiose neonatal persistente.',
                icon: '🦠',
                color: '#dc2626',
              },
            ].map((c) => (
              <div key={c.title} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h4 className="font-bold text-slate-800 mb-2 text-sm" style={{ color: c.color }}>{c.title}</h4>
                <p className="text-xs text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide">
              Explorador de Composição Microbiana — Saudável vs. Disbiose
            </h3>
            <p className="text-xs text-slate-500 mb-2">
              Clique nos grupos para ver detalhes. Alterne entre condições para comparar.
            </p>
            <MicrobiomeExplorer />
          </div>

          <div className="p-4 border border-amber-200 bg-amber-50 rounded-xl">
            <h4 className="font-bold text-amber-800 mb-2 text-sm">Consequências Imunológicas da Disbiose</h4>
            <ul className="text-xs text-amber-900 space-y-1">
              <li>• <strong>Inflamação crónica de baixo grau:</strong> ↑ LPS circulante (endotoxémia metabólica), ↑ IL-6, ↑ TNF-α</li>
              <li>• <strong>Perda de barreira epitelial:</strong> ↓ expressão de claudinas e ocludinas → aumento de permeabilidade ("leaky gut")</li>
              <li>• <strong>Défice de SCFAs:</strong> ↓ butirato → ↓ Treg → ↑ respostas inflamatórias sistémicas</li>
              <li>• <strong>Expansão de Proteobacteria:</strong> biomarker de disbiose; LPS de Gram-negativos ativa TLR4 → endotoxémia</li>
              <li>• <strong>Desequilíbrio Treg/Th17:</strong> favorecimento de perfil pró-inflamatório na mucosa e sistémico</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* SECTION 6: IBD */}
      <Section id="ibd" number={6} title="Doença Inflamatória Intestinal (DII)" bg="gray">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <p>
            A DII — englobando Doença de Crohn (DC) e Colite Ulcerosa (CU) — é o exemplo paradigmático de patologia
            imuno-mediada em que a disbiose tem papel central, embora a natureza exata da relação causal permaneça
            objeto de investigação ativa.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-3 text-sm">Doença de Crohn</h3>
              <ul className="space-y-1 text-xs text-slate-700">
                <li>• Inflamação transmural, qualquer segmento GI (frequente: íleon terminal)</li>
                <li>• ↑ Enterobacteriaceae (AIEC: Adherent-Invasive <em>E. coli</em>)</li>
                <li>• ↓ <em>Faecalibacterium prausnitzii</em> (anti-inflamatório; ↓ NF-κB)</li>
                <li>• Mutações NOD2 → défice de resposta antimicrobiana ileítica</li>
                <li>• Padrão imune: ↑ Th1 (IFN-γ) + ↑ Th17 (IL-17, IL-22)</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-3 text-sm">Colite Ulcerosa</h3>
              <ul className="space-y-1 text-xs text-slate-700">
                <li>• Inflamação mucosa/submucosa, recto → cólon</li>
                <li>• ↓ Diversidade microbiana global; ↓ Bacteroidetes</li>
                <li>• Deficiência de mucina (MUC2) → adesão bacteriana ao epitélio</li>
                <li>• ↓ sIgA → menor exclusão imune luminal</li>
                <li>• Padrão imune: ↑ Th2 (IL-5, IL-13) + ↑ IL-17 (em formas graves)</li>
              </ul>
            </div>
          </div>

          <div className="p-5 border-l-4 border-red-400 bg-red-50 rounded-r-xl">
            <h3 className="font-bold text-red-800 mb-3 text-sm uppercase tracking-wide">
              ⚠ Análise Crítica: Correlação vs. Causalidade em DII
            </h3>
            <div className="space-y-2 text-xs text-red-900">
              <p>
                <strong>O problema fundamental:</strong> A grande maioria dos estudos que associam disbiose a DII são
                transversais ou de momento de diagnóstico — comparam pacientes com controlos no mesmo ponto temporal.
                É impossível, neste design, determinar se a disbiose <em>precede</em> e <em>causa</em> a inflamação, ou se
                resulta do ambiente inflamatório intestinal.
              </p>
              <p>
                <strong>Argumento causal (a favor):</strong> (1) Estudos em modelos animais (ratos IL-10 KO) demonstram que a
                microbiota é necessária para desenvolver colite experimental; (2) FMT melhora sintomas em subgrupo de CU;
                (3) Modificações dietéticas pré-doença alteram microbiota e risco.
              </p>
              <p>
                <strong>Argumento contracausal:</strong> (1) Inflamação intestinal per se altera pH, oxigenação e disponibilidade
                de substratos — favorecendo Proteobacteria sobre anaeróbios obrigados; (2) Terapêutica com
                corticoides/imunossupressores modifica microbiota; (3) Estudos prospetivos em populações de alto risco (familiares de
                doentes) não mostram, consistentemente, disbiose prévia ao início da DII.
              </p>
              <p>
                <strong>Conclusão crítica:</strong> A disbiose é provavelmente tanto consequência como amplificador da DII — um
                ciclo de feedback pró-inflamatório, não uma causa primária isolada. A heterogeneidade genética dos doentes
                (&gt;200 loci de suscetibilidade identificados) sublinha que a microbiota é um co-fator, não o único determinante.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* SECTION 7: FMT */}
      <Section id="fmt" number={7} title="Transplante de Microbiota Fecal (FMT)" bg="white">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <p>
            O <Tooltip term="FMT" /> consiste na transferência de material fecal processado — contendo microbiota,
            metabolitos e bacteriófagos — de um dador saudável e rigorosamente rastreado para um recetor, com o objetivo
            de restaurar um microbioma funcional.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">Procedimento Clínico</h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Rastreio rigoroso do dador (patogénios, resistências, virologia)',
                'Processamento: diluição, filtração, criopreservação',
                'Vias de administração: colonoscopia, enema, cápsulas orais, sonda nasojejunal',
                'Preparação do recetor: lavagem intestinal ± antibióticos',
              ].map((s) => (
                <div key={s} className="flex gap-2 items-start bg-white p-2 rounded border border-slate-100 flex-1 min-w-48">
                  <span className="text-slate-400">→</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="text-green-700 font-bold text-sm mb-2">✔ Evidência Forte</div>
              <div className="font-semibold text-slate-800 text-sm mb-1">Clostridioides difficile recorrente</div>
              <p className="text-xs text-slate-700">
                Taxa de cura: 85–92% vs. 20–30% com vancomicina (Bakken et al., <em>Clin Infect Dis</em>, 2011).
                Recomendação grau A em múltiplas guidelines internacionais. Mecanismo: restauração de Bacteroidetes
                e Lachnospiraceae que competem com <em>C. difficile</em> por nichos e produzem ácidos biliares secundários inibidores.
              </p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <div className="text-yellow-700 font-bold text-sm mb-2">❗ Evidência Limitada</div>
              <div className="font-semibold text-slate-800 text-sm mb-1">DII, Doenças Metabólicas</div>
              <p className="text-xs text-slate-700">
                Em CU: 3 RCTs mostram remissão em 19–32% vs. 9–5% em controlos. Inconsistência atribuída a
                variabilidade de dadores, protocolo e seleção de doentes. Síndrome metabólica: melhoria transitória
                em sensibilidade à insulina, não sustentada (Kootte et al., <em>Cell Metabolism</em>, 2017).
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-slate-600 font-bold text-sm mb-2">🔬 Experimental</div>
              <div className="font-semibold text-slate-800 text-sm mb-1">Autoimunidade, SNC</div>
              <p className="text-xs text-slate-700">
                Estudos preliminares (fases I/II) em esclerose múltipla, Parkinson, AVC. Dados pré-clínicos
                promissores em modelos de EAE (eixo gut-brain). Aguardam validação em ensaios controlados de maior
                dimensão e com endpoints clínicos primários robustos.
              </p>
            </div>
          </div>

          <div className="p-4 border-l-4 border-amber-400 bg-amber-50 rounded-r-xl">
            <h4 className="font-bold text-amber-800 mb-2 text-sm">⚠ Riscos e Limitações Críticas</h4>
            <ul className="text-xs text-amber-900 space-y-1">
              <li>• <strong>Transmissão infecciosa:</strong> Mortes documentadas por transmissão de <em>E. coli</em> ESBL (FDA Safety Alert 2019) e SARS-CoV-2 (2020)</li>
              <li>• <strong>Transferência de microbiota indesejada:</strong> Possibilidade de transmissão de traços fenotípicos (obesidade, comportamento) — evidência em modelos murinos</li>
              <li>• <strong>Variabilidade de dador:</strong> Existência de "super-dadores" sugere que o sucesso terapêutico depende criticamente da composição do dador</li>
              <li>• <strong>Falta de padronização:</strong> Protocolos heterogéneos impossibilitam meta-análises robustas</li>
              <li>• <strong>Conclusão:</strong> FMT não deve ser promovido como terapia universal; evidência forte apenas para <em>C. difficile</em>; para demais indicações, deve ser realizado apenas em contexto de ensaio clínico</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* SECTION 8: References */}
      <Section id="references" number={8} title="Estado da Arte — Referências Científicas Selecionadas" bg="gray">
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Seleção de referências primárias e de revisão de alto impacto (Nature, Cell, Lancet, Science),
            priorizando publicações dos últimos 10 anos. Formato: Vancouver.
          </p>

          <div className="space-y-3">
            {[
              {
                num: 1,
                authors: 'Sender R, Fuchs S, Milo R.',
                title: 'Revised estimates for the number of human and bacteria cells in the body.',
                journal: 'Cell.',
                year: '2016',
                vol: '164(3):337–340.',
                doi: 'doi:10.1016/j.cell.2016.01.013',
                tag: 'Dados quantitativos',
              },
              {
                num: 2,
                authors: 'Atarashi K, Tanoue T, Shima T, et al.',
                title: 'Induction of colonic regulatory T cells by indigenous Clostridium species.',
                journal: 'Science.',
                year: '2011',
                vol: '331(6015):337–341.',
                doi: 'doi:10.1126/science.1198469',
                tag: 'Treg & Microbiota',
              },
              {
                num: 3,
                authors: 'Furusawa Y, Obata Y, Fukuda S, et al.',
                title: 'Commensal microbe-derived butyrate induces the differentiation of colonic regulatory T cells.',
                journal: 'Nature.',
                year: '2013',
                vol: '504(7480):446–450.',
                doi: 'doi:10.1038/nature12721',
                tag: 'SCFAs & Treg',
              },
              {
                num: 4,
                authors: 'Ivanov II, Atarashi K, Manel N, et al.',
                title: 'Induction of intestinal Th17 cells by segmented filamentous bacteria.',
                journal: 'Cell.',
                year: '2009',
                vol: '139(3):485–498.',
                doi: 'doi:10.1016/j.cell.2009.09.033',
                tag: 'Th17 & SFB',
              },
              {
                num: 5,
                authors: 'Hugot JP, Chamaillard M, Zouali H, et al.',
                title: 'Association of NOD2 leucine-rich repeat variants with susceptibility to Crohn\'s disease.',
                journal: 'Nature.',
                year: '2001',
                vol: '411(6837):599–603.',
                doi: 'doi:10.1038/35079107',
                tag: 'NOD2 & Crohn',
              },
              {
                num: 6,
                authors: 'Qin J, Li R, Raes J, et al. (MetaHIT Consortium).',
                title: 'A human gut microbial gene catalogue established by metagenomic sequencing.',
                journal: 'Nature.',
                year: '2010',
                vol: '464(7285):59–65.',
                doi: 'doi:10.1038/nature08821',
                tag: 'Metagenómica',
              },
              {
                num: 7,
                authors: 'Vatanen T, Kostic AD, d\'Hennezel E, et al.',
                title: 'Variation in microbiome LPS immunogenicity contributes to autoimmunity in humans.',
                journal: 'Cell.',
                year: '2016',
                vol: '165(4):842–853.',
                doi: 'doi:10.1016/j.cell.2016.04.007',
                tag: 'DM1 & Microbiota',
              },
              {
                num: 8,
                authors: 'Paramsothy S, Kamm MA, Kaakoush NO, et al.',
                title: 'Multidonor intensive faecal microbiota transplantation for active ulcerative colitis: a randomised placebo-controlled trial.',
                journal: 'Lancet.',
                year: '2017',
                vol: '389(10075):1218–1228.',
                doi: 'doi:10.1016/S0140-6736(17)30182-4',
                tag: 'FMT & CU',
              },
              {
                num: 9,
                authors: 'Mazmanian SK, Liu CH, Tzianabos AO, Kasper DL.',
                title: 'An immunomodulatory molecule of symbiotic bacteria directs maturation of the host immune system.',
                journal: 'Cell.',
                year: '2005',
                vol: '122(1):107–118.',
                doi: 'doi:10.1016/j.cell.2005.05.007',
                tag: 'Imunomaturação',
              },
              {
                num: 10,
                authors: 'Arrieta MC, Stiemsma LT, Dimitriu PA, et al.',
                title: 'Early infancy microbial and metabolic alterations affect risk of childhood asthma.',
                journal: 'Science Translational Medicine.',
                year: '2015',
                vol: '7(307):307ra152.',
                doi: 'doi:10.1126/scitranslmed.aab2271',
                tag: 'Asma & Microbiota',
              },
              {
                num: 11,
                authors: 'Smith PM, Howitt MR, Panikov N, et al.',
                title: 'The microbial metabolites, short-chain fatty acids, regulate colonic Treg cell homeostasis.',
                journal: 'Science.',
                year: '2013',
                vol: '341(6145):569–573.',
                doi: 'doi:10.1126/science.1241165',
                tag: 'SCFAs & Homeostase',
              },
              {
                num: 12,
                authors: 'Rothschild D, Weissbrod O, Barkan E, et al.',
                title: 'Environment dominates over host genetics in shaping human gut microbiota.',
                journal: 'Nature.',
                year: '2018',
                vol: '555(7695):210–215.',
                doi: 'doi:10.1038/nature25973',
                tag: 'Genética vs. Ambiente',
              },
            ].map((ref) => (
              <div key={ref.num} className="flex gap-3 p-4 bg-white rounded-lg border border-slate-100 shadow-sm">
                <span className="text-slate-300 font-mono text-sm flex-shrink-0 w-6">{ref.num}.</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold">{ref.authors}</span>{' '}
                    <span className="italic">{ref.title}</span>{' '}
                    <span className="font-medium text-slate-600">{ref.journal}</span>{' '}
                    {ref.year};{ref.vol}{' '}
                    <span className="text-blue-600 text-xs">{ref.doi}</span>
                  </p>
                </div>
                <span className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 h-fit">
                  {ref.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SECTION 9: Conclusion */}
      <Section id="conclusion" number={9} title="Conclusão Crítica: Até que ponto a microbiota controla a imunidade?" bg="white">
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <div className="p-6 rounded-xl bg-slate-900 text-white">
            <h3
              className="text-xl font-bold mb-4 text-blue-300"
              style={{ fontFamily: 'Merriweather, serif', fontStyle: 'italic' }}
            >
              "Até que ponto a microbiota controla a imunidade?"
            </h3>
            <p className="text-slate-200 leading-relaxed">
              A evidência científica acumulada indica que a microbiota intestinal é um <strong className="text-blue-300">modulador significativo e indispensável</strong> da
              homeostase imune, mas não constitui o único determinante nem exerce um "controlo" no sentido causal e
              determinista do termo. Uma resposta académica rigorosa exige a seguinte distinção:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-green-50 border border-green-200 rounded-xl">
              <div className="font-bold text-green-700 mb-3 flex items-center gap-2">
                <span>✔</span> O que a evidência suporta
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>• A microbiota é <strong>necessária</strong> para o desenvolvimento normal do sistema imune (germ-free models)</li>
                <li>• Modula ativamente o equilíbrio Treg/Th17 via SCFAs, PRRs e interações com DCs</li>
                <li>• Influencia respostas imunes sistémicas (eixo gut-lung, gut-brain, gut-liver)</li>
                <li>• A sua disrupção (disbiose) é associada a múltiplas patologias imuno-mediadas</li>
                <li>• A sua restauração (FMT, probióticos) pode modular respostas imunes em contextos específicos</li>
              </ul>
            </div>
            <div className="p-5 bg-red-50 border border-red-200 rounded-xl">
              <div className="font-bold text-red-700 mb-3 flex items-center gap-2">
                <span>❗</span> O que a evidência não suporta
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>• A microbiota não é o único determinante da resposta imune — genética, epigenética, ambiente co-determinam</li>
                <li>• Correlação entre disbiose e doença ≠ causalidade demonstrada na maioria dos estudos humanos</li>
                <li>• A microbiota não é "controladora" da imunidade — a relação é bidirecional e complexa</li>
                <li>• Modificação da microbiota (FMT, probióticos) não resolve, per se, a maioria das patologias imunes</li>
                <li>• Heterogeneidade interindividual impede generalização simplista</li>
              </ul>
            </div>
          </div>

          <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl">
            <h4 className="font-bold text-blue-800 mb-3 text-sm">Modelo Integrativo: Determinantes da Homeostase Imune</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Microbiota', pct: '30–40%', desc: 'Influência estimada (variável)', color: '#16a34a' },
                { label: 'Genética do Hospedeiro', pct: '25–35%', desc: 'HLA, NOD2, ATG16L1', color: '#7c3aed' },
                { label: 'Ambiente / Dieta', pct: '20–30%', desc: 'Rothschild et al., Nature 2018', color: '#0891b2' },
                { label: 'Epigenética / Vida', pct: '10–20%', desc: 'Stress, sono, exercício', color: '#b45309' },
              ].map((d) => (
                <div key={d.label} className="text-center bg-white rounded-lg p-3 border border-slate-100 shadow-sm">
                  <div className="text-lg font-bold mb-1" style={{ color: d.color }}>{d.pct}</div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">{d.label}</div>
                  <div className="text-xs text-slate-400">{d.desc}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3 italic text-center">
              * Estimativas aproximadas e conceptuais; dependem da patologia e do outcome considerado
            </p>
          </div>

          <div className="p-4 border-l-4 border-blue-600 bg-slate-50">
            <p className="text-slate-700 leading-relaxed text-sm font-medium">
              Em síntese: a microbiota intestinal é um parceiro co-evolutivo do sistema imune humano, com capacidade
              de moldá-lo de forma substancial — particularmente nas fases críticas do desenvolvimento neonatal.
              Contudo, o conceito de "controlo" deve ser substituído pelo de <strong>co-regulação bidirecional</strong>,
              num sistema adaptativo complexo onde genética, ambiente e microbiota interagem de forma sinérgica.
              O entusiasmo pelo microbioma como "terapia universal" deve ser calibrado por rigor epistemológico
              e pela qualidade da evidência disponível.
            </p>
          </div>
        </div>
      </Section>

      {/* SECTION 10: Critical Thinking */}
      <Section id="critical" number={10} title="Pensamento Crítico — Análise de Afirmações" bg="gray">
        <p className="text-sm text-slate-600 mb-5">
          Selecione a sua posição antes de revelar a análise científica fundamentada.
          Esta secção desenvolve competências de avaliação crítica de literatura científica.
        </p>
        <CriticalThinking />
      </Section>

      {/* SECTION 11: Quiz */}
      <Section id="quiz" number={11} title="Quiz de Avaliação — Mecanismos e Evidência Clínica" bg="white">
        <p className="text-sm text-slate-600 mb-5">
          5 perguntas de escolha múltipla, com explicação científica detalhada após cada resposta.
          Nível: estudante de medicina / mestrado em ciências biomédicas.
        </p>
        <Quiz />
      </Section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="font-bold text-white text-lg mb-2" style={{ fontFamily: 'Merriweather, serif' }}>
            Microbioma e Sistema Imunitário
          </div>
          <p className="text-sm text-slate-400 mb-4">
            Recurso académico para estudantes de medicina e ciências biomédicas.
            Todo o conteúdo é baseado em evidência científica publicada em revistas peer-reviewed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-500 mt-6">
            <span>Conteúdo educacional — não constitui aconselhamento clínico</span>
            <span>·</span>
            <span>Referências: PubMed, Nature, Cell, Science, The Lancet</span>
            <span>·</span>
            <span>Atualizado: 2024–2025</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
