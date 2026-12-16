import { useRef, useState } from 'react';
import { Puck, type Config, type Data, type Slot } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import './DesignStudio.css';

type BlockStyle = { background: string; foreground: string; padding: number; radius: number };
type StudioProps = {
  Header: { title: string; subtitle: string; icon: string; titleSize: number };
  ModeSwitch: { first: string; second: string; active: string };
  Columns: { left: Slot; right: Slot; gap: number };
  Card: BlockStyle & { title: string; content: Slot };
  InputPair: { label: string; first: string; second: string; unit: string };
  ChoiceRow: { label: string; options: string; selected: string };
  SingleInput: { label: string; placeholder: string; unit: string };
  ActionRow: { primary: string; secondary: string };
  Preview: { title: string; mediaLabel: string; printLabel: string; background: string };
  Metric: { label: string; value: string; note: string; color: string };
  Text: { text: string; size: number; color: string; align: string };
  Button: { label: string; background: string; color: string };
  Spacer: { height: number };
};

const colorField = (label: string) => ({
  type: 'custom' as const,
  label,
  render: ({ value, onChange }: { value: string; onChange: (value: string) => void }) => (
    <div className="studio-color-field">
      <input aria-label={label} type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#ffffff'} onChange={(event) => onChange(event.target.value)} />
      <span>{value}</span>
    </div>
  ),
});

