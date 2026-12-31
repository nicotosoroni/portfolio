import type { TheoryLanguage } from './localizedTheory';

const options: { id: TheoryLanguage; label: string; name: string }[] = [
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'en', label: 'EN', name: 'English' },
];

interface LanguageSwitchProps {
  language: TheoryLanguage;
  onChange: (language: TheoryLanguage) => void;
}

const LanguageSwitch = ({ language, onChange }: LanguageSwitchProps) => {
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={
        language === 'es' ? 'Idioma del contenido' : 'Content language'
      }
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          lang={option.id}
          aria-label={`${option.label} - ${option.name}`}
          aria-pressed={language === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
