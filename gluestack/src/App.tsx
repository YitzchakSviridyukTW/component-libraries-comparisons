import './tailwind.css';
import { useState } from 'react';
import { GluestackUIProvider } from '@/ui/gluestack-ui-provider';
import { Button, ButtonText } from '@/ui/button';
// import { Text } from '@/ui/text';

const BUTTON_COUNT = 500;

function App() {
  const [visible, setVisible] = useState(true);

  return (
    <GluestackUIProvider mode="light">
      <div className="bg-blue-500">
        <Button onPress={() => setVisible((x) => !x)}>
          <ButtonText>Buttons are {visible ? 'visible' : 'not visible'}</ButtonText>
        </Button>
      </div>
      {visible && (
        <div>
          {Array.from({ length: BUTTON_COUNT }).map((_, i) => (
            <Button key={i}>
              <ButtonText>Text {i}</ButtonText>
            </Button>
          ))}
        </div>
      )}
    </GluestackUIProvider>
  );
}

export default App;
