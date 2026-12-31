import type { SysTabsProps } from './types';
import { useMemo } from 'react';
import { ProCard } from '@ant-design/pro-components';
import { useLocation } from '@umijs/max';
import { useSnapshot } from '@umijs/max';
import { isFunction } from 'lodash-es';
import { isEmpty } from 'lodash-es';
import { set } from 'lodash-es';
import clsx from 'clsx';
import state from './index.state';
import { isShown } from './utils';

const SysTabs = (
  props: SysTabsProps,
) => {
  const {
    className: cls,
    invisible,
    tabs,
    ...cardProps
  } = props;

  // 按路由持久化激活页签
  const {
    pathname: namespace,
  } = useLocation();
  const snap = useSnapshot(state);

  // 组件是否隐藏（invisible 支持函数延迟计算）
  const hidden = useMemo(() => {
    if (isFunction(invisible)) {
      return invisible();
    } else return invisible;
  }, [invisible]);

  // 按 item 的 invisible、disabled 过滤页签
  const items = useMemo(() => (
    (tabs?.items || []).filter(isShown)
  ), [tabs?.items]);

  // 当前激活页签
  const {
    activeKey,
  } = snap[namespace] || {};

  // 渲染输出（全部页签不可见时不渲染）
  if (hidden || isEmpty(items)) {
    return null;
  } else return (<ProCard
    className={clsx('sys-tabs', cls)}
    bordered={!0}
    {...cardProps}
    tabs={{
      // activeKey 失效（指向已过滤页签）时回落到首个可见页签
      activeKey: items?.some((item) => (
        item?.key === activeKey
      )) ? activeKey : items?.[0]?.key,
      onChange(activeKey) {
        set(state, `${namespace}.activeKey`, activeKey);
      },
      ...tabs,
      items,
    }}
  />);
};

SysTabs.defaultProps = {
  invisible: !1,
};

export default SysTabs;
