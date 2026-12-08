import type { TheoryTopic } from './theoryData';

interface TheoryCardProps {
  topic: TheoryTopic;
}

const TheoryCard = ({ topic }: TheoryCardProps) => {
  return (
    <article className="h-full flex flex-col gap-3">
      <h3>{topic.title}</h3>
      <p>{topic.summary}</p>
      <ul className="exercises mt-auto">
        {topic.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
};

export default TheoryCard;
