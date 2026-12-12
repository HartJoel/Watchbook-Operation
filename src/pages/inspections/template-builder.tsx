import { ArrowDown, ArrowUp, GripVertical, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { IconButton } from '../../components/icon-button';
import { InlineAlert } from '../../components/inline-alert';
import { Select } from '../../components/select';
import { Switch } from '../../components/switch';
import { TextField } from '../../components/text-field';
import type { InspectionQuestion, InspectionQuestionType, InspectionTemplateRecord } from '../../lib/mock-data';

const typeOptions: { value: InspectionQuestionType; label: string }[] = [
  { value: 'YES_NO', label: 'Yes/No' },
  { value: 'PASS_FAIL_NA', label: 'Pass/Fail/N/A' },
  { value: 'RATING_1_5', label: 'Rating 1–5' },
  { value: 'NUMBER', label: 'Number' },
  { value: 'TEXT', label: 'Text' },
  { value: 'PHOTO', label: 'Photo' },
];

function newQuestion(): InspectionQuestion {
  return { id: `q-${Date.now()}`, text: '', type: 'YES_NO', required: true, failCreatesFinding: false };
}

function PreviewControl({ type }: { type: InspectionQuestionType }) {
  switch (type) {
    case 'YES_NO':
      return (
        <div className="flex gap-2">
          <span className="rounded-card border border-border-strong px-3 py-1.5 text-body-sm">Yes</span>
          <span className="rounded-card border border-border-strong px-3 py-1.5 text-body-sm">No</span>
        </div>
      );
    case 'PASS_FAIL_NA':
      return (
        <div className="flex gap-2">
          <span className="rounded-card border border-border-strong px-3 py-1.5 text-body-sm">Pass</span>
          <span className="rounded-card border border-border-strong px-3 py-1.5 text-body-sm">Fail</span>
          <span className="rounded-card border border-border-strong px-3 py-1.5 text-body-sm">N/A</span>
        </div>
      );
    case 'RATING_1_5':
      return (
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong text-body-sm">
              {n}
            </span>
          ))}
        </div>
      );
    case 'NUMBER':
      return <div className="h-9 w-24 rounded-card border border-border-strong" />;
    case 'TEXT':
      return <div className="h-16 w-full rounded-card border border-border-strong" />;
    case 'PHOTO':
      return <div className="flex h-20 w-20 items-center justify-center rounded-card border border-dashed border-border-strong text-caption text-text-tertiary">Photo</div>;
  }
}

export interface TemplateBuilderProps {
  template?: InspectionTemplateRecord;
  onCancel: () => void;
  onSave: (name: string, questions: InspectionQuestion[]) => void;
}

export function TemplateBuilder({ template, onCancel, onSave }: TemplateBuilderProps) {
  const [name, setName] = useState(template?.name ?? '');
  const [questions, setQuestions] = useState<InspectionQuestion[]>(template?.questions ?? []);
  const [selectedId, setSelectedId] = useState<string | null>(template?.questions[0]?.id ?? null);
  const [saving, setSaving] = useState(false);

  const selected = questions.find((q) => q.id === selectedId) ?? null;

  const updateSelected = (patch: Partial<InspectionQuestion>) => {
    setQuestions((prev) => prev.map((q) => (q.id === selectedId ? { ...q, ...patch } : q)));
  };

  const addQuestion = () => {
    const q = newQuestion();
    setQuestions((prev) => [...prev, q]);
    setSelectedId(q.id);
  };

  const removeQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const move = (index: number, delta: number) => {
    setQuestions((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const [dragId, setDragId] = useState<string | null>(null);
  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    setQuestions((prev) => {
      const next = prev.filter((q) => q.id !== dragId);
      const targetIndex = next.findIndex((q) => q.id === targetId);
      const dragged = prev.find((q) => q.id === dragId)!;
      next.splice(targetIndex, 0, dragged);
      return next;
    });
    setDragId(null);
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSave(name, questions);
    }, 400);
  };

  return (
    <div className="flex flex-col gap-4">
      {template && <InlineAlert tone="info" title={`Saving creates version ${template.version + 1}.`} description="Past inspections keep their questions." />}

      <TextField label="Template name" value={name} onChange={(e) => setName(e.target.value)} className="max-w-sm" />

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-card border border-border bg-surface p-3">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-label font-medium text-text">Questions</h3>
            <Button size="sm" variant="secondary" onClick={addQuestion}>
              <Plus size={14} aria-hidden="true" />
              Add
            </Button>
          </div>
          <ol className="flex flex-col gap-1.5">
            {questions.map((q, index) => (
              <li
                key={q.id}
                draggable
                onDragStart={() => setDragId(q.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(q.id)}
                onClick={() => setSelectedId(q.id)}
                className={`flex cursor-pointer items-center gap-2 rounded-card border px-2.5 py-2 text-body-sm ${selectedId === q.id ? 'border-primary bg-primary/10' : 'border-border bg-surface-sunken'}`}
              >
                <GripVertical size={14} className="cursor-grab text-text-tertiary" aria-hidden="true" />
                <span className="font-mono text-caption text-text-tertiary">{index + 1}</span>
                <span className="flex-1 truncate text-text">{q.text || 'Untitled question'}</span>
                <IconButton icon={<ArrowUp size={13} />} label="Move up" size={16} onClick={(e) => { e.stopPropagation(); move(index, -1); }} />
                <IconButton icon={<ArrowDown size={13} />} label="Move down" size={16} onClick={(e) => { e.stopPropagation(); move(index, 1); }} />
                <IconButton icon={<X size={13} />} label="Remove question" size={16} onClick={(e) => { e.stopPropagation(); removeQuestion(q.id); }} />
              </li>
            ))}
            {questions.length === 0 && <li className="text-body-sm text-text-tertiary">Add your first question.</li>}
          </ol>
        </div>

        <div className="rounded-card border border-border bg-surface p-3">
          <h3 className="mb-2 text-label font-medium text-text">Question settings</h3>
          {!selected ? (
            <p className="text-body-sm text-text-tertiary">Select a question to edit it.</p>
          ) : (
            <div className="flex flex-col gap-4">
              <TextField label="Question text" value={selected.text} onChange={(e) => updateSelected({ text: e.target.value })} />
              <Select label="Type" value={selected.type} onChange={(e) => updateSelected({ type: e.target.value as InspectionQuestionType })} options={typeOptions} />
              <Switch label="Required" checked={selected.required} onChange={(checked) => updateSelected({ required: checked })} />
              <Switch label="Fail creates a finding" checked={selected.failCreatesFinding} onChange={(checked) => updateSelected({ failCreatesFinding: checked })} />

              <div>
                <p className="mb-2 text-label font-medium text-text">Preview</p>
                <div className="mx-auto w-48 rounded-[20px] border border-border-strong bg-surface-sunken p-3">
                  <p className="mb-3 text-body-sm font-medium text-text">{selected.text || 'Untitled question'}</p>
                  <PreviewControl type={selected.type} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-border pt-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button disabled={!name || questions.length === 0} loading={saving} onClick={handleSave}>
          Save template
        </Button>
      </div>
    </div>
  );
}
