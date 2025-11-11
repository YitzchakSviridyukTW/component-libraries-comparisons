import { View, styled } from '@tamagui/core';
import { Text, withStaticProperties, type SizeTokens } from '@tamagui/web';

const resolveToken = <Group extends Record<string, unknown>>(group: Group, token: SizeTokens) =>
  typeof token === 'string' && token in group ? group[token as keyof Group] : undefined;

const ButtonFrame = styled(View, {
  name: 'Button',
  backgroundColor: '$background',
  alignItems: 'center',
  flexDirection: 'row',

  variants: {
    size: {
      '...size': (name, { tokens }) => {
        const heightToken = resolveToken(tokens.size, name);
        const radiusToken = resolveToken(tokens.radius, name);
        const gapToken = resolveToken(tokens.space, name);
        const gapVal =
          typeof gapToken === 'object' && gapToken ? (gapToken as { val: number }).val * 0.2 : 0;

        return {
          height: heightToken,
          borderRadius: radiusToken,
          gap: gapVal,
        };
      },
    },
  } as const,
});

export const ButtonText = styled(Text, {
  name: 'ButtonText',
  color: '$color',
  userSelect: 'none',

  variants: {
    size: {
      '...fontSize': (name, { font }) => ({
        fontSize: font?.size[name],
      }),
    },
  } as const,
});

export const Button = withStaticProperties(ButtonFrame, {
  Text: ButtonText,
});
