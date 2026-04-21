import type { Preview } from '@storybook/nextjs-vite';
import '../src/styles/reset.css';
import '../src/styles/tokens.css';
import '../src/styles/tokens-dark.css';
import '../src/styles/tokens-duotone.css';
import '../src/styles/typography.css';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Light / Dark',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    brand: {
      name: 'Brand',
      description: 'Openpath / Duotone',
      defaultValue: 'openpath',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'openpath', title: 'Openpath' },
          { value: 'duotone', title: 'Duotone' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const { theme, brand } = context.globals;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.setAttribute('data-brand', brand);
      }
      return Story();
    },
  ],
};

export default preview;
