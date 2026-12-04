import type { ProRenderFieldPropsType } from '@ant-design/pro-components';
import type { QrCodeTextProps } from './types';
import { useState } from 'react';
import { Modal } from 'antd';
import { QRCode } from 'antd';
import { Tooltip } from 'antd';
import { Typography } from 'antd';
import { QrcodeOutlined } from '@ant-design/icons';

const QrCodeText = (
  props: QrCodeTextProps,
) => {
  const {
    text,
  } = props;
  const [open, setOpen] = useState(!1);

  const handleCancel = () => {
    setOpen(!1);
  };

  return (<>
    <span className='flex items-center gap-2'>
      <span className='min-w-0 truncate'>
        {text ?? '-'}
      </span>
      {text && (<Tooltip title='查看二维码'>
        <Typography.Link
          className='inline-flex items-center'
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!0);
          }}>
          <QrcodeOutlined />
        </Typography.Link>
      </Tooltip>)}
    </span>
    <Modal
      title='二维码'
      open={open}
      footer={null}
      centered={!0}
      width={260}
      maskClosable={!1}
      destroyOnHidden={!0}
      onCancel={handleCancel}>
      <div className='flex justify-center py-1'>
        <QRCode
          value={text ?? ''}
          size={212}
          bordered={!1} />
      </div>
    </Modal>
  </>);
};

export const qrcode: ProRenderFieldPropsType = ({
  render: (text) => (<QrCodeText
    text={text}
  />),
});
