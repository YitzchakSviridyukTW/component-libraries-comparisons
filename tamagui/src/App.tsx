import { TamaguiProvider } from '@tamagui/core';
import { useState } from 'react';
import { config } from './tamagui.config';
import { Button } from './components/button';

const BUTTON_COUNT = 500;

function App() {
  const [visible, setVisible] = useState(false);

  return (
    <TamaguiProvider config={config}>
      <h1>Vite + React</h1>
      <div className="bg-blue-500">
        <Button size="$md" onPress={() => setVisible((x) => !x)} backgroundColor="red">
          <Button.Text size="$md">Buttons are {visible ? 'visible' : 'not visible'}</Button.Text>
        </Button>
      </div>
      {visible && (
        <div>
          {Array.from({ length: BUTTON_COUNT }).map((_, i) => (
            <Button key={i}>
              <Button.Text>Text {i}</Button.Text>
            </Button>
          ))}
        </div>
      )}
    </TamaguiProvider>
  );
}

export default App;
