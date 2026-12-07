import { useState, useRef } from 'react'
import * as L from '../lib'
import { img, PHONE } from './data'

const { Button, IconButton, Badge, Card, Avatar, AvatarGroup, Icon, iconNames } = L

function ToastButtons() {
  const toast = L.useToast()
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => toast({ title: 'Mensagem enviada!', text: 'A clínica responde em minutos.', tone: 'ok' })}>Sucesso</Button>
      <Button variant="danger" onClick={() => toast('Algo deu errado', 'err')}>Erro</Button>
      <Button variant="soft" onClick={() => toast({ title: 'Últimas vagas', tone: 'warn' })}>Aviso</Button>
      <Button variant="outline" onClick={() => toast('Só avisando')}>Info</Button>
    </div>
  )
}

// Mini site fake pro AutoScroll (blocos simples, sem breakpoints)
function MiniSite({ narrow }) {
  return (
    <div className="text-ink">
      <div className="flex items-center justify-between bg-surface px-4 py-3"><b className="font-display">Alba</b><span className="h-2 w-10 rounded bg-line" /></div>
      <div className="relative h-56"><img src={img.exam} alt="" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-black/50" /><p className="absolute inset-x-4 bottom-6 font-display text-xl font-bold text-white">Marca o dentista que você tá adiando.</p></div>
      <div className={`grid gap-3 p-4 ${narrow ? '' : 'grid-cols-3'}`}>{[img.clinic, img.smile, img.doctor].map((s, i) => <div key={i} className="overflow-hidden rounded-xl bg-surface"><img src={s} alt="" className="h-24 w-full object-cover" /><div className="p-3"><p className="text-sm font-semibold">Tratamento {i + 1}</p><span className="mt-1 block h-2 w-2/3 rounded bg-line" /></div></div>)}</div>
      <div className="m-4 rounded-2xl bg-brand p-5 text-white"><p className="font-display font-bold">Bora marcar?</p><span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">Agendar</span></div>
      <div className="grid gap-2 p-4">{Array.from({ length: 4 }, (_, i) => <div key={i} className="h-10 rounded-xl border border-line bg-surface" />)}</div>
      <div className="h-24 bg-ink" />
    </div>
  )
}

// Cada item: id (url), nome, categoria, arquivo-fonte (pra aba Código), descrição e a demo
export const CATEGORIES = ['Base', 'Formulários', 'Navegação', 'Sobreposições', 'Conteúdo', 'Negócio', 'Movimento', 'Feedback', 'Seções', 'Hooks']

