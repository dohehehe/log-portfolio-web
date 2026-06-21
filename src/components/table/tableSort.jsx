'use client';

import styles from './tableSort.module.css';

export const SORT_OPTIONS = {
  LATEST: 'latest',
  OLDEST: 'oldest',
  RANDOM: 'random',
};

const SORT_LABELS = [
  { value: SORT_OPTIONS.LATEST, label: '최신순' },
  { value: SORT_OPTIONS.OLDEST, label: '오래된순' },
  { value: SORT_OPTIONS.RANDOM, label: '무작위' },
];

export function shuffleArray(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function sortWorkLogs(items, sortOrder) {
  if (sortOrder === SORT_OPTIONS.RANDOM) {
    return shuffleArray(items);
  }

  return [...items].sort((a, b) => {
    const timeA = new Date(a.created_at).getTime();
    const timeB = new Date(b.created_at).getTime();

    return sortOrder === SORT_OPTIONS.OLDEST ? timeA - timeB : timeB - timeA;
  });
}

export default function TableSort({ value = SORT_OPTIONS.LATEST, onChange }) {
  return (
    <fieldset className={styles.sortFieldset}>
      {/* <legend className={styles.sortLegend}>정렬</legend> */}
      <div className={styles.sortOptions}>
        {SORT_LABELS.map(({ value: optionValue, label }) => (
          <label key={optionValue} className={styles.sortOption}>
            <input
              type="radio"
              name="table-sort"
              value={optionValue}
              checked={value === optionValue}
              onChange={() => onChange(optionValue)}
              className={styles.sortInput}
            />
            <span className={styles.sortLabel}>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
