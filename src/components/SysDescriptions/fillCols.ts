import type { DescriptionsProps } from 'antd';
import type { SysDescriptionsColumnType } from './types';
import type { SysFormFieldsSource } from '../SysForm/types';
import { isNumber } from 'lodash-es';
import { compact } from 'lodash-es';
import { replace } from 'lodash-es';
import { isNil } from '@/utils';

// 动态列：按 metadata.fields / metadata.properties 重写列（显隐 / 标题）
export const fillCol = (
  col: SysDescriptionsColumnType,
  metadata?: SysFormFieldsSource,
): SysDescriptionsColumnType | null => {
  // 设备属性列：按 metadata.properties 重写
  const property = col?.dynamicProperty;
  if (!isNil(property) && property !== !1) {
    // metadata 未返回时与其他动态列一致：未声明即隐藏
    if (isNil(metadata)) return null;
    const properties = metadata?.['properties'];
    // metadata 无 properties（如未配置或查询为空）：未声明即隐藏，避免退化为全部显示
    if (isNil(properties)) return null;
    const key = property === !0 ? col?.dataIndex : property;
    const conf = properties?.[String(key)];
    if (!conf || conf?.['show'] === !1) return null;
    return {
      ...col,
      title: conf?.['label'] ?? col?.title,
      span: conf?.['span'] ?? col?.span,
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
    span: conf?.['span'] ?? col?.span,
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

// 动态列显隐后重排 span：按当前行剩余宽度裁剪，保证每行 span 和不超过 column
export const fillSpans = (
  columns: SysDescriptionsColumnType[],
  column?: DescriptionsProps['column'],
): SysDescriptionsColumnType[] => {
  // 响应式断点 column 无法按单一数值重排，原样返回
  if (!isNil(column) && !isNumber(column)) return columns;
  const width = column ?? 3;
  let remaining = width;
  return columns?.map((col) => {
    const desired = col?.span || 1;
    const span = Math.min(desired, remaining);
    remaining -= span;
    if (remaining === 0) remaining = width;
    return span === desired ? col : {
      ...col,
      span,
    };
  });
};
