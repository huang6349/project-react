import type { SysProTableColumnType } from './types';
import type { SysFormFieldsSource } from '../SysForm/types';
import { compact } from 'lodash-es';
import { replace } from 'lodash-es';
import { isNil } from '@/utils';

// 动态列：按 metadata.fields / metadata.properties 重写列（显隐 / 标题）
export const fillCol = (
  col: SysProTableColumnType,
  metadata?: SysFormFieldsSource,
): SysProTableColumnType | null => {
  // 设备属性列：按 metadata.properties 重写
  const property = col?.dynamicProperty;
  if (!isNil(property) && property !== !1) {
    if (isNil(metadata)) return null;
    const properties = metadata?.['properties'];
    if (isNil(properties)) return null;
    const key = property === !0 ? col?.dataIndex : property;
    const conf = properties?.[String(key)];
    if (!conf || conf?.['show'] === !1) return null;
    return {
      ...col,
      title: conf?.['label'] ?? col?.title,
    };
  }
  // 常规动态字段：按 metadata.fields 重写
  const field = col?.dynamicField;
  if (isNil(field) || field === !1) return col;
  // 查找前去掉结尾 Tag
  const fieldKey = field === !0 ? col?.dataIndex : field;
  const conf = metadata?.['fields']?.[replace(String(fieldKey), /Tag$/, '')];
  if (!conf || conf?.['show'] === !1) return null;
  return {
    ...col,
    title: conf?.['label'] ?? col?.title,
  };
};

export const fillCols = (
  metadata: SysFormFieldsSource | undefined,
  columns: SysProTableColumnType[],
): SysProTableColumnType[] => (
  compact(columns?.map((col) => (
    fillCol(col, metadata)
  )))
);
