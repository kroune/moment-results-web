import type { Coverage as CoverageData } from '../types';

export function Coverage({ coverage }: { coverage: CoverageData }) {
  const mapped = coverage.logLines > 0 ? Math.round((coverage.mappedLines / coverage.logLines) * 100) : 100;
  return <footer className="coverage-footer">
    <details className="coverage-details">
      <summary>Покрытие журналов {mapped}%</summary>
      <div>
        <p>Файлов: {coverage.logFiles}. Строк: {coverage.logLines.toLocaleString('ru-RU')}. Сопоставлено: {coverage.mappedLines.toLocaleString('ru-RU')}.</p>
        <p>Не распознано: {coverage.unknownLines}. Дублей: {coverage.duplicateUpdates}.</p>
        {coverage.warnings.length > 0 && <ul>{coverage.warnings.map((warning, index) => <li key={index}>{warning}</li>)}</ul>}
      </div>
    </details>
  </footer>;
}
