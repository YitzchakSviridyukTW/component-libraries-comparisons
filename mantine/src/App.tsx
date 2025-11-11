import '@mantine/core/styles.css';
import { useState } from 'react';
import { Button, MantineProvider } from '@mantine/core';

const BUTTON_COUNT = 500;

function App() {
  const [visible, setVisible] = useState(false);

  return (
    <MantineProvider>
      <div className="bg-blue-500">
        <Button onClick={() => setVisible((x) => !x)}>
          Buttons are {visible ? 'visible' : 'not visible'}
        </Button>
      </div>
      {visible && (
        <div>
          {Array.from({ length: BUTTON_COUNT }).map((_, i) => (
            <Button key={i}>Button {i}</Button>
          ))}
        </div>
      )}
    </MantineProvider>
  );
}

export default App;
