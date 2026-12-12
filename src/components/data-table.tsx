import { ArrowDown, ArrowUp, ArrowUpDown, Rows2, Rows3, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { cn } from '../lib/cn';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { EmptyState } from './empty-state';
import { IconButton } from './icon-button';
import { Spinner } from './spinner';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  sortable?: boolean;
  mono?: boolean;
  align?: 'left' | 'right';
  width?: string;
}

export interface SavedFilterChip {
  key: string;
  label: string;
}

export interface SortState {
  key: string;
  direction: 'asc' | 'desc';
}

export type Density = 'comfortable' | 'compact';

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  onRowClick?: (row: T) => void;
  selectedRowId?: string | null;
  filterBar?: ReactNode;
  savedFilters?: SavedFilterChip[];
  activeSavedFilter?: string;
  onSavedFilterChange?: (key: string | undefined) => void;
  selectable?: boolean;
  selectedIds?: Set<string>;
  onSelectionChange?: (ids: Set<string>) => void;
  bulkActions?: ReactNode;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  shownCount: number;
  totalCount: number;
  hasMore?: boolean;
  onLoadMore?: () => void;
  loadingMore?: boolean;
}

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  loading = false,
  error,
  onRetry,
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  emptyAction,
  onRowClick,
  selectedRowId,
  filterBar,
  savedFilters,
  activeSavedFilter,
  onSavedFilterChange,
  selectable = false,
  selectedIds,
  onSelectionChange,
  bulkActions,
  sort,
  onSortChange,
  shownCount,
  totalCount,
  hasMore = false,
  onLoadMore,
  loadingMore = false,
}: DataTableProps<T>) {
  const [density, setDensity] = useState<Density>('comfortable');
  const rowHeight = density === 'comfortable' ? 'h-12' : 'h-9';
  const selected = selectedIds ?? new Set<string>();
  const allSelected = rows.length > 0 && rows.every((r) => selected.has(getRowId(r)));

  const toggleAll = () => {
    if (!onSelectionChange) return;
    onSelectionChange(allSelected ? new Set() : new Set(rows.map(getRowId)));
  };

  const toggleOne = (id: string) => {
    if (!onSelectionChange) return;
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectionChange(next);
  };

  const handleSort = (key: string) => {
    if (!onSortChange) return;
    if (sort?.key !== key) onSortChange({ key, direction: 'asc' });
    else onSortChange({ key, direction: sort.direction === 'asc' ? 'desc' : 'asc' });
  };

  return (
    <div className="flex flex-col rounded-card border border-border bg-surface">
      {(filterBar || savedFilters) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
          {filterBar}
          {savedFilters?.map((chip) => {
            const active = chip.key === activeSavedFilter;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => onSavedFilterChange?.(active ? undefined : chip.key)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-caption font-medium',
                  active ? 'border-primary bg-primary/10 text-primary' : 'border-border text-text-secondary hover:bg-surface-sunken',
                )}
              >
                {chip.label}
                {active && <X size={12} aria-hidden="true" />}
              </button>
            );
          })}
          <div className="ml-auto flex items-center gap-1 rounded-card border border-border p-0.5">
            <IconButton icon={<Rows2 size={16} />} label="Comfortable density" size={16} variant={density === 'comfortable' ? 'secondary' : 'ghost'} onClick={() => setDensity('comfortable')} />
            <IconButton icon={<Rows3 size={16} />} label="Compact density" size={16} variant={density === 'compact' ? 'secondary' : 'ghost'} onClick={() => setDensity('compact')} />
          </div>
        </div>
      )}

      {selectable && selected.size > 0 && (
        <div className="flex items-center gap-3 border-b border-border bg-tone-active-tint px-4 py-2 text-body-sm text-tone-active-fg">
          <span className="font-medium">{selected.size} selected</span>
          <div className="flex items-center gap-2">{bulkActions}</div>
          <button type="button" className="ml-auto text-text-tertiary hover:text-text" onClick={() => onSelectionChange?.(new Set())}>
            Clear
          </button>
        </div>
      )}

      <div className="overflow-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-surface-sunken text-label font-medium text-text-secondary shadow-e1">
            <tr>
              {selectable && (
                <th className="w-10 px-4 py-2">
                  <Checkbox label="Select all rows" hideLabel checked={allSelected} onChange={toggleAll} />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className={cn('px-4 py-2', col.width, col.align === 'right' && 'text-right')}>
                  {col.sortable ? (
                    <button type="button" onClick={() => handleSort(col.key)} className="inline-flex items-center gap-1 hover:text-text">
                      {col.header}
                      {sort?.key === col.key ? sort.direction === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} /> : <ArrowUpDown size={12} className="opacity-40" />}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="py-16 text-center">
                  <Spinner />
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="py-10">
                  <EmptyState title="Couldn't load this list" description={error} action={onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>} />
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)}>
                  <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const id = getRowId(row);
                return (
                  <tr
                    key={id}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      rowHeight,
                      'border-b border-border text-body text-text last:border-b-0',
                      onRowClick && 'cursor-pointer hover:bg-surface-sunken',
                      selectedRowId === id && 'bg-tone-active-tint',
                    )}
                  >
                    {selectable && (
                      <td className="w-10 px-4" onClick={(e) => e.stopPropagation()}>
                        <Checkbox label={`Select row ${id}`} hideLabel checked={selected.has(id)} onChange={() => toggleOne(id)} />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={col.key} className={cn('px-4', col.mono && 'font-mono', col.align === 'right' && 'text-right')}>
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {!loading && !error && rows.length > 0 && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <span className="text-body-sm text-text-secondary">
            Showing <span className="font-mono">{shownCount}</span> of <span className="font-mono">{totalCount}</span>
          </span>
          {hasMore && (
            <Button variant="secondary" size="sm" loading={loadingMore} onClick={onLoadMore}>
              Load more
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
