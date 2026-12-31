import { useTheoryLanguage } from '../../customHooks/useTheoryLanguage';
import LanguageSwitch from './LanguageSwitch';
import TheoryCarousel from './TheoryCarousel';
import { theoryByLanguage } from './localizedTheory';

const TheoryView = () => {
  const { language, changeLanguage } = useTheoryLanguage();

  return (
    <div lang={language} className="w-full max-w-6xl mx-auto px-4 space-y-10">
      <div className="flex justify-end mt-4">
        <LanguageSwitch language={language} onChange={changeLanguage} />
      </div>
      {theoryByLanguage[language].map((category) => (
        <TheoryCarousel
          key={category.id}
          title={category.title}
          topics={category.topics}
        />
      ))}
    </div>
  );
};

export default TheoryView;