export const items = [
  // ---------- BASE ----------
  { id: 'button', name: 'Button', cat: 'Base', file: 'Button', desc: 'Variações, tamanhos, ícone, carregando, link, botão de ícone e botões animados (passa o mouse ou usa Tab).', Demo: () => {
    const [loading, setLoading] = useState(false)
    return (
      <div className="grid gap-8">
        <div className="flex flex-wrap gap-3">{['solid', 'soft', 'outline', 'ghost', 'link', 'danger', 'wa'].map((v) => <Button key={v} variant={v}>{v}</Button>)}</div>
        <div className="flex flex-wrap items-center gap-3"><Button size="sm">Pequeno</Button><Button>Médio</Button><Button size="lg">Grande</Button></div>
        <div className="flex flex-wrap items-center gap-3">
          <Button icon="arrowRight">Com ícone</Button>
          <Button variant="wa" iconLeft="whatsapp">WhatsApp</Button>
          <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500) }}>Clica (loading)</Button>
          <Button disabled>Desabilitado</Button>
          <IconButton name="menu" label="Menu" /><IconButton name="close" label="Fechar" variant="outline" />
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-mute">Animados</p>
          <div className="flex flex-wrap items-center gap-4">
            <L.ShineButton>ShineButton</L.ShineButton>
            <L.FillButton>Fill da esquerda</L.FillButton>
            <L.FillButton from="bottom">Fill de baixo</L.FillButton>
            <L.FillButton from="center">Fill do centro</L.FillButton>
            <L.ArrowButton>Agendar agora</L.ArrowButton>
            <L.SwapButton hoverText="Bora! →">SwapButton</L.SwapButton>
            <L.MagneticButton>Ímã</L.MagneticButton>
            <L.GlowButton>GlowButton</L.GlowButton>
            <L.RevealArrowButton>Seta pela direita</L.RevealArrowButton>
          </div>
        </div>
        <Button full variant="soft">Largura total</Button>
      </div>
    )
  } },
  { id: 'badge', name: 'Badge', cat: 'Base', file: 'Badge', desc: 'Selinhos de status.', Demo: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Novo</Badge><Badge tone="ok" dot>Aberto agora</Badge><Badge tone="warn">Últimas vagas</Badge><Badge tone="err" dot>Fechado</Badge><Badge tone="neutral">Rascunho</Badge><Badge tone="solid">Destaque</Badge>
    </div>
  ) },
  { id: 'card', name: 'Card', cat: 'Base', file: 'Card', desc: 'Formato do card inteiro (1:1, 3:4, 4:5…), foto em cima, ao lado, de fundo com texto embaixo ou de fundo com texto num lado. Zoom suave na foto.', Demo: () => {
    const [layout, setLayout] = useState('stack'); const [shape, setShape] = useState('auto'); const [ratio, setRatio] = useState('4/3'); const [rev, setRev] = useState('não')
    const sh = shape === 'auto' ? undefined : shape
    const wide = layout === 'side' || layout === 'cover-side'
    const p = { layout, shape: sh, hover: true, reverse: rev === 'sim' }
    return (
      <div className="grid gap-6">
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <L.RadioGroup label="Layout" value={layout} onChange={setLayout} options={['stack', 'side', 'cover', 'cover-side']} />
          <L.RadioGroup label="Formato do card inteiro" value={shape} onChange={setShape} options={['auto', '1/1', '3/4', '4/5', '4/3', '16/9']} />
          {layout === 'stack' && shape === 'auto' && <L.RadioGroup label="Proporção só da imagem" value={ratio} onChange={setRatio} options={['4/3', '16/9', '1/1', '3/4', '21/9']} />}
          {wide && <L.RadioGroup label="Inverter lado" value={rev} onChange={setRev} options={['não', 'sim']} />}
        </div>
        <div className={wide ? 'grid gap-5 md:grid-cols-2' : 'grid gap-5 sm:grid-cols-3'}>
          <Card {...p} ratio={ratio} image={img.clinic} eyebrow="Odontologia" title="Limpeza" text="Tira o tártaro e deixa tudo liso." footer={<Button size="sm" variant={layout.startsWith('cover') ? 'solid' : 'soft'}>Agendar</Button>} />
          <Card {...p} ratio={ratio} image={img.gym} eyebrow="Treino" title="Personal" text="Treino montado pro seu objetivo." />
          {!wide && <Card {...p} ratio={ratio} image={img.smile} eyebrow="Estética" title="Clareamento" text="Até 4 tons em 2 sessões." />}
        </div>
        {layout === 'stack' && <Card title="Sem imagem" text="Serve pra qualquer bloco de conteúdo." footer={<Badge tone="ok">Ativo</Badge>} />}
      </div>
    )
  } },
  { id: 'card-models', name: 'Cards (modelos)', cat: 'Base', file: 'Card', desc: 'Overlay, produto, perfil, post, estatística, ícone, vidro e flip.', Demo: () => (
    <div className="grid gap-10">
      <div className="grid gap-4 sm:grid-cols-3">
        <L.OverlayCard image={img.mountain} tag="Novo" title="Trilhas" text="Passa o mouse pra ver o texto." />
        <L.OverlayCard image={img.beach} title="Praia" text="Texto que aparece no hover." />
        <L.OverlayCard image={img.forest} title="Floresta" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <L.ProductCard image={img.smile} title="Kit clareamento" price="R$ 189" oldPrice="R$ 249" badge="-24%" rating={4.8} />
        <L.ProductCard image={img.gym2} title="Plano trimestral" price="R$ 390" />
        <L.ProductCard image={img.clinic2} title="Avaliação" price="Grátis" actionLabel="Agendar" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <L.ProfileCard photo={img.woman} name="Dra. Amara" role="Ortodontista" socials={[{ icon: 'instagram', href: '#' }, { icon: 'linkedin', href: '#' }]} />
        <L.ProfileCard photo={img.man} name="Dr. Rafael" role="Implantes" socials={[{ icon: 'instagram', href: '#' }]} />
        <L.ProfileCard photo={img.woman2} name="Bianca" role="Recepção" />
        <L.ProfileCard photo={img.man2} name="Diego" role="Personal" socials={[{ icon: 'whatsapp', href: '#' }]} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <L.PostCard image={img.exam} tag="Dicas" date="2 dez" readTime="4 min" title="Quantas vezes por ano limpar os dentes?" excerpt="Spoiler: depende da sua gengiva. Explicamos como saber." />
        <L.PostCard image={img.gym} tag="Treino" date="28 nov" readTime="6 min" title="Treino em casa que funciona" excerpt="Sem equipamento, 20 minutos." />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <L.StatCard label="Agendamentos" value="128" trend={12} />
        <L.StatCard label="Faturamento" value="R$ 18,4 mil" trend={-3} icon="info" />
        <L.StatCard label="Novos pacientes" value="34" trend={8} icon="user" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <L.IconCard icon="calendar" title="Agendar consulta" text="Escolha dia e horário." />
        <L.IconCard icon="whatsapp" title="Falar no WhatsApp" text="Resposta em minutos." />
      </div>
      <L.GlassCard image={img.valley} title="Vidro fosco" text="Cartão translúcido por cima de uma foto, com backdrop-blur." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <L.FlipCard image={img.clinic} title="Limpeza" back={<div><p className="font-display text-xl font-bold">40 min</p><p className="mt-2 text-white/85">Tira tártaro e mancha. Recomendado a cada 6 meses.</p></div>} />
        <L.FlipCard image={img.smile} title="Clareamento" back={<p>Até 4 tons em 2 sessões.</p>} />
        <L.FlipCard image={img.doctor} title="Implante" back={<p>Avaliação grátis.</p>} />
      </div>
    </div>
  ) },
  { id: 'avatar', name: 'Avatar', cat: 'Base', file: 'Avatar', desc: 'Foto redonda com fallback de iniciais e grupo.', Demo: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar src={img.woman} name="Ana Lima" size="lg" /><Avatar name="Julio Souza" size="lg" /><Avatar src="quebrada.jpg" name="Link Quebrado" />
      <AvatarGroup people={[{ src: img.man, name: 'A' }, { src: img.woman, name: 'B' }, { src: img.man2, name: 'C' }, { src: img.woman2, name: 'D' }, { name: 'E F' }, { name: 'G' }]} />
    </div>
  ) },
  { id: 'icons', name: 'Ícones', cat: 'Base', file: null, srcKey: 'icons', desc: 'SVGs inline, sem biblioteca. <Icon name="..." />', Demo: () => (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {iconNames.map((n) => <div key={n} className="grid place-items-center gap-2 rounded-xl border border-line bg-surface p-3 text-xs text-mute"><Icon name={n} className="size-6 text-ink" />{n}</div>)}
    </div>
  ) },
  { id: 'photo', name: 'Photo', cat: 'Base', file: 'Photo', desc: 'Imagem com lazy, fade ao carregar e fallback se a URL quebrar.', Demo: () => (
    <div className="grid grid-cols-2 gap-4"><L.Photo src={img.valley} alt="ok" className="aspect-video w-full rounded-2xl object-cover" /><L.Photo src="https://x.invalid/nada.jpg" alt="quebrada" className="aspect-video w-full rounded-2xl" /></div>
  ) },

  // ---------- FORMULÁRIOS ----------
  { id: 'inputs', name: 'Campos', cat: 'Formulários', file: 'Form', desc: 'Input, Textarea, Select, Checkbox, Switch, RadioGroup e NumberStepper.', Demo: () => {
    const [sw, setSw] = useState(true); const [r, setR] = useState('Manhã'); const [n, setN] = useState(1)
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <L.Input label="Nome" placeholder="Seu nome" required />
        <L.Input label="Com erro" defaultValue="abc" error="Isso aqui tá errado" />
        <L.Select label="Serviço" options={['Limpeza', 'Clareamento', 'Implante']} placeholder="Escolha…" />
        <L.Input label="Com dica" hint="A gente nunca compartilha" type="email" placeholder="voce@email.com" />
        <div className="sm:col-span-2"><L.Textarea label="Mensagem" placeholder="Escreve aqui" /></div>
        <L.Checkbox label="Aceito receber novidades" />
        <L.Switch checked={sw} onChange={setSw} label="Lembrete por WhatsApp" />
        <L.RadioGroup label="Período" value={r} onChange={setR} options={['Manhã', 'Tarde', 'Noite']} />
        <div><p className="mb-1.5 text-sm font-semibold text-ink-2">Quantidade</p><L.NumberStepper value={n} onChange={setN} min={1} max={10} /></div>
      </div>
    )
  } },
  { id: 'contact-form', name: 'ContactForm', cat: 'Formulários', file: 'ContactForm', desc: 'Valida, mascara o telefone e abre o WhatsApp com a mensagem pronta.', Demo: () => {
    const toast = L.useToast()
    return <L.ContactForm phone={PHONE} services={['Site', 'Loja virtual', 'Sistema']} onSubmit={(f, text) => toast(`Abriria o WhatsApp com: "${text.slice(0, 40)}…"`, 'ok')} />
  } },
  { id: 'file-drop', name: 'FileDrop', cat: 'Formulários', file: 'FileDrop', desc: 'Arrastar e soltar, clicar ou colar print com Ctrl+V.', Demo: () => <L.FileDrop /> },
  // ---------- NAVEGAÇÃO ----------
  { id: 'navbar', name: 'Navbar', cat: 'Navegação', file: 'Navbar', desc: 'Indicador de página atual (linha na cor principal + negrito sublinhado, ou pill). Aqui os links não saem da demo, só trocam o conteúdo. Vê no Celular pra ver o menu.', Demo: () => {
    const pages = { '#inicio': 'Página inicial: hero, serviços…', '#sobre': 'Sobre: história da clínica e equipe.', '#servicos': 'Serviços: limpeza, clareamento, implante.', '#contato': 'Contato: mapa, horários e WhatsApp.' }
    const [page, setPage] = useState('#inicio')
    const [ind, setInd] = useState('underline')
    const links = [{ href: '#inicio', label: 'Início' }, { href: '#sobre', label: 'Sobre' }, { href: '#servicos', label: 'Serviços' }, { href: '#contato', label: 'Contato' }]
    return (
      <div className="grid gap-4">
        <L.RadioGroup value={ind} onChange={setInd} options={['underline', 'pill']} />
        <div className="overflow-hidden rounded-2xl border border-line">
          <L.Navbar key={ind} contained indicator={ind} initial="#inicio" onNavigate={setPage} brand="Alba" links={links} cta={{ label: 'Agendar', href: '#contato' }} />
          <div key={page} className="animate-fade-in h-48 bg-bg p-6"><p className="font-display text-2xl font-bold">{links.find((l) => l.href === page)?.label}</p><p className="mt-1 text-mute">{pages[page]}</p></div>
        </div>
      </div>
    )
  } },
  { id: 'tabs', name: 'Tabs', cat: 'Navegação', file: 'Tabs', desc: 'Abas com indicador deslizante (estilo pill ou linha). Setas do teclado funcionam.', Demo: () => {
    const tabs = [{ label: 'Prevenção', content: <p className="text-mute">Check-up, limpeza e flúor.</p> }, { label: 'Estética', content: <p className="text-mute">Clareamento e facetas.</p> }, { label: 'Ortodontia', content: <p className="text-mute">Aparelho e alinhadores.</p> }]
    return <div className="grid gap-10"><L.Tabs tabs={tabs} /><L.Tabs tabs={tabs} variant="line" /></div>
  } },
  { id: 'dropdown', name: 'Dropdown & SpeedDial', cat: 'Navegação', file: 'Dropdown', desc: 'Menus com animação: desdobrando do botão, pop ou itens deslizando. E o speed dial que solta ações em leque.', Demo: () => {
    const toast = L.useToast()
    const items = [{ label: 'Editar', icon: 'code', onClick: () => toast('Editar') }, { label: 'Copiar link', icon: 'copy', onClick: () => toast('Copiado', 'ok') }, { label: 'Compartilhar', icon: 'whatsapp' }, { label: 'Excluir', icon: 'close', danger: true, onClick: () => toast('Excluído', 'err') }]
    return (
      <div className="flex min-h-72 flex-wrap items-start gap-4">
        <L.Dropdown label="Unfold" items={items} />
        <L.Dropdown label="Pop" animation="pop" items={items} />
        <L.Dropdown label="Slide" animation="slide" items={items} />
        <div className="ml-auto self-end"><L.SpeedDial actions={[{ icon: 'whatsapp', label: 'WhatsApp' }, { icon: 'phone', label: 'Ligar' }, { icon: 'mail', label: 'E-mail' }]} /></div>
      </div>
    )
  } },
  { id: 'scroll', name: 'ScrollToTop + Progress', cat: 'Navegação', file: 'ScrollTop', desc: 'Botão de voltar ao topo e barra de progresso. Funcionam na página inteira ou dentro de uma caixa com scroll (como esta).', Demo: () => {
    const ref = useRef(null)
    return (
      <div ref={ref} className="relative h-80 overflow-y-auto rounded-2xl border border-line bg-surface">
        <L.ScrollProgress target={ref} contained />
        <div className="p-6">
          <p className="font-semibold">Rola aqui dentro 👇</p>
          {Array.from({ length: 14 }, (_, i) => <p key={i} className="mt-4 text-mute">Parágrafo {i + 1}. Texto de exemplo pra dar altura e rolar a caixa.</p>)}
        </div>
        <L.ScrollToTop target={ref} contained after={150} />
      </div>
    )
  } },
  // ---------- SOBREPOSIÇÕES ----------
  { id: 'modal', name: 'Modais & Drawer', cat: 'Sobreposições', file: 'Modal', desc: 'Modal simples, só imagem, imagem + texto, galeria com setas, confirmação, tela cheia e gavetas pelos 4 lados.', Demo: () => {
    const [o, setO] = useState(null); const [d, setD] = useState(null)
    const close = () => setO(null)
    return (
      <div className="grid gap-5">
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setO('basic')}>Simples</Button>
          <Button variant="soft" onClick={() => setO('image')}>Só imagem</Button>
          <Button variant="soft" onClick={() => setO('media')}>Imagem + texto</Button>
          <Button variant="soft" onClick={() => setO('gallery')}>Galeria com setas</Button>
          <Button variant="danger" onClick={() => setO('confirm')}>Confirmação</Button>
          <Button variant="outline" onClick={() => setO('full')}>Tela cheia</Button>
        </div>
        <div className="flex flex-wrap gap-3">{['left', 'right', 'top', 'bottom'].map((s) => <Button key={s} variant="outline" size="sm" onClick={() => setD(s)}>Drawer {s}</Button>)}</div>
        <L.Modal open={o === 'basic'} onClose={close} title="Confirmar horário">
          <p className="text-mute">Terça, 10 de dezembro às 14:00.</p>
          <div className="mt-6 flex justify-end gap-2"><Button variant="ghost" onClick={close}>Voltar</Button><Button onClick={close}>Confirmar</Button></div>
        </L.Modal>
        <L.ImageModal open={o === 'image'} onClose={close} src={img.smile} alt="Sorriso" />
        <L.MediaModal open={o === 'media'} onClose={close} image={img.clinic} eyebrow="Tratamento" title="Clareamento" actions={<><Button onClick={close}>Agendar</Button><Button variant="ghost" onClick={close}>Depois</Button></>}>
          Dentes até 4 tons mais claros em 2 sessões. Sem sensibilidade forte e com acompanhamento.
        </L.MediaModal>
        <L.GalleryModal open={o === 'gallery'} onClose={close} images={[{ src: img.mountain, caption: 'Montanha' }, { src: img.forest, caption: 'Floresta' }, { src: img.beach, caption: 'Praia' }, { src: img.valley }]} />
        <L.ConfirmModal open={o === 'confirm'} onClose={close} title="Cancelar horário?" text="Isso libera o horário pra outra pessoa." confirmLabel="Cancelar horário" cancelLabel="Manter" />
        <L.FullscreenModal open={o === 'full'} onClose={close} title="Buscar"><L.Input label="O que você procura?" placeholder="Limpeza, clareamento…" /></L.FullscreenModal>
        <L.Drawer open={!!d} side={d ?? 'right'} onClose={() => setD(null)} title={`Drawer ${d}`}>
          {['Limpeza', 'Clareamento', 'Implante', 'Canal'].map((t) => <p key={t} className="border-b border-line py-3">{t}</p>)}
        </L.Drawer>
      </div>
    )
  } },
  { id: 'toast', name: 'Toast', cat: 'Sobreposições', file: 'Toast', desc: 'Posição (6 cantos), limite de quantos aparecem juntos, largura máxima, título + texto e botão de fechar.', Demo: () => {
    const [pos, setPos] = useState('bottom-right'); const [max, setMax] = useState(3)
    return (
      <div className="grid gap-5">
        <L.Select label="Posição" value={pos} onChange={(e) => setPos(e.target.value)} options={['bottom-right', 'bottom-center', 'bottom-left', 'top-right', 'top-center', 'top-left']} />
        <div><p className="mb-1.5 text-sm font-semibold text-ink-2">Máximo na tela</p><L.NumberStepper value={max} onChange={setMax} min={1} max={6} /></div>
        <L.ToastProvider key={pos + max} position={pos} max={max} width={340}><ToastButtons /></L.ToastProvider>
      </div>
    )
  } },
  { id: 'tooltip', name: 'Tooltip', cat: 'Sobreposições', file: 'Tooltip', desc: 'Dica com setinha nos 4 lados, só CSS.', Demo: () => (
    <div className="flex flex-wrap items-center justify-center gap-10 py-10">
      {['top', 'right', 'bottom', 'left'].map((s) => <L.Tooltip key={s} text={`Tooltip ${s}`} side={s}><Button variant="outline">{s}</Button></L.Tooltip>)}
    </div>
  ) },
  { id: 'cookie', name: 'CookieBanner', cat: 'Sobreposições', file: 'CookieBanner', desc: 'Aviso de cookies que lembra a escolha (localStorage).', Demo: () => {
    const [k, setK] = useState(0)
    return <div className="relative h-56 overflow-hidden rounded-2xl border border-line bg-bg"><Button size="sm" variant="outline" className="m-4" onClick={() => setK(k + 1)}>Mostrar de novo</Button><L.CookieBanner key={k} contained storageKey={`demo-cookie-${k}`} /></div>
  } },

  // ---------- CONTEÚDO ----------
  { id: 'accordion', name: 'Accordion / FAQ', cat: 'Conteúdo', file: 'Accordion', desc: 'Sanfona com animação de altura. Pode abrir uma ou várias.', Demo: () => (
    <L.Accordion defaultOpen={[0]} items={[{ q: 'Dói fazer limpeza?', a: 'Quase nada. Se a gengiva estiver sensível, a gente usa anestésico tópico.' }, { q: 'Aceita convênio?', a: 'Sim, os principais. Manda o nome do seu que a gente confirma.' }, { q: 'Quanto tempo dura?', a: 'Uns 40 minutos.' }]} />
  ) },
  { id: 'carousel', name: 'Carousel', cat: 'Conteúdo', file: 'Carousel', desc: 'Vários por vez: arrasta com o mouse ou no celular, setas, bolinhas e autoplay (pausa no hover).', Demo: () => (
    <L.Carousel autoplay={3500}>
      {[img.mountain, img.forest, img.beach, img.valley, img.gym, img.clinic].map((s, i) => <L.Photo key={i} src={s} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />)}
    </L.Carousel>
  ) },
  { id: 'infinite-carousel', name: 'InfiniteCarousel', cat: 'Conteúdo', file: 'Carousel', desc: 'Não tem fim: depois do último vem o primeiro, sem rebobinar. Arrasta, setas, bolinhas, autoplay. Quantos por vez muda com a tela.', Demo: () => (
    <L.InfiniteCarousel autoplay={3000} perView={{ base: 1, sm: 2, lg: 3 }}>
      {[['Montanha', img.mountain], ['Floresta', img.forest], ['Praia', img.beach], ['Vale', img.valley], ['Academia', img.gym]].map(([t, s]) => (
        <div key={t} className="relative overflow-hidden rounded-2xl"><L.Photo src={s} alt="" className="aspect-[4/3] w-full object-cover" /><p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink">{t}</p></div>
      ))}
    </L.InfiniteCarousel>
  ) },
  { id: 'slider', name: 'Slider (1 por vez)', cat: 'Conteúdo', file: 'Carousel', desc: 'Largura total, uma imagem por vez, com efeito slide, fade ou zoom, barras de progresso e arrastar.', Demo: () => {
    const [fx, setFx] = useState('slide')
    return (
      <div className="grid gap-4">
        <L.RadioGroup value={fx} onChange={setFx} options={['slide', 'fade', 'zoom']} />
        <L.Slider key={fx} effect={fx} slides={[{ src: img.mountain, title: 'Montanha', text: 'Primeiro slide com texto.' }, { src: img.beach, title: 'Praia', text: 'Arrasta ou usa as setas.' }, { src: img.forest, title: 'Floresta' }, { src: img.valley, title: 'Vale' }]} />
      </div>
    )
  } },
  { id: 'center-carousel', name: 'CenterCarousel', cat: 'Conteúdo', file: 'Carousel', desc: 'O do meio em destaque, os lados menores e inclinados. Clica nos lados.', Demo: () => (
    <L.CenterCarousel items={[img.mountain, img.forest, img.beach, img.valley, img.gym]} render={(src, active) => <img src={src} alt="" className={`aspect-[3/4] w-full rounded-3xl object-cover shadow-xl ${active ? '' : 'pointer-events-none'}`} />} />
  ) },
  { id: 'thumb-carousel', name: 'ThumbCarousel', cat: 'Conteúdo', file: 'Carousel', desc: 'Foto grande + miniaturas (estilo página de produto).', Demo: () => <div className="max-w-lg"><L.ThumbCarousel images={[img.clinic, img.clinic2, img.exam, img.smile, img.smile2]} /></div> },
  { id: 'gallery', name: 'Gallery + Lightbox', cat: 'Conteúdo', file: 'Gallery', desc: 'Bento (tamanhos mistos), quadrada ou masonry. Zoom suave e legenda no hover. Lightbox com setas, ESC e swipe.', Demo: () => {
    const [layout, setLayout] = useState('bento')
    const imgs = [{ src: img.mountain, alt: 'Montanha', w: 2 }, { src: img.forest, alt: 'Floresta', h: 2 }, { src: img.beach, alt: 'Praia' }, { src: img.valley, alt: 'Vale' }, { src: img.gym, alt: 'Academia' }, { src: img.clinic, alt: 'Clínica', w: 2 }]
    return <div className="grid gap-4"><L.RadioGroup value={layout} onChange={setLayout} options={['bento', 'square', 'masonry']} /><L.Gallery layout={layout} images={imgs} /></div>
  } },
  { id: 'before-after', name: 'BeforeAfter', cat: 'Conteúdo', file: 'BeforeAfter', desc: 'Arrasta pra comparar. Funciona com toque e teclado.', Demo: () => <div className="max-w-xl"><L.BeforeAfter before={img.before} after={img.after} /></div> },
  { id: 'marquee', name: 'Marquee', cat: 'Conteúdo', file: 'Marquee', desc: 'Faixa infinita (logos/palavras), pausa no hover.', Demo: () => (
    <div className="grid gap-4">
      <L.Marquee>{['React', 'Tailwind', 'Supabase', 'Vite', 'Godot', 'Figma-free', 'WhatsApp'].map((w) => <span key={w} className="font-display text-2xl font-bold text-mute">{w}</span>)}</L.Marquee>
      <L.Marquee reverse speed="20s">{['Limpeza', 'Clareamento', 'Implante', 'Canal', 'Aparelho'].map((w) => <Badge key={w} tone="brand">{w}</Badge>)}</L.Marquee>
    </div>
  ) },
  { id: 'testimonials', name: 'Testimonials', cat: 'Conteúdo', file: 'Testimonials', desc: 'Depoimentos com estrelas e foto em carrossel.', Demo: () => (
    <L.Testimonials items={[{ name: 'Carla M.', role: 'Paciente', text: 'Fui morrendo de medo e saí rindo. Atendimento muito calmo.', photo: img.woman }, { name: 'Rafael T.', role: 'Aluno', text: 'Em 3 meses mudou meu treino todo.', rating: 4.5, photo: img.man }, { name: 'Bianca R.', text: 'Marquei pelo site em 1 minuto.', photo: img.woman2 }, { name: 'Diego P.', text: 'Recomendo demais.', photo: img.man2 }]} />
  ) },
  { id: 'rating', name: 'Rating', cat: 'Conteúdo', file: 'Rating', desc: 'Estrelas de leitura (aceita meia) ou editáveis.', Demo: () => { const [v, setV] = useState(3); return <div className="flex flex-wrap items-center gap-8"><L.Rating value={4.5} /><div className="flex items-center gap-3"><L.Rating value={v} onChange={setV} size="size-7" /><span className="text-mute">{v}/5</span></div></div> } },
  { id: 'pricing', name: 'Pricing', cat: 'Conteúdo', file: 'Pricing', desc: 'Planos com mensal/anual e destaque.', Demo: () => (
    <L.Pricing plans={[
      { name: 'Básico', desc: 'Uma página só', monthly: 49, yearly: 490, features: ['Site one-page', 'WhatsApp', 'Hospedagem'] },
      { name: 'Pro', desc: 'O mais pedido', monthly: 99, yearly: 990, highlight: true, features: ['Até 5 páginas', 'Agenda online', 'Galeria', 'Suporte'] },
      { name: 'Loja', desc: 'Pra vender online', monthly: 179, yearly: 1790, features: ['Catálogo', 'Carrinho', 'Pix'] },
    ]} />
  ) },
  { id: 'stats', name: 'Stats', cat: 'Conteúdo', file: 'Stats', desc: 'Números que contam ao aparecer. E versões que enchem: barras, anéis, líquido com onda, colunas e cartões com barrinha.', Demo: () => {
    const [v, setV] = useState('number')
    const items = [{ value: 1200, suffix: '+', label: 'Pacientes', max: 1500, icon: 'user' }, { value: 4.9, decimals: 1, suffix: '★', label: 'No Google', max: 5, icon: 'star' }, { value: 12, label: 'Anos', max: 15, icon: 'calendar' }, { value: 98, suffix: '%', label: 'Voltam', icon: 'check' }]
    return (
      <div className="grid gap-8">
        <L.RadioGroup value={v} onChange={setV} options={['number', 'bars', 'rings', 'liquid', 'columns', 'tiles']} />
        <div className={v === 'bars' ? 'max-w-xl' : ''}><L.Stats key={v} variant={v} items={items} /></div>
      </div>
    )
  } },
  { id: 'steps', name: 'Steps & Timeline', cat: 'Conteúdo', file: 'Steps', desc: 'Passo a passo (marca o atual) e linha do tempo.', Demo: () => {
    const [c, setC] = useState(1)
    return (
      <div className="grid gap-10">
        <L.Steps current={c} items={[{ title: 'Escolha', text: 'O tratamento' }, { title: 'Horário', text: 'Dia e hora' }, { title: 'Confirme', text: 'No WhatsApp' }, { title: 'Pronto', text: 'Lembrete enviado' }]} />
        <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setC(Math.max(0, c - 1))}>Voltar</Button><Button size="sm" onClick={() => setC(Math.min(4, c + 1))}>Avançar</Button></div>
        <L.Timeline items={[{ date: '2019', title: 'Abertura', text: 'Primeira sala.' }, { date: '2022', title: 'Expansão', text: 'Mais 3 cadeiras.' }, { date: '2026', title: 'Agenda online', text: 'Site novo.' }]} />
      </div>
    )
  } },
  { id: 'embeds', name: 'Mapa & Vídeo', cat: 'Conteúdo', file: 'Embeds', desc: 'Google Maps sem chave de API e YouTube que só carrega ao clicar.', Demo: () => (
    <div className="grid gap-5 md:grid-cols-2"><L.MapEmbed query="Avenida Brasil, Americana SP" /><L.VideoEmbed id="aqz-KE-bpKQ" title="Big Buck Bunny" /></div>
  ) },
  { id: 'maps', name: 'Mapas (modelos)', cat: 'Conteúdo', file: 'Embeds', desc: 'Mapa com cartão (Google Maps + Waze), várias unidades e mapa cinza que colore no hover.', Demo: () => (
    <div className="grid gap-8">
      <L.MapCard query="Avenida Brasil 1000, Americana SP" name="Alba Dental" address="Av. Brasil, 1000 – Centro, Americana" phone="(19) 99999-9999" hours="Seg a sex, 8h às 18h" />
      <L.MapLocations units={[{ name: 'Unidade Centro', address: 'Av. Brasil, Americana SP' }, { name: 'Unidade SBO', address: 'Rua do Ouro, Santa Bárbara d\'Oeste SP' }, { name: 'Unidade Nova Odessa', address: 'Av. Ampélio Gazzetta, Nova Odessa SP' }]} />
      <L.MapMuted query="Praça Comendador Müller, Americana SP" />
    </div>
  ) },
  // ---------- NEGÓCIO ----------
  { id: 'booking', name: 'BookingPicker', cat: 'Negócio', file: 'BookingPicker', desc: 'Dias + horários com ocupados fixos e 1º livre pré-selecionado. Confirma no WhatsApp.', Demo: () => <L.BookingPicker phone={PHONE} service="uma limpeza" /> },
  { id: 'hours', name: 'OpeningHours', cat: 'Negócio', file: 'OpeningHours', desc: 'Horários com "Aberto agora" calculado na hora.', Demo: () => (
    <div className="max-w-sm"><L.OpeningHours hours={[null, ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '17:00'], ['08:00', '12:00']]} /></div>
  ) },
  { id: 'whatsapp', name: 'WhatsAppFloat', cat: 'Negócio', file: 'WhatsAppFloat', desc: 'Botão flutuante com balão que aparece depois de uns segundos.', Demo: () => (
    <div className="relative h-56 rounded-2xl border border-line bg-bg"><L.WhatsAppFloat contained phone={PHONE} bubble="Dúvida? Chama aqui 👋" delay={1200} /></div>
  ) },
  { id: 'countdown', name: 'Countdown', cat: 'Negócio', file: 'Countdown', desc: 'Seis estilos: caixas, inline, minimal, anéis, flip e barra de prazo.', Demo: () => {
    const to = useState(() => new Date(Date.now() + 3 * 86400000 + 5 * 3600000).toISOString())[0]
    return (
      <div className="grid gap-8">
        <L.Countdown to={to} />
        <p className="text-mute">Promoção acaba em <L.Countdown to={to} variant="inline" /></p>
        <L.Countdown to={to} variant="minimal" />
        <L.Countdown to={to} variant="rings" />
        <L.Countdown to={to} variant="flip" />
        <div className="max-w-md"><L.Countdown to={to} variant="bar" label="Black Friday termina em" /></div>
      </div>
    )
  } },
  // ---------- MOVIMENTO ----------
  { id: 'reveal', name: 'Reveal', cat: 'Movimento', file: 'Motion', desc: 'Entra ao aparecer na tela: de baixo, de cima, da esquerda, da direita, zoom ou blur. Com stagger.', Demo: () => {
    const [k, setK] = useState(0); const [from, setFrom] = useState('left')
    return (
      <div className="grid gap-5">
        <div className="flex flex-wrap items-end gap-3"><L.RadioGroup value={from} onChange={(v) => { setFrom(v); setK(k + 1) }} options={['up', 'down', 'left', 'right', 'zoom', 'blur']} /><Button size="sm" variant="outline" onClick={() => setK(k + 1)}>Repetir</Button></div>
        <L.Reveal key={k} from={from} stagger={120} className="grid gap-4 sm:grid-cols-3">{['Um', 'Dois', 'Três'].map((t) => <Card key={t} title={t} text="Entrando em sequência." />)}</L.Reveal>
      </div>
    )
  } },
  { id: 'float', name: 'Float', cat: 'Movimento', file: 'Motion', desc: 'Elementos flutuando devagar, ótimos pra selos em volta de uma foto.', Demo: () => (
    <div className="relative mx-auto h-80 max-w-md">
      <L.Photo src={img.doctor} alt="" className="absolute inset-x-10 inset-y-4 h-[calc(100%-2rem)] w-[calc(100%-5rem)] rounded-3xl object-cover" />
      <L.Float className="absolute left-0 top-8"><div className="rounded-2xl bg-surface px-4 py-3 shadow-xl"><p className="font-display text-xl font-bold">4,9 ★</p><p className="text-xs text-mute">120 avaliações</p></div></L.Float>
      <L.Float delay={1.2} distance={18} className="absolute bottom-10 right-0"><div className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold shadow-xl"><span className="size-2 rounded-full bg-ok" />Horário hoje</div></L.Float>
      <L.Float delay={.6} duration={5} className="absolute right-6 top-0"><span className="grid size-12 place-items-center rounded-2xl bg-brand text-white shadow-xl"><Icon name="check" /></span></L.Float>
    </div>
  ) },
  { id: 'autoscroll', name: 'AutoScroll + Aparelhos', cat: 'Movimento', file: 'Motion', desc: 'Site rolando sozinho dentro do celular, notebook ou navegador (como no portfólio). Passe um print comprido em src, ou conteúdo.', Demo: () => (
    <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
      <L.DeviceFrame type="laptop"><L.AutoScroll speed={60}><MiniSite /></L.AutoScroll></L.DeviceFrame>
      <L.DeviceFrame type="phone"><L.AutoScroll speed={50}><MiniSite narrow /></L.AutoScroll></L.DeviceFrame>
      <div className="md:col-span-2"><p className="mb-2 text-sm font-semibold text-mute">Navegador, só rola no hover:</p><L.DeviceFrame type="browser" className="max-w-xl"><L.AutoScroll hover speed={80}><MiniSite /></L.AutoScroll></L.DeviceFrame></div>
    </div>
  ) },
  { id: 'tilt', name: 'TiltCard', cat: 'Movimento', file: 'Motion', desc: 'Inclina seguindo o mouse.', Demo: () => (
    <div className="grid max-w-md"><L.TiltCard><Card image={img.smile} title="Passa o mouse" text="Efeito 3D leve." /></L.TiltCard></div>
  ) },
  { id: 'typing', name: 'TypingText', cat: 'Movimento', file: 'Motion', desc: 'Digita e apaga palavras.', Demo: () => <p className="font-display text-3xl font-bold">Eu faço <L.TypingText words={['sites', 'lojas', 'agendas', 'jogos']} className="text-brand" /></p> },
  { id: 'parallax', name: 'Parallax', cat: 'Movimento', file: 'Motion', desc: 'Fundo que se move mais devagar que a página. Rola pra ver.', Demo: () => (
    <L.Parallax src={img.mountain} className="grid h-72 place-items-center rounded-2xl"><p className="font-display text-3xl font-bold text-white drop-shadow-lg">Rola a página</p></L.Parallax>
  ) },

  // ---------- FEEDBACK ----------
  { id: 'feedback', name: 'Alert, Spinner, Skeleton, Progress', cat: 'Feedback', file: 'Feedback', desc: 'Estados de carregamento, avisos e progresso.', Demo: () => {
    const [p, setP] = useState(40)
    return (
      <div className="grid gap-6">
        <div className="grid gap-3 sm:grid-cols-2"><L.Alert tone="info" title="Info">Seu horário é amanhã às 9h.</L.Alert><L.Alert tone="ok" title="Feito">Mensagem enviada.</L.Alert><L.Alert tone="warn" title="Atenção">Últimos 2 horários.</L.Alert><L.Alert tone="err" title="Erro">Não deu pra salvar.</L.Alert></div>
        <div className="flex items-center gap-4"><L.Spinner /><L.Spinner className="size-10" /></div>
        <div className="grid gap-2 rounded-2xl border border-line bg-surface p-5"><L.Skeleton className="h-40 w-full" /><L.Skeleton className="h-5 w-2/3" /><L.Skeleton className="h-4 w-1/3" /></div>
        <div className="grid gap-2"><L.Progress value={p} label="Perfil completo" /><Button size="sm" variant="outline" className="w-fit" onClick={() => setP(p >= 100 ? 0 : p + 20)}>+20%</Button></div>
      </div>
    )
  } },
  { id: 'loaders', name: 'Loaders', cat: 'Feedback', file: 'Feedback', desc: 'Carregamentos mais chamativos, todos na cor do tema.', Demo: () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {['orbit', 'dots', 'bars', 'pulse', 'grid', 'draw', 'bounce-logo'].map((v) => <div key={v} className="grid h-36 place-items-center rounded-2xl border border-line bg-surface"><L.Loader variant={v} /><span className="text-xs text-mute">{v}</span></div>)}
    </div>
  ) },
  { id: 'empty', name: 'EmptyState', cat: 'Feedback', file: 'Feedback', desc: 'Tela vazia que chama pra ação.', Demo: () => <L.EmptyState title="Nenhum agendamento ainda" text="Quando alguém marcar, aparece aqui." action="Criar horário" /> },

  // ---------- SEÇÕES ----------
  { id: 'hero', name: 'Hero', cat: 'Seções', file: 'Sections', desc: '8 modelos de topo. O "rotating" é o do João (vê no Celular também).', Demo: () => {
    const [v, setV] = useState('image')
    const toast = L.useToast()
    const common = { badge: 'Aberto hoje até 18h', title: 'Marca o dentista que você tá adiando.', text: 'Escolhe o tratamento, vê os horários livres e confirma no WhatsApp.', primary: { label: 'Ver horários', href: '#' }, secondary: { label: 'Tratamentos', href: '#' } }
    return (
      <div className="grid gap-4">
        <L.RadioGroup value={v} onChange={setV} options={['image', 'split', 'gradient', 'collage', 'form', 'minimal', 'video', 'rotating']} />
        <div className="overflow-hidden rounded-2xl border border-line bg-bg">
          <L.Hero key={v} variant={v} small image={v === 'split' ? img.doctor : img.exam} images={[img.clinic, img.smile, img.doctor]}
            services={['Limpeza', 'Clareamento', 'Implante', 'Canal', 'Aparelho']} onSubmit={(d) => toast(`Pedido: ${d.service}, ${d.day}`, 'ok')}
            {...common} title={v === 'minimal' ? 'Sorriso sem pressa.' : common.title}
            {...(v === 'rotating' && { image: img.gym2, badge: 'Personal trainer', lead: 'Mais', words: ['força.', 'confiança.', 'qualidade de vida.'], text: 'Treino montado pro seu objetivo, com acompanhamento de perto.', primary: { label: 'Marcar avaliação', href: '#' }, secondary: { label: 'Escolher objetivo', href: '#' }, stats: [{ value: '5,0★', label: 'no Google' }, { value: '2.000+', label: 'no Instagram' }, { value: 'Grátis', label: '1.º treino' }] })} />
        </div>
      </div>
    )
  } },
  { id: 'features', name: 'FeatureGrid', cat: 'Seções', file: 'Sections', desc: 'Grade de diferenciais com ícone.', Demo: () => <L.FeatureGrid items={[{ icon: 'calendar', title: 'Agenda online', text: 'Marca sem ligar.' }, { icon: 'whatsapp', title: 'WhatsApp', text: 'Resposta rápida.' }, { icon: 'clock', title: 'Sábado aberto', text: 'Até meio-dia.' }]} /> },
  { id: 'cta', name: 'CTA', cat: 'Seções', file: 'Sections', desc: 'Chamadas finais: faixa, com foto, newsletter, WhatsApp, cartão com contagem e barra fixa no celular.', Demo: () => {
    const to = useState(() => new Date(Date.now() + 2 * 86400000).toISOString())[0]
    return (
      <div className="grid gap-8">
        <L.CTABanner title="Bora marcar?" text="Tem horário essa semana." action={{ label: 'Ver horários', href: '#' }} />
        <L.CTABanner variant="split" image={img.smile} title="Seu sorriso no próximo sábado" text="Sábado de manhã também atende." action={{ label: 'Agendar', href: '#' }} />
        <L.CTABanner variant="newsletter" title="Dicas no seu e-mail" text="Uma por mês, sem spam." />
        <L.CTABanner variant="whatsapp" avatar={img.woman} name="Dra. Amara" text="Oi! Ficou com alguma dúvida? Me chama que eu respondo 😊" action={{ label: 'Chamar', href: '#' }} />
        <L.CTABanner variant="card" title="Clareamento com 20% off" text="Só até o fim da semana." action={{ label: 'Quero', href: '#' }}><L.Countdown to={to} variant="flip" /></L.CTABanner>
        <div className="relative h-32 overflow-hidden rounded-2xl border border-line bg-bg"><p className="p-4 text-sm text-mute">StickyCTA (no site fica fixa no celular):</p><L.StickyCTA contained text="Horários essa semana" action={{ label: 'Agendar', href: '#' }} /></div>
      </div>
    )
  } },
  { id: 'footer', name: 'Footer', cat: 'Seções', file: 'Sections', desc: 'Rodapé com colunas e redes.', Demo: () => (
    <div className="overflow-hidden rounded-2xl border border-line"><L.Footer brand="Alba Dental" text="Odontologia sem pressa em Americana." socials={[{ icon: 'instagram', href: '#' }, { icon: 'whatsapp', href: '#' }, { icon: 'linkedin', href: '#' }]} columns={[{ title: 'Clínica', links: [{ label: 'Sobre', href: '#' }, { label: 'Equipe', href: '#' }] }, { title: 'Tratamentos', links: [{ label: 'Limpeza', href: '#' }, { label: 'Implante', href: '#' }] }, { title: 'Contato', links: [{ label: '(19) 99999-9999', href: '#' }] }]} /></div>
  ) },

  // ---------- HOOKS ----------
  { id: 'hooks', name: 'Hooks', cat: 'Hooks', file: null, srcKey: 'hooks', desc: 'useInView, useCountUp, useMediaQuery, useScrollLock, useClickOutside, useEscape, useScrollY, useLocalStorage, useReducedMotion, useCycle, useEvent.', Demo: () => {
    const mobile = L.useMediaQuery('(max-width: 640px)'); const y = L.useScrollY(); const [n, setN] = L.useLocalStorage('demo-count', 0)
    const reduce = L.useReducedMotion(); const k = L.useCycle(3, 1500); const [msg, setMsg] = useState('nada ainda')
    L.useEvent('demo-plan', setMsg)
    return (
      <div className="grid gap-3 text-sm">
        <p><b>useMediaQuery</b>: tela {mobile ? 'pequena' : 'grande'}</p>
        <p><b>useScrollY</b>: {Math.round(y)}px</p>
        <p className="flex items-center gap-3"><b>useLocalStorage</b>: {n} <Button size="sm" variant="outline" onClick={() => setN(n + 1)}>+1 (recarrega a página e continua)</Button></p>
        <p><b>useReducedMotion</b>: {reduce ? 'sistema pediu menos animação' : 'animações liberadas'}</p>
        <p><b>useCycle</b>: {['limpeza', 'clareamento', 'implante'][k]}</p>
        <div className="flex flex-wrap items-center gap-3"><b>emit + useEvent</b>:
          {['Base', 'Evolui', 'Total'].map((p) => <Button key={p} size="sm" variant="soft" onClick={() => L.emit('demo-plan', `Quero o plano ${p}`)}>{p}</Button>)}
          <span className="text-mute">o outro componente recebeu: “{msg}”</span>
        </div>
      </div>
    )
  } },
  { id: 'utils', name: 'Utils', cat: 'Hooks', file: null, srcKey: 'utils', desc: 'cn, waLink, money, unsplash, hash, clamp, emit, scrollToId.', Demo: () => (
    <div className="grid gap-2 font-mono text-sm">
      <p>money(4500) → {L.money(4500)}</p>
      <p>money(4500, 'ZAR', 'en-ZA') → {L.money(4500, 'ZAR', 'en-ZA')}</p>
      <p>money(150, 'USD', 'en-US') → {L.money(150, 'USD', 'en-US')}</p>
      <p className="break-all">waLink('55 19 9999', 'Oi!') → {L.waLink('55 19 9999', 'Oi!')}</p>
    </div>
  ) },
]
