import type { SysDescriptionsColumnType } from './types';
import type { SysFormFieldsSource } from '../SysForm/types';
import { compact } from 'lodash-es';
import { replace } from 'lodash-es';
import { isNil } from '@/utils';

// 动态字段：按 metadata.fields 重写列（显隐 / 标题）
export const fillCol = (
  col: SysDescriptionsColumnType,
  metadata?: SysFormFieldsSource,
): SysDescriptionsColumnType | null => {
  // 查找前去掉结尾 Tag
  const field = col?.dynamicField;
  if (isNil(field)) return col;
  const conf = metadata?.['fields']?.[replace(field, /Tag$/, '')];
  if (!conf || conf?.['show'] === !1) return null;
  return {
    ...col,
    title: conf?.['label'] ?? col?.title,
  };
};

export const fillCols = (
  metadata: SysFormFieldsSource | undefined,
  columns: SysDescriptionsColumnType[],
): SysDescriptionsColumnType[] => (
  compact(columns?.map((col) => (
    fillCol(col, metadata)
  )))
);
