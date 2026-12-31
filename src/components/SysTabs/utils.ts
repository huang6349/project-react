import type { SysTabsItem } from './types';
import { isFunction } from 'lodash-es';

// 页签是否显示（disabled 或 invisible 为真则不显示）
export const isShown = (
  item: SysTabsItem,
) => {
  const {
    invisible,
    disabled,
  } = item || {};
  if (disabled) {
    return !1;
  } else if (isFunction(invisible)) {
    return !invisible();
  } else return !invisible;
};
