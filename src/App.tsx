import { useRef, useState } from 'react'
import { AudioLines, AudioWaveform, ArrowRight, Check, ChevronDown, CircleHelp, Clock3, CloudUpload, FileAudio, FileMusic, Guitar, Headphones, Music2, Piano, Play, Plus, Search, Settings2, ShieldCheck, Sparkles, Upload, WandSparkles, X } from 'lucide-react'

type InstrumentGroup = { title: string; items: string[] }
const groups: InstrumentGroup[] = [
  { title: 'Cordas', items: ['Violão', 'Guitarra', 'Baixo', 'Violino', 'Viola', 'Violoncelo'] },
  { title: 'Sopros', items: ['Trompete', 'Trombone', 'Saxofone', 'Flauta', 'Clarinete', 'Tuba'] },
  { title: 'Teclas e voz', items: ['Piano', 'Teclado', 'Órgão', 'Voz'] },
  { title: 'Percussão', items: ['Bateria', 'Caixa', 'Marimba', 'Tímpanos'] },
]

export default function App() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [selected, setSelected] = useState<string[]>(['Trompete'])
  const [mode, setMode] = useState<'transcrever' | 'arranjar'>('transcrever')
  const [dragging, setDragging] = useState(false)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')

  const acceptFile = (candidate?: File) => {
    if (!candidate) return
    if (!candidate.type.startsWith('audio/') && !/\.(mp3|wav|m4a|flac|ogg|aac)$/i.test(candidate.name)) {
      setNotice('Selecione um arquivo de áudio (MP3, WAV, M4A, FLAC ou OGG).')
      return
    }
    setFile(candidate)
    setNotice('')
  }

  const toggleInstrument = (name: string) => setSelected(current =>
    current.includes(name) ? current.filter(item => item !== name) : [...current, name]
  )

  const startAnalysis = () => {
    if (!file) { setNotice('Adicione um arquivo de áudio para continuar.'); return }
    if (mode === 'arranjar' && selected.length === 0) { setNotice('Escolha pelo menos um instrumento para o arranjo.'); return }
    setNotice('Interface pronta. A próxima etapa será conectar o processamento de áudio e a geração de partituras.')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Partitura AI início">
          <span className="brand-mark"><AudioWaveform size={22} strokeWidth={2.2} /></span>
          <span>partitura<span className="brand-ai">.ai</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          <a className="nav-item active" href="#nova"><Plus size={17} /> Nova transcrição</a>
          <a className="nav-item" href="#biblioteca"><FileMusic size={17} /> Minha biblioteca <span className="nav-count">0</span></a>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-icon"><CircleHelp size={17}/></span><div><strong>Precisa de ajuda?</strong><p>Aprenda a transformar áudio em partitura.</p><a href="#como-funciona">Ver como funciona <ArrowRight size={13}/></a></div></div>
          <button className="profile-button"><span className="avatar">FM</span><span className="profile-copy"><strong>Meu espaço</strong><small>Plano inicial</small></span><Settings2 size={17}/></button>
        </div>
      </aside>

      <main className="main-content" id="nova">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Nova transcrição</strong></div><div className="top-actions"><span className="secure-label"><ShieldCheck size={15}/> Seus arquivos são privados</span><button className="icon-button" aria-label="Ajuda"><CircleHelp size={19}/></button></div></header>
        <div className="content-wrap">
          <section className="intro">
            <div className="eyebrow"><Sparkles size={14}/> SEU ESTÚDIO MUSICAL COM IA</div>
            <h1>Sua música merece<br/><span>virar partitura.</span></h1>
            <p>Envie um áudio, escolha o que deseja extrair e deixe a inteligência musical fazer o primeiro rascunho. Você no controle de cada nota.</p>
          </section>

          <section className="step-section">
            <div className="section-heading"><div className="step-number">01</div><div><h2>Adicione sua música</h2><p>Comece com um arquivo de áudio do seu dispositivo.</p></div></div>
            <div className={`upload-zone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
              onDragOver={event => { event.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={event => { event.preventDefault(); setDragging(false); acceptFile(event.dataTransfer.files[0]) }}
              onClick={() => inputRef.current?.click()} role="button" tabIndex={0}
              onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click() }}>
              <input ref={inputRef} type="file" accept="audio/*,.mp3,.wav,.m4a,.flac,.ogg,.aac" hidden onChange={event => acceptFile(event.target.files?.[0])}/>
              {file ? <><span className="upload-icon success"><Check size={23}/></span><div className="upload-title">{file.name}</div><div className="upload-subtitle">{(file.size / (1024 * 1024)).toFixed(1)} MB · Arquivo adicionado</div><button className="remove-file" onClick={event => { event.stopPropagation(); setFile(null) }} aria-label="Remover arquivo"><X size={16}/></button></> :
                <><span className="upload-icon"><CloudUpload size={25}/></span><div className="upload-title">Arraste seu áudio até aqui</div><div className="upload-subtitle">ou <span className="browse-link">escolha um arquivo</span> no seu computador</div><div className="file-types"><span>MP3</span><span>WAV</span><span>M4A</span><span>FLAC</span><span>OGG</span><i>Até 50 MB</i></div></>}
            </div>
          </section>

          <section className="step-section">
            <div className="section-heading"><div className="step-number">02</div><div><h2>O que você quer criar?</h2><p>Escolha como a IA deve trabalhar com sua música.</p></div></div>
            <div className="mode-grid">
              <button className={`mode-card ${mode === 'transcrever' ? 'selected' : ''}`} onClick={() => setMode('transcrever')}><span className="mode-icon"><AudioLines size={21}/></span><span className="mode-copy"><strong>Transcrever o que já existe</strong><small>Identifique os instrumentos e transforme as partes tocadas em partituras.</small></span><span className="radio-dot">{mode === 'transcrever' && <span/>}</span></button>
              <button className={`mode-card ${mode === 'arranjar' ? 'selected' : ''}`} onClick={() => setMode('arranjar')}><span className="mode-icon violet"><WandSparkles size={21}/></span><span className="mode-copy"><strong>Criar um novo arranjo</strong><small>Gere partes para instrumentos escolhidos a partir da sua música.</small></span><span className="radio-dot">{mode === 'arranjar' && <span/>}</span></button>
            </div>
          </section>

          <section className="step-section instrument-section">
            <div className="section-heading"><div className="step-number">03</div><div><h2>Instrumentos do seu projeto</h2><p>{mode === 'transcrever' ? 'Indique quais instrumentos deseja priorizar na transcrição.' : 'Selecione os instrumentos que farão parte do novo arranjo.'}</p></div></div>
            <div className="instrument-toolbar"><div className="selection-count">{selected.length} selecionado{selected.length === 1 ? '' : 's'}</div><label className="search-box"><Search size={15}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar instrumento"/></label></div>
            <div className="instrument-groups">{groups.map(group => {
              const items = group.items.filter(item => item.toLowerCase().includes(search.toLowerCase()))
              if (!items.length) return null
              return <div className="instrument-group" key={group.title}><h3>{group.title}</h3><div className="instrument-options">{items.map(item => <button key={item} className={`instrument-chip ${selected.includes(item) ? 'chosen' : ''}`} onClick={() => toggleInstrument(item)}>{selected.includes(item) && <Check size={13}/ >}{item}</button>)}</div></div>
            })}</div>
          </section>

          <section className="output-card"><div className="output-icon"><FileMusic size={21}/></div><div className="output-copy"><strong>Partituras prontas para o seu fluxo de trabalho</strong><p>O projeto prevê exportação em PDF, MusicXML e MIDI, com edição das notas antes de finalizar.</p><div className="format-list"><span>PDF</span><span>MusicXML</span><span>MIDI</span></div></div><ChevronDown className="output-chevron" size={18}/></section>
          {notice && <div className={`notice ${notice.startsWith('Interface') ? 'info' : ''}`} role="status">{notice}</div>}
          <div className="submit-row"><span><ShieldCheck size={15}/> Você poderá revisar tudo antes de exportar.</span><button className="primary-button" onClick={startAnalysis}>Começar análise <ArrowRight size={17}/></button></div>
          <footer><span>© 2026 Partitura AI</span><span>Feito para quem vive música <Music2 size={13}/></span></footer>
        </div>
      </main>
    </div>
  )
}