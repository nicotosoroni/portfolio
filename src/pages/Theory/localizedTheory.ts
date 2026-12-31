import { theoryData } from './theoryData';
import type {
  TheoryCategory,
  TheoryCategoryId,
  TheoryTopic,
  TheoryTopicId,
} from './theoryData';
import { categoryTitlesEn, topicsEn } from './theoryData.en';

export type TheoryLanguage = 'es' | 'en';

const spanishData: readonly {
  id: TheoryCategoryId;
  title: string;
  topics: readonly (TheoryTopic & { id: TheoryTopicId })[];
}[] = theoryData;

// Built once so topic references stay stable between renders
export const theoryByLanguage: Record<
  TheoryLanguage,
  readonly TheoryCategory[]
> = {
  es: spanishData,
  en: spanishData.map(({ id, topics }) => ({
    id,
    title: categoryTitlesEn[id],
    topics: topics.map((topic) => ({ id: topic.id, ...topicsEn[topic.id] })),
  })),
};