const config: Config<StudioProps> = {
  root: {
    fields: {
      background: colorField('Cor de fundo'),
      primary: colorField('Cor principal'),
      width: { type: 'number', label: 'Largura máxima (px)', min: 600, max: 1600 },
    },
    defaultProps: { background: '#f7f8fa', primary: '#159985', width: 1152 },
    render: ({ children, background, primary, width }) => (
      <main className="studio-canvas" style={{ background, ['--studio-primary' as string]: primary }}>
        <div className="studio-page" style={{ maxWidth: width }}>{children}</div>
      </main>
    ),
  },
  categories: {
    structure: { title: 'Estrutura', components: ['Header', 'Columns', 'Card', 'Spacer'] },
    calculator: { title: 'Calculadora', components: ['ModeSwitch', 'InputPair', 'ChoiceRow', 'SingleInput', 'ActionRow', 'Preview', 'Metric'] },
    content: { title: 'Conteúdo livre', components: ['Text', 'Button'] },
  },
  components: {
    Header: {
      label: 'Cabeçalho',
      fields: {
        title: { type: 'text', label: 'Título' },
        subtitle: { type: 'textarea', label: 'Descrição' },
        icon: { type: 'text', label: 'Símbolo ou emoji' },
        titleSize: { type: 'number', label: 'Tamanho do título', min: 18, max: 64 },
      },
      defaultProps: { title: 'Calculadora de Impressos', subtitle: 'Calcule quantos impressos cabem em uma mídia de forma rápida e precisa', icon: '▣', titleSize: 32 },
      render: ({ title, subtitle, icon, titleSize }) => (
        <header className="studio-header"><div className="studio-heading"><span className="studio-logo">{icon}</span><h1 style={{ fontSize: titleSize }}>{title}</h1></div><p>{subtitle}</p></header>
      ),
    },
    ModeSwitch: {
      label: 'Alternar cálculo',
      fields: {
        first: { type: 'text', label: 'Primeira opção' },
        second: { type: 'text', label: 'Segunda opção' },
        active: { type: 'select', label: 'Opção destacada', options: [{ label: 'Primeira', value: 'first' }, { label: 'Segunda', value: 'second' }] },
      },
      defaultProps: { first: 'Impressos por mídia', second: 'Mídias necessárias', active: 'first' },
      render: ({ first, second, active }) => <div className="studio-mode"><span className={active === 'first' ? 'active' : ''}>{first}</span><span className={active === 'second' ? 'active' : ''}>{second}</span></div>,
    },
    Columns: {
      label: 'Duas colunas',
      fields: { left: { type: 'slot' }, right: { type: 'slot' }, gap: { type: 'number', label: 'Espaço entre colunas', min: 0, max: 80 } },
      defaultProps: { left: [], right: [], gap: 32 },
      render: ({ left: Left, right: Right, gap }) => <div className="studio-columns" style={{ gap }}><Left className="studio-column" /><Right className="studio-column" /></div>,
    },
    Card: {
      label: 'Cartão',
      fields: {
        title: { type: 'text', label: 'Título do cartão' }, content: { type: 'slot' },
        background: colorField('Fundo'), foreground: colorField('Texto'),
        padding: { type: 'number', label: 'Espaço interno', min: 0, max: 80 },
        radius: { type: 'number', label: 'Arredondamento', min: 0, max: 48 },
      },
      defaultProps: { title: '', content: [], background: '#ffffff', foreground: '#1b2430', padding: 24, radius: 16 },
      render: ({ title, content: Content, background, foreground, padding, radius }) => <section className="studio-card" style={{ background, color: foreground, padding, borderRadius: radius }}>{title && <h2>{title}</h2>}<Content className="studio-stack" /></section>,
    },
    InputPair: {
      label: 'Campos de largura e altura',
      fields: { label: { type: 'text', label: 'Título' }, first: { type: 'text', label: 'Primeiro campo' }, second: { type: 'text', label: 'Segundo campo' }, unit: { type: 'text', label: 'Unidade' } },
      defaultProps: { label: 'Tamanho', first: 'Largura', second: 'Altura', unit: 'mm' },
      render: ({ label, first, second, unit }) => <div className="studio-field"><strong>{label}</strong><div className="studio-pair"><label>{first}<span className="studio-input">0 <small>{unit}</small></span></label><label>{second}<span className="studio-input">0 <small>{unit}</small></span></label></div></div>,
    },
    ChoiceRow: {
      label: 'Opções',
      fields: { label: { type: 'text', label: 'Título' }, options: { type: 'text', label: 'Opções, separadas por vírgula' }, selected: { type: 'text', label: 'Opção destacada' } },
      defaultProps: { label: 'Escolha uma opção', options: 'Opção 1, Opção 2', selected: 'Opção 1' },
      render: ({ label, options, selected }) => <div className="studio-field"><strong>{label}</strong><div className="studio-options">{options.split(',').map((option, index) => <span key={index} className={option.trim() === selected.trim() ? 'selected' : ''}>{option.trim()}</span>)}</div></div>,
    },
    SingleInput: {
      label: 'Campo único',
      fields: { label: { type: 'text', label: 'Título' }, placeholder: { type: 'text', label: 'Exemplo' }, unit: { type: 'text', label: 'Unidade' } },
      defaultProps: { label: 'Espaçamento', placeholder: '0', unit: 'mm' },
      render: ({ label, placeholder, unit }) => <div className="studio-field"><strong>{label}</strong><span className="studio-input">{placeholder}<small>{unit}</small></span></div>,
    },
    ActionRow: {
      label: 'Botões de ação',
      fields: { primary: { type: 'text', label: 'Botão principal' }, secondary: { type: 'text', label: 'Botão secundário' } },
      defaultProps: { primary: 'Calcular', secondary: 'Limpar' },
      render: ({ primary, secondary }) => <div className="studio-actions"><span>{primary}</span><span>{secondary}</span></div>,
    },
    Preview: {
      label: 'Prévia da mídia',
      fields: { title: { type: 'text', label: 'Título' }, mediaLabel: { type: 'text', label: 'Rótulo da mídia' }, printLabel: { type: 'text', label: 'Rótulo dos impressos' }, background: colorField('Fundo da prévia') },
      defaultProps: { title: 'Prévia do layout', mediaLabel: 'Mídia', printLabel: 'Impresso', background: '#1c2732' },
      render: ({ title, mediaLabel, printLabel, background }) => <div className="studio-preview"><strong>{title}</strong><div className="studio-preview-board" style={{ background }}><div className="studio-media"><span>{mediaLabel}</span><div className="studio-prints">{Array.from({ length: 12 }, (_, i) => <i key={i}>{i === 0 ? printLabel : ''}</i>)}</div></div></div></div>,
    },
    Metric: {
      label: 'Número de resultado',
      fields: { label: { type: 'text', label: 'Título' }, value: { type: 'text', label: 'Número de exemplo' }, note: { type: 'text', label: 'Texto menor' }, color: colorField('Cor do número') },
      defaultProps: { label: 'Impressos por mídia', value: '12', note: '3 colunas × 4 linhas', color: '#159985' },
      render: ({ label, value, note, color }) => <div className="studio-metric"><strong>{label}</strong><b style={{ color }}>{value}</b><small>{note}</small></div>,
    },
    Text: {
      label: 'Texto livre',
      fields: { text: { type: 'textarea', label: 'Texto' }, size: { type: 'number', label: 'Tamanho', min: 10, max: 72 }, color: colorField('Cor'), align: { type: 'select', label: 'Alinhamento', options: [{ label: 'Esquerda', value: 'left' }, { label: 'Centro', value: 'center' }, { label: 'Direita', value: 'right' }] } },
      defaultProps: { text: 'Novo texto', size: 16, color: '#1b2430', align: 'left' },
      render: ({ text, size, color, align }) => <p style={{ fontSize: size, color, textAlign: align as 'left' | 'center' | 'right' }}>{text}</p>,
    },
    Button: {
      label: 'Botão',
      fields: { label: { type: 'text', label: 'Texto' }, background: colorField('Fundo'), color: colorField('Texto') },
      defaultProps: { label: 'Novo botão', background: '#159985', color: '#ffffff' },
      render: ({ label, background, color }) => <span className="studio-button" style={{ background, color }}>{label}</span>,
    },
    Spacer: {
      label: 'Espaço vazio',
      fields: { height: { type: 'number', label: 'Altura', min: 0, max: 200 } },
      defaultProps: { height: 24 },
      render: ({ height }) => <div style={{ height }} />,
    },
  },
};

