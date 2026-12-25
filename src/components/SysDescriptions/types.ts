import type { ProDescriptionsItemProps } from '@ant-design/pro-descriptions';
import type { ProDescriptionsProps } from '@ant-design/pro-components';
import type { ProCardProps } from '@ant-design/pro-components';
import type { SysFormFieldsSource } from '../SysForm/types';

/** 描述列表列类型 */
export type SysDescriptionsColumnType = Omit<ProDescriptionsItemProps<any, any>, 'editable'> & {
  /** 动态属性键（true 时按 dataIndex 自动取 key，查找 metadata.properties 重写显隐 / 标题） */
  dynamicProperty?: boolean | string;
  /** 动态字段键（true 时按 dataIndex 自动取 key，查找 metadata.fields 时自动去除结尾 Tag） */
  dynamicField?: boolean | string;
};

/** 描述列表 Props */
export type SysDescriptionsProps = Omit<ProDescriptionsProps<any, any>, 'columns'> & {
  /** 是否显示边框（可选，默认 true） */
  bordered?: ProCardProps['bordered'];
  /** 标题 */
  title?: ProCardProps['title'];
  /** 字段配置源 key：从描述数据中提取（如 metadata），外部未传 metadata 时生效 */
  metadataKey?: string;
  /** 字段配置源（含 fields，如产品 device 配置 / 设备 metadata），存在时按 fields 重写列 */
  metadata?: SysFormFieldsSource;
  /** 列配置 */
  columns: SysDescriptionsColumnType[];
};
