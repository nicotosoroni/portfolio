import Carousel from '../../components/Carousel';
import { useTheoryLanguage } from '../../customHooks/useTheoryLanguage';
import LanguageSwitch from './LanguageSwitch';
import TheoryCard from './TheoryCard';
import { theoryByLanguage } from './localizedTheory';

const COLUMN_BREAKPOINTS = ['(min-width: 768px)', '(min-width: 1024px)'];

const TheoryView = () => {
  const { language, changeLanguage } = useTheoryLanguage();

  return (
    <div lang={language} className="w-full max-w-6xl mx-auto px-4 space-y-10">
      <div className="flex justify-end mt-4">
        <LanguageSwitch language={language} onChange={changeLanguage} />
      </div>
      {theoryByLanguage[language].map((category) => (
        <Carousel
          key={category.id}
          title={category.title}
          items={category.topics}
          breakpoints={COLUMN_BREAKPOINTS}
          renderItem={(topic) => <TheoryCard topic={topic} />}
        />
      ))}
    </div>
  );
};

export default TheoryView;
