import { useCallback } from 'react';
import { useRef } from 'react';
import { useState } from 'react';
import { useSnapshot } from '@umijs/max';
import { proxy } from '@umijs/max';
import { snapshot } from '@umijs/max';
import { cloneDeep } from 'lodash-es';
import { difference } from 'lodash-es';
import { isFunction } from 'lodash-es';
import { keys } from 'lodash-es';

export type UsePageStoreOptions<T> = {
  // 自定义重置逻辑，入参当前状态
  onReset?: (currentState: T) => T;
};

// 页面级状态 store：快照订阅渲染，方法回写状态
const usePageStore = <T extends object>(
  initialState: T | (() => T),
  options: UsePageStoreOptions<T> = {},
) => {
  const {
    onReset,
  } = options;

  // ref 持有最新 onReset，resetStore 引用保持稳定
  const onResetRef = useRef(onReset);
  onResetRef.current = onReset;

  // 初始状态：工厂函数每次生成新对象，字面量深拷贝防共享引用
  const getInitialState = useCallback(() => {
    if (!isFunction(initialState)) {
      return cloneDeep(initialState);
    } else return initialState();
  }, []);

  // 懒初始化，组件生命周期内只创建一次
  const [store] = useState(() => proxy(getInitialState()));

  // 重置目标状态：优先自定义重置逻辑，否则回初始值
  const getResetState = useCallback(() => {
    if (onResetRef.current) {
      return onResetRef.current(store);
    } else return getInitialState();
  }, [getInitialState]);

  // 重置状态：先删掉初始状态中不存在的字段，再整体覆盖
  const resetStore = useCallback(() => {
    const newState = getResetState();
    const staleKeys = difference(keys(store), keys(newState));
    staleKeys.forEach(key => Reflect.deleteProperty(store, key));
    Object.assign(store, newState);
  }, [getResetState]);

  // 更新部分状态
  const setStore = useCallback((
    updates: Partial<T>,
  ) => {
    Object.assign(store, updates);
  }, []);

  // 设置单个字段
  const setField = useCallback(<K extends keyof T>(
    field: K,
    value: T[K],
  ) => {
    store[field] = value;
  }, []);

  // 取当前状态快照，不触发重渲染
  const getState = useCallback(() => (
    snapshot(store)
  ), []);

  const state = useSnapshot(store);

  return {
    state,
    store,
    resetStore,
    setStore,
    setField,
    getState,
  };
};

export default usePageStore;
