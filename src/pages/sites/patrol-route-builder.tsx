import { ArrowDown, ArrowUp, GripVertical, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { IconButton } from '../../components/icon-button';
import { InlineAlert } from '../../components/inline-alert';
import { TextField } from '../../components/text-field';
import type { CheckpointRecord, PatrolRouteRecord } from '../../lib/mock-data';

export interface PatrolRouteBuilderProps {
  route?: PatrolRouteRecord;
  siteCheckpoints: CheckpointRecord[];
  onCancel: () => void;
  onSave: (name: string, checkpointIds: string[], durationMinutes: number) => void;
}

export function PatrolRouteBuilder({ route, siteCheckpoints, onCancel, onSave }: PatrolRouteBuilderProps) {
  const [name, setName] = useState(route?.name ?? '');
  const [duration, setDuration] = useState(route?.durationMinutes ?? 40);
  const [order, setOrder] = useState<string[]>(route?.checkpointIds ?? []);
  const [dragId, setDragId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const byId = (id: string) => siteCheckpoints.find((c) => c.id === id);
  const available = siteCheckpoints.filter((c) => !order.includes(c.id));

  const addCheckpoint = (id: string) => setOrder((prev) => [...prev, id]);
  const removeCheckpoint = (id: string) => setOrder((prev) => prev.filter((c) => c !== id));
  const move = (index: number, delta: number) => {
    setOrder((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleDrop = (targetId: string | null) => {
    if (!dragId) return;
    setOrder((prev) => {
      const withoutDragged = prev.filter((id) => id !== dragId);
      if (!targetId) return [...withoutDragged, dragId];
      const targetIndex = withoutDragged.indexOf(targetId);
      const next = [...withoutDragged];
      next.splice(targetIndex, 0, dragId);
      return next;
    });
    setDragId(null);
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSave(name, order, duration);
    }, 400);
  };

  return (
    <div className="flex flex-col gap-4">
      {route && (
        <InlineAlert tone="info" title={`Saving creates version ${route.version + 1}.`} description={`Past patrols keep version ${route.version}.`} />
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <TextField label="Route name" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label="Round duration (minutes)" type="number" mono value={duration} onChange={(e) => setDuration(Number(e.target.value))} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div
          className="rounded-card border border-border bg-surface p-3"
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => setDragId(null)}
        >
          <h3 className="mb-2 text-label font-medium text-text">Available checkpoints</h3>
          <ul className="flex flex-col gap-1.5">
            {available.length === 0 ? (
              <li className="text-body-sm text-text-tertiary">All checkpoints are in the route.</li>
            ) : (
              available.map((cp) => (
                <li
                  key={cp.id}
                  draggable
                  onDragStart={() => setDragId(cp.id)}
                  className="flex items-center gap-2 rounded-card border border-border bg-surface-sunken px-2.5 py-2 text-body-sm"
                >
                  <GripVertical size={14} className="cursor-grab text-text-tertiary" aria-hidden="true" />
                  <span className="flex-1 text-text">{cp.name}</span>
                  <span className="font-mono text-caption text-text-tertiary">{cp.code}</span>
                  <IconButton icon={<Plus size={14} />} label={`Add ${cp.name}`} size={16} onClick={() => addCheckpoint(cp.id)} />
                </li>
              ))
            )}
          </ul>
        </div>

        <div
          className="rounded-card border border-border bg-surface p-3"
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(null)}
        >
          <h3 className="mb-2 text-label font-medium text-text">Route order</h3>
          <ol className="flex flex-col gap-1.5">
            {order.length === 0 ? (
              <li className="text-body-sm text-text-tertiary">Add checkpoints from the left to build the route.</li>
            ) : (
              order.map((id, index) => {
                const cp = byId(id);
                if (!cp) return null;
                return (
                  <li
                    key={id}
                    draggable
                    onDragStart={() => setDragId(id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.stopPropagation();
                      handleDrop(id);
                    }}
                    className="flex items-center gap-2 rounded-card border border-border bg-surface-sunken px-2.5 py-2 text-body-sm"
                  >
                    <GripVertical size={14} className="cursor-grab text-text-tertiary" aria-hidden="true" />
                    <span className="font-mono text-caption text-text-tertiary">{index + 1}</span>
                    <span className="flex-1 text-text">{cp.name}</span>
                    <span className="font-mono text-caption text-text-tertiary">{cp.code}</span>
                    <IconButton icon={<ArrowUp size={14} />} label={`Move ${cp.name} up`} size={16} onClick={() => move(index, -1)} />
                    <IconButton icon={<ArrowDown size={14} />} label={`Move ${cp.name} down`} size={16} onClick={() => move(index, 1)} />
                    <IconButton icon={<X size={14} />} label={`Remove ${cp.name}`} size={16} onClick={() => removeCheckpoint(id)} />
                  </li>
                );
              })
            )}
          </ol>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-border pt-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button disabled={!name || order.length === 0} loading={saving} onClick={handleSave}>
          Save route
        </Button>
      </div>
    </div>
  );
}
