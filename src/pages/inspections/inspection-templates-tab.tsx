import { useState } from 'react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { useToast } from '../../components/toast';
import { inspectionTemplates as templatesSeed, type InspectionQuestion, type InspectionTemplateRecord } from '../../lib/mock-data';
import { TemplateBuilder } from './template-builder';

const columns: DataTableColumn<InspectionTemplateRecord>[] = [
  { key: 'name', header: 'Name', render: (row) => <span className="font-medium text-text">{row.name}</span> },
  { key: 'questions', header: 'Questions', align: 'right', mono: true, render: (row) => row.questions.length },
  { key: 'version', header: 'Version', mono: true, render: (row) => `v${row.version}` },
  { key: 'usedBy', header: 'Used by', align: 'right', render: (row) => `${row.scheduleCount} schedule${row.scheduleCount === 1 ? '' : 's'}` },
];

export function InspectionTemplatesTab() {
  const toast = useToast();
  const [templates, setTemplates] = useState<InspectionTemplateRecord[]>(templatesSeed);
  const [editing, setEditing] = useState<InspectionTemplateRecord | 'new' | null>(null);

  if (editing) {
    return (
      <TemplateBuilder
        template={editing === 'new' ? undefined : editing}
        onCancel={() => setEditing(null)}
        onSave={(name, questions: InspectionQuestion[]) => {
          if (editing === 'new') {
            setTemplates((prev) => [...prev, { id: `tpl-${Date.now()}`, name, questions, version: 1, scheduleCount: 0 }]);
            toast.success('Template created');
          } else {
            setTemplates((prev) => prev.map((t) => (t.id === editing.id ? { ...t, name, questions, version: t.version + 1 } : t)));
            toast.success(`Saved as version ${editing.version + 1}`);
          }
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => setEditing('new')}>
          New template
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={templates}
        getRowId={(r) => r.id}
        onRowClick={setEditing}
        shownCount={templates.length}
        totalCount={templates.length}
        emptyTitle="No templates yet"
        emptyDescription="Build the first inspection template."
      />
    </div>
  );
}