const block = (type: keyof StudioProps, id: string, props: Record<string, unknown>) => ({ type, props: { id, ...props } });
const initialData: Data = {
  root: { props: { background: '#f7f8fa', primary: '#159985', width: 1152 } },
  content: [
    block('Header', 'header', { title: 'Calculadora de Impressos', subtitle: 'Calcule quantos impressos cabem em uma mídia de forma rápida e precisa', icon: '▣', titleSize: 32 }),
    block('ModeSwitch', 'mode', { first: 'Impressos por mídia', second: 'Mídias necessárias', active: 'first' }),
    block('Columns', 'columns', { gap: 32, left: [
      block('Card', 'input-card', { title: '', background: '#ffffff', foreground: '#1b2430', padding: 24, radius: 16, content: [
        block('ChoiceRow', 'media', { label: 'Tamanho da mídia', options: 'A4, A3, Metro², Personalizado', selected: 'A4' }),
        block('InputPair', 'media-dimensions', { label: 'Dimensões da mídia', first: 'Largura', second: 'Altura', unit: 'mm' }),
        block('ChoiceRow', 'orientation', { label: 'Orientação', options: 'Vertical, Horizontal', selected: 'Vertical' }),
        block('InputPair', 'print-dimensions', { label: 'Tamanho do impresso', first: 'Largura', second: 'Altura', unit: 'mm' }),
        block('ChoiceRow', 'shape', { label: 'Formato do impresso', options: 'Retangular, Circular', selected: 'Retangular' }),
        block('SingleInput', 'spacing', { label: 'Espaçamento', placeholder: '0', unit: 'mm' }),
        block('SingleInput', 'cost', { label: 'Custo da mídia', placeholder: '0,00', unit: 'R$' }),
        block('ActionRow', 'actions', { primary: 'Calcular', secondary: 'Limpar' }),
      ] }),
    ], right: [
      block('Card', 'preview-card', { title: '', background: '#ffffff', foreground: '#1b2430', padding: 24, radius: 16, content: [block('Preview', 'preview', { title: 'Prévia do layout', mediaLabel: 'Mídia A4', printLabel: 'Impresso', background: '#1c2732' })] }),
      block('Card', 'result-card', { title: 'Resultado', background: '#ffffff', foreground: '#1b2430', padding: 24, radius: 16, content: [
        block('Metric', 'metric-prints', { label: 'Impressos por mídia', value: '12', note: '3 colunas × 4 linhas', color: '#159985' }),
        block('Metric', 'metric-usage', { label: 'Aproveitamento', value: '87%', note: '13% de sobra', color: '#159985' }),
        block('Button', 'export', { label: 'Exportar PDF', background: '#159985', color: '#ffffff' }),
      ] }),
    ] }),
  ],
};

const STORAGE_KEY = 'calculadora-design-studio-v1';

function loadData(): Data {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Data;
  } catch { /* A fresh canvas is always available. */ }
  return initialData;
}

function downloadData(data: Data) {
  const blob = new Blob([JSON.stringify({ app: 'calculadora-de-impressos', version: 1, savedAt: new Date().toISOString(), design: data }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nova-interface-calculadora.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DesignStudio() {
  const initial = useRef<Data>(loadData());
  const latest = useRef<Data>(initial.current);
  const [saved, setSaved] = useState(false);

  return <div className="design-studio-app">
    <div className="design-studio-notice">
      <div><strong>Editor visual da calculadora</strong><span>Arraste blocos, clique para editar e teste a visão de celular. Seu desenho fica salvo neste navegador.</span></div>
      <div className="design-studio-tools">
        <a href="#/" target="_blank" rel="noreferrer">Ver app atual</a>
        <button type="button" onClick={() => downloadData(latest.current)}>Baixar desenho</button>
      </div>
    </div>
    {saved && <div className="design-studio-saved" role="status">Desenho baixado. Anexe o arquivo JSON nesta conversa para eu aplicar as mudanças.</div>}
    <Puck<StudioProps>
      config={config}
      data={initial.current}
      headerTitle="Nova interface da calculadora"
      dictionary={{ 'header-publish': 'Salvar e baixar' }}
      onChange={(data) => { latest.current = data; localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }}
      onPublish={async (data) => { latest.current = data; localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); downloadData(data); setSaved(true); }}
      viewports={[{ width: 375, height: 720, label: 'Celular' }, { width: 1280, height: 800, label: 'Desktop' }]}
    />
  </div>;
}
