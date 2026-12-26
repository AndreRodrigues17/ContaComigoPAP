import { useId, useState, type PointerEvent } from "react";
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

/**
 * A partir deste nº de pontos (ex.: 1200 meses) o gráfico fica "denso":
 * desenha só a linha, sem uma bolinha por ponto, e usa uma única zona para
 * o rato e o toque, em vez de uma por ponto. Assim continua rápido.
 */
const DENSE_THRESHOLD = 120;
/** Nº aproximado de paragens com a tecla Tab num gráfico denso. */
const DENSE_KEYBOARD_STOPS = 24;

const MARKER_SIZE = 4;
const HOVER_MARKER_SIZE = 6;
/** Nº máximo de rótulos do eixo X: em ecrãs largos e em ecrãs estreitos (telemóvel). */
const MAX_VISIBLE_LABELS = 6;
const MAX_VISIBLE_LABELS_NARROW = 4;
/** Distância mínima (fração do eixo) entre um rótulo do meio e o primeiro ou o último, para não se tocarem. */
const MIN_EDGE_GAP = 0.17;
const MIN_EDGE_GAP_NARROW = 0.28;
/**
 * Intervalos "redondos" entre rótulos: os meses contam-se em trimestres,
 * semestres e anos (3, 6, 12…); os anos em 5, 10, 20… (ex.: Ano 1, 10, 20, 25).
 */
const NICE_STEPS_MONTHS = [1, 2, 3, 6, 12, 24, 60, 120, 240, 600];
const NICE_STEPS_DEFAULT = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500];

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
 * Escolhe quais índices do eixo X mostram rótulo, sem passar de `max`.
 * O primeiro e o último aparecem sempre; os do meio ficam a intervalos
 * regulares e redondos (ex.: Mês 1, 5, 10, 15, 18), a partir do número
 * que cada rótulo tem no fim ("Mês 5", "Ano 10"). Rótulos sem número usam
 * a posição na lista.
 */
