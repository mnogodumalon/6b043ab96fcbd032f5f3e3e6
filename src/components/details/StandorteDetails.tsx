import type { Standorte } from '@/types/app';
import { APP_IDS } from '@/types/app';
import { extractRecordId } from '@/services/livingAppsService';
import {
  RecordSection, RecordField, RecordRelation, RecordAttachments,
} from '@/components/widgets/RecordView';
import { t, appLabel, fieldLabel } from '@/i18n';
import { usePermissions } from '@/lib/permissions';

export interface StandorteDetailsProps {
  /** Der Record — enriched oder roh; alle Felder werden hier gerendert. */
  record: Standorte;
}

export function StandorteDetails({
  record,
}: StandorteDetailsProps) {
  // attachments are a write to this record — read-only without the platform right
  const perms = usePermissions();
  return (
    <>
      <RecordSection title={t('details')} cols={2}>
        <RecordField label={fieldLabel('standorte', 'bezeichnung')} value={record.fields.bezeichnung} format="text" />
      </RecordSection>

      <RecordAttachments appId={APP_IDS.STANDORTE} recordId={record.record_id} readOnly={!perms.canWrite('standorte')} />
    </>
  );
}
