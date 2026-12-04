import type { ValueTypeMap } from '../types';
import { dictTag } from './DictTag';
import { dict } from './Dict';
import { qrcode } from './QrCode';
import { link } from './Link';

export const valueTypeMap: ValueTypeMap = {
  dictTag,
  dict,
  qrcode,
  link,
};
