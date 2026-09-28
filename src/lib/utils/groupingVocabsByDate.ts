import { formatDate } from '@/lib/utils/date';
import { Vocab } from '@/types/vocab';

export interface VocabGroup {
  dateLabel: string;
  items: Vocab[];
}

export const groupingVocabsByDate = (vocabs: Vocab[]): VocabGroup[] => {
  return vocabs.reduce<VocabGroup[]>((groups, vocab) => {
    const dateLabel = formatDate(vocab.createdAt);
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && lastGroup.dateLabel === dateLabel) {
      lastGroup.items.push(vocab);
    } else {
      groups.push({ dateLabel, items: [vocab] });
    }
    return groups;
  }, []);
};
