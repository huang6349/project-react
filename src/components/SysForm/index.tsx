import type { SysFormProps } from './types';
import { useMemo } from 'react';
import { ProCard } from '@ant-design/pro-components';
import { fillCols } from './fillCols';
import SchemaForm from './SchemaForm';
import clsx from 'clsx';

const SysForm = (
  props: SysFormProps,
) => {
  const {
    className: cls,
    bordered,
    ghost,
    cardProps,
    metadata,
    columns,
    ...formSchema
  } = props;

  // 动态字段：按 metadata.fields 重写列（显隐 / 标题 / 必填），未声明即隐藏
  const $cols = useMemo(() => (
    fillCols(metadata, columns)
  ), [metadata, columns]);

  // 表单属性：列使用重写后的 $cols
  const $formSchema = {
    ...formSchema,
    columns: $cols,
  };

  return (<ProCard
    className={clsx('sys-form', cls)}
    bordered={bordered}
    ghost={ghost}
    {...cardProps}>
    <SchemaForm {...$formSchema} />
  </ProCard>);
};

SysForm.SchemaForm = SchemaForm;

SysForm.defaultProps = {
  bordered: !0,
  ghost: !1,
};

export default SysForm;
