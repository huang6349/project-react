import type { SysFormColumnType } from './types';
import type { SysFormFieldsSource } from './types';
import { compact } from 'lodash-es';
import { eq } from 'lodash-es';
import { isArray } from 'lodash-es';
import { replace } from 'lodash-es';
import { isNil } from '@/utils';

// 动态字段：按 metadata.fields 重写列（显隐 / 标题 / 必填），组内全隐藏时整行移除
export const fillCol = (
  col: SysFormColumnType,
  metadata?: SysFormFieldsSource,
): SysFormColumnType | null => {
  if (eq(col?.valueType, 'group') && isArray(col?.columns)) {
    const cols = compact(col?.columns?.map((child) => (
      fillCol(child, metadata)
    )));
    if (!cols?.length) return null;
    return {
      ...col,
      columns: cols,
    };
  }

  // 查找前去掉结尾 Tag
  const field = col?.dynamicField;
  if (isNil(field)) return col;
  const conf = metadata?.['fields']?.[replace(field, /Tag$/, '')];
  if (!conf || conf?.['show'] === !1) return null;
  return {
    ...col,
    title: conf?.['label'] ?? col?.title,
    required: conf?.['required'] === !0,
  };
};

export const fillCols = (
  metadata: SysFormFieldsSource | undefined,
  columns: SysFormColumnType[],
): SysFormColumnType[] => (
  compact(columns?.map((col) => (
    fillCol(col, metadata)
  )))
);
