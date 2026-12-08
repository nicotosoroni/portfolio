import TheoryCarousel from './TheoryCarousel';
import { theoryData } from './theoryData';

const TheoryView = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 space-y-10">
      {theoryData.map((category) => (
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
