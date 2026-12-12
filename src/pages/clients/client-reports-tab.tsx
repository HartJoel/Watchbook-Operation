import { Download } from 'lucide-react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { useToast } from '../../components/toast';
import { formatDate } from '../../lib/format';
import { clientPublishedReports, type PublishedReportRecord } from '../../lib/mock-data';

export interface ClientReportsTabProps {
  clientId: string;
}

export function ClientReportsTab({ clientId }: ClientReportsTabProps) {
  const toast = useToast();
  const rows = clientPublishedReports.filter((r) => r.clientId === clientId);

  const columns: DataTableColumn<PublishedReportRecord>[] = [
    { key: 'period', header: 'Period', mono: true, render: (row) => row.period },
    { key: 'type', header: 'Type', render: (row) => row.type },
    { key: 'publishedBy', header: 'Published by', render: (row) => row.publishedBy },
    { key: 'date', header: 'Date', mono: true, render: (row) => formatDate(row.date) },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => toast.info(`Downloading ${row.period} ${row.type.toLowerCase()} (demo)`)}>
          <Download size={14} aria-hidden="true" />
          Download
        </Button>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(r) => r.id}
      shownCount={rows.length}
      totalCount={rows.length}
      emptyTitle="No reports published yet"
      emptyDescription="Reports you publish to this client will appear here."
    />
  );
}
