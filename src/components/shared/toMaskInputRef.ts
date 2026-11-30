import type { ComponentProps, RefObject } from 'react';
import type MaskInput from 'react-native-mask-input';
import type { TextInputRef } from './useBtRef';

type MaskInputRef = ComponentProps<typeof MaskInput>['ref'];

// react-native-mask-input types its ref as `TextInput`, which the strict
// react-native types (0.87+) resolve to the component, not its instance.
export const toMaskInputRef = (ref: RefObject<TextInputRef | null>) =>
  ref as unknown as MaskInputRef;
