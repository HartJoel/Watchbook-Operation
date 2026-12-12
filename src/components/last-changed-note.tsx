import { formatDateTime } from '../lib/format';

export interface LastChangedNoteProps {
  name: string;
  date: string;
}

/** "Last changed by <name> · <date>", shown under a settings section so nothing is hidden. */
export function LastChangedNote({ name, date }: LastChangedNoteProps) {
  return (
    <p className="text-caption text-text-tertiary">
      Last changed by {name} &middot; {formatDateTime(date)}
    </p>
  );
}