function pickVisibleLabelIndexes(labels: string[], max: number, minEdgeGap: number): Set<number> {
  const count = labels.length;
  if (count <= max) {
    return new Set(Array.from({ length: count }, (_, index) => index));
  }
  const numbers = labels.map((label) => {
    const match = /(-?\d+)\s*$/.exec(label);
    return match === null ? null : Number(match[1]);
  });
  // Um primeiro rótulo sem número (ex.: "Hoje" antes de "Ano 1") conta como o anterior ao segundo.
  const second = numbers[1];
  if (numbers[0] === null && second !== null && second !== undefined && numbers.slice(1).every((value) => value !== null)) {
    numbers[0] = second - 1;
  }
  const values = numbers.every((value) => value !== null) ? (numbers as number[]) : labels.map((_, index) => index + 1);
  const first = values[0] ?? 0;
  const last = values[count - 1] ?? count;

  const steps = labels[0]?.startsWith("Mês") === true ? NICE_STEPS_MONTHS : NICE_STEPS_DEFAULT;
  for (const step of steps) {
    // Intervalo mais curto do que a folga das pontas: ficaria irregular (ex.: Ano 1, 4, 6, 10).
    if (step < (last - first) * minEdgeGap) continue;
    const middle: number[] = [];
    values.forEach((value, index) => {
      if (index === 0 || index === count - 1) return;
      // Fora do intervalo regular, ou demasiado perto das pontas para caber.
      if (value % step !== 0) return;
      // O primeiro e o último rótulo ocupam espaço só para um lado; um
      // rótulo do meio demasiado perto deles ficaria colado (ex.: "Ano 1 Ano 2").
      const minGap = (last - first) * minEdgeGap;
      if (value - first < minGap || last - value < minGap) return;
      middle.push(index);
    });
    if (middle.length + 2 <= max) {
      return new Set([0, ...middle, count - 1]);
    }
  }
  return new Set([0, count - 1]);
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
  const paddingBottom = 10;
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

  const visibleLabelIndexes = pickVisibleLabelIndexes(xLabels, MAX_VISIBLE_LABELS, MIN_EDGE_GAP);
  const narrowLabelIndexes = pickVisibleLabelIndexes(xLabels, MAX_VISIBLE_LABELS_NARROW, MIN_EDGE_GAP_NARROW);
  const activePoint = activeIndex !== null ? xLabels[activeIndex] : undefined;

  // Caixa de valores: desliza para o lado conforme a posição do ponto, para nunca
  // sair do gráfico, e abre para baixo nos pontos altos, para não tapar o resultado.
  const tooltipLeft = activeIndex !== null ? (toX(activeIndex) / width) * 100 : 0;
  const tooltipTop =
    activeIndex !== null ? (toY(series[0]?.points[activeIndex]?.y ?? minValue) / height) * 100 : 0;
  const tooltipBelow = tooltipTop < 50;

  const dense = xLabels.length > DENSE_THRESHOLD;
  // Num gráfico denso, só alguns pontos recebem foco com Tab (sempre o primeiro e o último).
  const keyboardStep = dense ? Math.ceil(xLabels.length / DENSE_KEYBOARD_STOPS) : 1;
  const isKeyboardStop = (index: number): boolean =>
    !dense || index % keyboardStep === 0 || index === xLabels.length - 1;

  // Ponto mais próximo do rato/dedo, a partir da posição horizontal no SVG.
  const handlePointer = (event: PointerEvent<SVGRectElement>): void => {
    const svg = event.currentTarget.ownerSVGElement;
    if (svg === null || stepX === 0) return;
    const box = svg.getBoundingClientRect();
    const svgX = ((event.clientX - box.left) / box.width) * width;
    const index = Math.round((svgX - paddingLeft) / stepX);
    setActiveIndex(Math.min(xLabels.length - 1, Math.max(0, index)));
  };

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
                  (!dense || index === activeIndex) &&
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

          {/* Zonas de interação: uma faixa vertical invisível por ponto, focável por
              teclado e reativa ao rato, para mostrar a legenda de valores (tooltip)
              sem depender de acertar exatamente num marcador pequeno. */}
          {dense && (
            <rect
              x={paddingLeft - stepX / 2}
              y={paddingTop}
              width={chartWidth + stepX}
              height={chartHeight}
              fill="transparent"
              className="line-chart__hit-area"
              aria-hidden="true"
              onPointerMove={handlePointer}
              onPointerDown={handlePointer}
            />
          )}
          {xLabels.map((label, index) =>
            isKeyboardStop(index) && (
            <rect
              key={`hit-${label}-${index}`}
              x={toX(index) - ((stepX || chartWidth) * keyboardStep) / 2}
              y={paddingTop}
              width={(stepX || chartWidth) * keyboardStep}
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
              // No gráfico denso o rato usa a zona única acima; estas só servem o teclado.
              pointerEvents={dense ? "none" : undefined}
            />
            ),
          )}
        </svg>

        {activeIndex !== null && activePoint !== undefined && (
          <div
            id={tooltipId}
            role="tooltip"
            className="line-chart__tooltip"
            style={{
              left: `${tooltipLeft}%`,
              top: `${tooltipTop}%`,
              transform: `translate(-${tooltipLeft}%, ${tooltipBelow ? "0.75rem" : "calc(-100% - 0.75rem)"})`,
            }}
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
                  <span className="line-chart__tooltip-text">
                    {line.label}: <strong>{line.points[activeIndex]?.displayValue ?? "—"}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="line-chart__axis" aria-hidden="true">
        {xLabels.map((label, index) => {
          const inWide = visibleLabelIndexes.has(index);
          const inNarrow = narrowLabelIndexes.has(index);
          if (!inWide && !inNarrow) return null;
          const edge = index === 0 ? "start" : index === xLabels.length - 1 ? "end" : "middle";
          return (
            <span
              key={`${label}-${index}`}
              className={`line-chart__tick line-chart__tick--${edge} ${inWide ? "" : "line-chart__tick--narrow-only"} ${
                inNarrow ? "" : "line-chart__tick--wide-only"
              }`}
              style={{ left: `${(toX(index) / width) * 100}%` }}
            >
              {label}
            </span>
          );
        })}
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

      <p className="line-chart__hint">Toca num ponto do gráfico, ou passa o rato por cima, para veres o valor. Com o teclado, usa a tecla Tab.</p>

      {/* Um <table> não encolhe para 1px mesmo com a classe visually-hidden
          (mantém a largura do conteúdo), por isso a classe é aplicada a
          este wrapper em vez de diretamente na tabela. */}
      <div className="visually-hidden">
        <table>
          <caption>{title}: os mesmos dados em tabela</caption>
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
