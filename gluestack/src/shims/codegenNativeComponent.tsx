import React from 'react';
import { View } from 'react-native';

type Options = { interfaceOnly?: boolean };

export default function codegenNativeComponent<Props = object>(
  componentName: string,
  options?: Options,
) {
  void options;

  const NativeStub = React.forwardRef<View, Props>((props, ref) => (
    <View {...(props as object)} ref={ref} />
  ));

  NativeStub.displayName = componentName;

  return NativeStub as unknown as React.ComponentType<Props>;
}
