import { useId, useState } from "react";
import "../styles/Estilo-graficos/LineChart.css";

export type LineChartPoint = {
  x: string;
  y: number;
  /** Texto já formatado a mostrar na tabela de dados (ex.: "1 250,00 €"). */
  displayValue: string;
};

export type LineChartSeries = {
  id: string;
  label: string;
  points: LineChartPoint[];
  /** Cor CSS (var(--color-...)) usada nesta linha. */
  colorVar: string;
  /** Padrão do traço, para não depender só da cor a distinguir séries. */
  dashArray?: string;
  /** Forma do marcador de cada ponto, para reforçar a distinção sem cor. */
  markerShape?: "circle" | "square" | "diamond";
};

type LineChartProps = {
  title: string;
  /** Rótulos comuns do eixo X (ex.: os anos), na mesma ordem dos pontos de cada série. */
  xLabels: string[];
  series: LineChartSeries[];
};

const MARKER_SIZE = 4;
const HOVER_MARKER_SIZE = 6;
/** Nº máximo de rótulos do eixo X mostrados de uma vez, para nunca ficarem amontoados uns nos outros. */
const MAX_VISIBLE_LABELS = 6;

function renderMarker(
  shape: LineChartSeries["markerShape"],
  x: number,
  y: number,
  colorVar: string,
  key: string,
  size: number = MARKER_SIZE,
) {
  const fill = `var(${colorVar})`;
  if (shape === "square") {
    return <rect key={key} x={x - size} y={y - size} width={size * 2} height={size * 2} fill={fill} />;
  }
  if (shape === "diamond") {
    return (
      <rect
        key={key}
        x={x - size}
        y={y - size}
        width={size * 2}
        height={size * 2}
        fill={fill}
        transform={`rotate(45 ${x} ${y})`}
      />
    );
  }
  return <circle key={key} cx={x} cy={y} r={size} fill={fill} />;
}

/**
 * Escolhe quais índices do eixo X mostram rótulo de texto, de forma a nunca
 * ultrapassar `MAX_VISIBLE_LABELS` — evita que dezenas de rótulos (ex.: 80
 * anos) fiquem sobrepostos e ilegíveis. O primeiro e o último ponto aparecem
 * sempre; os restantes são espaçados o mais uniformemente possível.
 */
function pickVisibleLabelIndexes(count: number): Set<number> {
  if (count <= MAX_VISIBLE_LABELS) {
    return new Set(Array.from({ length: count }, (_, index) => index));
  }
  const step = (count - 1) / (MAX_VISIBLE_LABELS - 1);
  const indexes = new Set<number>();
  for (let slot = 0; slot < MAX_VISIBLE_LABELS; slot += 1) {
    indexes.add(Math.round(slot * step));
  }
  return indexes;
}

/**
 * Gráfico de várias linhas em SVG, sem bibliotecas externas.
 * Responsivo (viewBox), interativo (tooltip ao passar o rato ou ao focar
 * cada ponto por teclado) e com alternativa textual completa: `aria-label`
 * descritivo por série, legenda com padrão/forma (não só cor) e uma tabela
 * de dados equivalente, visível só para leitores de ecrã.
 */
