export type TablePeriod = "anos" | "meses";

type TablePeriodSwitchProps = {
  /** Nome único do grupo de opções (ex.: "poupanca-tabela"). */
  name: string;
  value: TablePeriod;
  onChange: (value: TablePeriod) => void;
  /** Texto antes das opções (por omissão "Ver por:"). */
  legend?: string;
};

const OPTIONS: Array<{ value: TablePeriod; label: string }> = [
  { value: "anos", label: "Anos" },
  { value: "meses", label: "Meses" },
];

/**
 * Escolha "Ver por: Anos / Meses" da tabela, só nas ferramentas que fazem
 * as contas mês a mês (Poupança e Crédito). Também serve para a unidade
 * do prazo do Crédito. Botões de opção nativos, por
 * isso funciona com teclado (setas) e leitores de ecrã sem código extra.
 */
export function TablePeriodSwitch({ name, value, onChange, legend = "Ver por:" }: TablePeriodSwitchProps) {
  return (
    <fieldset className="table-period-switch">
      <legend className="table-period-switch__legend">{legend}</legend>
      <div className="table-period-switch__options">
        {OPTIONS.map((option) => (
          <label key={option.value} className="table-period-switch__option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
