import type { SysDescriptionsProps } from './types';
import { useMemo } from 'react';
import { useState } from 'react';
import { ProDescriptions } from '@ant-design/pro-components';
import { ProCard } from '@ant-design/pro-components';
import { hasValue } from '@/utils';
import { fillSpans } from './fillCols';
import { fillCols } from './fillCols';
import { filterDescriptionsCols } from './filterCols';
import clsx from 'clsx';
import './index.scss';

const SysDescriptions = (
  props: SysDescriptionsProps,
) => {
  const {
    className: cls,
    bordered,
    title,
    metadataKey,
    metadata,
    columns,
    column,
    onDataSourceChange,
    ...descriptionsProps
  } = props;

  // 内建提取的字段配置源
  const [source, setSource] = useState();

  // 外部 metadata 优先，其次用内建提取
  const $metadata = useMemo(() => {
    if (hasValue(metadata)) {
      return metadata;
    } else return source;
  }, [metadata, source]);

  // 动态字段：按 metadata 重写列（显隐 / 标题），未声明即隐藏，并按可见列补齐 span
  const $cols = useMemo(() => (
    fillSpans(filterDescriptionsCols(fillCols($metadata, columns)), column)
  ), [$metadata, columns, column]);

  // 渲染输出
  return (<ProCard
    className={clsx('sys-descriptions', cls)}
    title={title}
    bordered={bordered}>
    <ProDescriptions
      {...descriptionsProps}
      columns={$cols}
      column={column}
      onDataSourceChange={(data) => {
        metadataKey && setSource(data?.[metadataKey]);
        onDataSourceChange?.(data);
      }} />
  </ProCard>);
};

SysDescriptions.defaultProps = {
  bordered: !0,
};

export default SysDescriptions;
