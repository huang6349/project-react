import type { ComponentProps } from 'react';
import type { TabsProps } from 'antd';
import type { ProCard } from '@ant-design/pro-components';

/** 标签页项（支持 invisible 显隐；disabled 同样不显示） */
export type SysTabsItem = NonNullable<TabsProps['items']>[number] & {
  /** 是否隐藏（可选，默认 false） */
  invisible?: boolean | (() => boolean);
};

/** 标签页配置 */
export type SysTabsTabs = Omit<NonNullable<ComponentProps<typeof ProCard>['tabs']>, 'items'> & {
  /** 页签列表 */
  items?: SysTabsItem[];
};

/** 标签页 Props */
export type SysTabsProps = Omit<ComponentProps<typeof ProCard>, 'tabs'> & {
  /** 是否隐藏（可选，默认 false） */
  invisible?: boolean | (() => boolean);
  /** 页签配置（items 支持 invisible 显隐、disabled 过滤） */
  tabs?: SysTabsTabs;
};
