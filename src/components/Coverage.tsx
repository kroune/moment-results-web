import type { Coverage as CoverageData } from '../types';

export function Coverage({ coverage }: { coverage: CoverageData }) {
  const mapped = coverage.logLines > 0 ? Math.round((coverage.mappedLines / coverage.logLines) * 100) : 100;
  return <footer className="coverage-footer">
    <div className="coverage-stats">
      <span>Покрытие журналов: <strong>{mapped}%</strong></span>
      <span>{coverage.logFiles} файлов</span>
      <span>{coverage.logLines.toLocaleString('ru-RU')} строк</span>
      {coverage.unknownLines > 0 && <span>{coverage.unknownLines} не распознано</span>}
      {coverage.duplicateUpdates > 0 && <span>{coverage.duplicateUpdates} дублей</span>}
    </div>
    <details className="coverage-details">
      <summary>Технические сведения{coverage.warnings.length > 0 ? ` · ${coverage.warnings.length} предупр.` : ''}</summary>
      <div>
        <p>Сопоставлено строк: {coverage.mappedLines.toLocaleString('ru-RU')} из {coverage.logLines.toLocaleString('ru-RU')}.</p>
        {coverage.warnings.length > 0 ? <ul>{coverage.warnings.map((warning, index) => <li key={index}>{warning}</li>)}</ul> : <p>Предупреждений нет.</p>}
      </div>
    </details>
  </footer>;
}
