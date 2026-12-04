import { useCallback } from 'react';
import { useMemo } from 'react';
import { UserOutlined } from '@ant-design/icons';
import { LockOutlined } from '@ant-design/icons';
import { SafetyOutlined } from '@ant-design/icons';
import { ProFormText } from '@ant-design/pro-components';
import { LoginForm } from '@ant-design/pro-components';
import { withAntd } from '@/hocs';
import { withResponse } from '@/hofs';
import { Footer } from '@/layouts/Footer';
import { VerifyModal } from './components';
import { useRequest } from 'alova/client';
import { useModel } from '@umijs/max';
import { useConfigs } from '@/hooks';
import { usePageStore } from '@/hooks';
import { history } from '@umijs/max';
import { safeToken } from '@/utils';
import { safeEq } from '@/utils';
import service from './service';
import styles from './index.scss';

const IndexPage = withAntd(() => {
  // 状态与 Hooks
  const {
    refresh,
  } = useModel('@@initialState');

  const {
    name,
    slogan,
  } = useConfigs();

  // 验证状态：滑块验证相关字段，失败时可整组复位
  const {
    state: snap,
    setField,
    resetStore,
  } = usePageStore({
    captchaVisible: !1,
    isVerified: !1,
    verifyToken: null,
  });

  const {
    captchaVisible,
    isVerified,
    verifyToken,
  } = snap;

  // 数据交互
  const {
    loading,
    send: authorize,
  } = useRequest((data) => (
    service.authorize(data)
  ), {
    immediate: !1,
  }).onSuccess(withResponse(async (data) => {
    const { id_token } = data ?? {};
    if (!id_token) return;
    await safeToken.set(id_token);
    await refresh();
    history.replace('/');
  })).onSuccess(({ data }) => {
    const {
      success,
    } = data ?? {};
    if (safeEq(success, !0)) return;
    // 要求重新验证验证码
    resetStore();
  });

  // 事件处理
  const handleFinish = useCallback((data) => {
    if (safeEq(isVerified, !0)) {
      authorize({ verifyToken, ...data });
    } else setField('captchaVisible', !0);
  }, [isVerified, verifyToken]);

  // 计算属性
  const searchConfig = useMemo(() => ({
    submitText: safeEq(isVerified, !1) ? '请先完成安全验证' : '登录',
  }), [isVerified]);

  const submitButtonProps = useMemo(() => ({
    icon: safeEq(isVerified, !1) && <SafetyOutlined />,
  }), [isVerified]);

  const submitter = useMemo(() => ({
    submitButtonProps,
    searchConfig,
  }), [
    submitButtonProps,
    searchConfig,
  ]);

  // 渲染输出
  return (<div className={styles['container']}>
    <div className={styles['content']}>
      <LoginForm
        contentStyle={{ width: 368 }}
        title={name}
        subTitle={slogan}
        loading={loading}
        submitter={submitter}
        onFinish={handleFinish}>
        <ProFormText
          placeholder='登录帐号'
          name='username'
          disabled={safeEq(isVerified, !1)}
          fieldProps={{
            prefix: <UserOutlined />,
            size: 'large',
          }} />
        <ProFormText.Password
          placeholder='登录密码'
          name='password'
          disabled={safeEq(isVerified, !1)}
          fieldProps={{
            prefix: <LockOutlined />,
            size: 'large',
          }} />
      </LoginForm>
    </div>
    <VerifyModal
      open={captchaVisible}
      title='安全验证'
      tips='请拖动滑块完成拼图'
      refreshText='刷新'
      onHide={(verified, token) => {
        setField('captchaVisible', !1);
        setField('isVerified', verified ?? !1);
        setField('verifyToken', token);
      }} />
    <Footer />
  </div>);
});

export default IndexPage;
