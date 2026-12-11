import "../styles/Estilo-graficos/BarChart.css";

export type BarChartBar = {
  id: string;
  label: string;
  value: number;
  /** Texto já formatado a mostrar por cima da barra (ex.: "12,50 €"). */
  displayValue: string;
};

type BarChartProps = {
  title: string;
  bars: BarChartBar[];
  /** Cor CSS (var(--color-...)) usada nas barras. */
  colorVar?: string;
};

/**
 * Gráfico de barras simples em SVG, sem bibliotecas externas.
 * Responsivo (viewBox) e com alternativa textual completa: além do
 * `aria-label` no gráfico, os valores também ficam disponíveis numa
 * tabela visualmente escondida mas lida por leitores de ecrã.
 */
export function BarChart({ title, bars, colorVar = "--color-primary" }: BarChartProps) {
  const maxValue = Math.max(...bars.map((bar) => bar.value), 1);
  const width = 320;
  const height = 200;
  const paddingBottom = 32;
  const paddingTop = 24;
  const chartHeight = height - paddingBottom - paddingTop;
  const barWidth = width / bars.length / 1.8;
  const gap = width / bars.length;

  return (
    <figure className="bar-chart">
      <figcaption className="bar-chart__title">{title}</figcaption>
      <svg
        className="bar-chart__svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title}: ${bars.map((bar) => `${bar.label} ${bar.displayValue}`).join(", ")}`}
      >
        <line
          x1={0}
          y1={height - paddingBottom}
          x2={width}
          y2={height - paddingBottom}
          stroke="var(--color-border-strong)"
          strokeWidth={1}
          aria-hidden="true"
        />
        {bars.map((bar, index) => {
          const barHeight = (bar.value / maxValue) * chartHeight;
          const x = index * gap + (gap - barWidth) / 2;
          const y = height - paddingBottom - barHeight;
          return (
            <g key={bar.id} aria-hidden="true">
              <rect x={x} y={y} width={barWidth} height={barHeight} fill={`var(${colorVar})`} rx={4} />
              <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" className="bar-chart__value">
                {bar.displayValue}
              </text>
              <text
                x={x + barWidth / 2}
                y={height - paddingBottom + 16}
                textAnchor="middle"
                className="bar-chart__label"
              >
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Um <table> não encolhe para 1px mesmo com a classe visually-hidden
          (mantém a largura do conteúdo), por isso a classe é aplicada a
          este wrapper em vez de diretamente na tabela. */}
      <div className="visually-hidden">
        <table>
          <caption>{title} — dados equivalentes ao gráfico</caption>
          <thead>
            <tr>
              <th scope="col">Categoria</th>
              <th scope="col">Valor</th>
            </tr>
          </thead>
          <tbody>
            {bars.map((bar) => (
              <tr key={bar.id}>
                <td>{bar.label}</td>
                <td>{bar.displayValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