export function LineChart({ title, xLabels, series }: LineChartProps) {
  const width = 320;
  const height = 220;
  const paddingLeft = 18;
  const paddingRight = 18;
  const paddingTop = 16;
  const paddingBottom = 32;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const tooltipId = useId();

  const allValues = series.flatMap((line) => line.points.map((point) => point.y));
  const maxValue = Math.max(...allValues, 1);
  const minValue = Math.min(...allValues, 0);
  const valueRange = maxValue - minValue || 1;

  const stepX = xLabels.length > 1 ? chartWidth / (xLabels.length - 1) : 0;

  const toX = (index: number): number => paddingLeft + index * stepX;
  const toY = (value: number): number => paddingTop + chartHeight - ((value - minValue) / valueRange) * chartHeight;

  const visibleLabelIndexes = pickVisibleLabelIndexes(xLabels.length);
  const activePoint = activeIndex !== null ? xLabels[activeIndex] : undefined;

  const handleActivate = (index: number): void => setActiveIndex(index);
  const handleDeactivate = (): void => setActiveIndex(null);

  return (
    <figure className="line-chart">
      <figcaption className="line-chart__title">{title}</figcaption>
      <div className="line-chart__svg-wrapper">
        <svg
          className="line-chart__svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${title}. ${series
            .map((line) => `${line.label}: ${line.points.map((point) => `${point.x} ${point.displayValue}`).join(", ")}`)
            .join(". ")}`}
          onMouseLeave={handleDeactivate}
        >
          <line
            x1={paddingLeft}
            y1={height - paddingBottom}
            x2={width - paddingRight}
            y2={height - paddingBottom}
            stroke="var(--color-border-strong)"
            strokeWidth={1}
            aria-hidden="true"
          />

          {activeIndex !== null && (
            <line
              x1={toX(activeIndex)}
              y1={paddingTop}
              x2={toX(activeIndex)}
              y2={height - paddingBottom}
              stroke="var(--color-border-strong)"
              strokeWidth={1}
              strokeDasharray="3 3"
              aria-hidden="true"
            />
          )}

          {series.map((line) => {
            const pathD = line.points
              .map((point, index) => `${index === 0 ? "M" : "L"} ${toX(index)} ${toY(point.y)}`)
              .join(" ");
            return (
              <g key={line.id} aria-hidden="true">
                <path
                  d={pathD}
                  fill="none"
                  stroke={`var(${line.colorVar})`}
                  strokeWidth={2}
                  strokeDasharray={line.dashArray}
                />
                {line.points.map((point, index) =>
                  renderMarker(
                    line.markerShape,
                    toX(index),
                    toY(point.y),
                    line.colorVar,
                    `${line.id}-${index}`,
                    index === activeIndex ? HOVER_MARKER_SIZE : MARKER_SIZE,
                  ),
                )}
              </g>
            );
          })}

          {xLabels.map(
            (label, index) =>
              visibleLabelIndexes.has(index) && (
                <text
                  key={label}
                  x={toX(index)}
                  y={height - paddingBottom + 16}
                  textAnchor={index === 0 ? "start" : index === xLabels.length - 1 ? "end" : "middle"}
                  className="line-chart__label"
                  aria-hidden="true"
                >
                  {label}
                </text>
              ),
          )}

          {/* Zonas de interação: uma faixa vertical invisível por ponto, focável por
              teclado e reativa ao rato, para mostrar a legenda de valores (tooltip)
              sem depender de acertar exatamente num marcador pequeno. */}
          {xLabels.map((label, index) => (
            <rect
              key={`hit-${label}-${index}`}
              x={toX(index) - (stepX || chartWidth) / 2}
              y={paddingTop}
              width={stepX || chartWidth}
              height={chartHeight}
              fill="transparent"
              tabIndex={0}
              role="button"
              aria-label={`${label}: ${series.map((line) => `${line.label} ${line.points[index]?.displayValue ?? ""}`).join(", ")}`}
              aria-describedby={activeIndex === index ? tooltipId : undefined}
              onMouseEnter={() => handleActivate(index)}
              onFocus={() => handleActivate(index)}
              onBlur={handleDeactivate}
              className="line-chart__hit-area"
            />
          ))}
        </svg>

        {activeIndex !== null && activePoint !== undefined && (
          <div
            id={tooltipId}
            role="tooltip"
            className="line-chart__tooltip"
            style={{ left: `${(toX(activeIndex) / width) * 100}%`, top: `${(toY(series[0]?.points[activeIndex]?.y ?? minValue) / height) * 100}%` }}
          >
            <p className="line-chart__tooltip-heading">{activePoint}</p>
            <ul className="line-chart__tooltip-list">
              {series.map((line) => (
                <li key={line.id}>
                  <span
                    className={`line-chart__legend-swatch line-chart__legend-swatch--${line.markerShape ?? "circle"}`}
                    style={{ backgroundColor: `var(${line.colorVar})` }}
                    aria-hidden="true"
                  />
                  <span>
                    {line.label}: <strong>{line.points[activeIndex]?.displayValue ?? "—"}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ul className="line-chart__legend">
        {series.map((line) => (
          <li key={line.id} className="line-chart__legend-item">
            <span
              className={`line-chart__legend-swatch line-chart__legend-swatch--${line.markerShape ?? "circle"}`}
              style={{ backgroundColor: `var(${line.colorVar})` }}
              aria-hidden="true"
            />
            <span>{line.label}</span>
          </li>
        ))}
      </ul>

      <p className="line-chart__hint">Passa o rato ou usa as teclas de tabulação sobre o gráfico para ver os valores exatos de cada ponto.</p>

      {/* Um <table> não encolhe para 1px mesmo com a classe visually-hidden
          (mantém a largura do conteúdo), por isso a classe é aplicada a
          este wrapper em vez de diretamente na tabela. */}
      <div className="visually-hidden">
        <table>
          <caption>{title} — dados equivalentes ao gráfico</caption>
          <thead>
            <tr>
              <th scope="col">Série</th>
              {xLabels.map((label) => (
                <th scope="col" key={label}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {series.map((line) => (
              <tr key={line.id}>
                <td>{line.label}</td>
                {line.points.map((point, index) => (
                  <td key={`${line.id}-${index}`}>{point.displayValue}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
