import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';

import Fit from './Fit.js';

describe('<Fit /> component', () => {
  it('renders properly', async () => {
    const { container } = await render(
      <Fit>
        <span />
      </Fit>,
    );

    expect(container).toMatchSnapshot();
  });

  it('renders properly given mainAxis = "x"', async () => {
    const { container } = await render(
      <Fit mainAxis="x">
        <span />
      </Fit>,
    );

    expect(container).toMatchSnapshot();
  });

  it('renders properly given mainAxis = "y"', async () => {
    const { container } = await render(
      <Fit mainAxis="y">
        <span />
      </Fit>,
    );

    expect(container).toMatchSnapshot();
  });

  it('renders properly given React component as child', async () => {
    function Child() {
      return <span />;
    }

    const { container } = await render(
      <Fit>
        <Child />
      </Fit>,
    );

    expect(container).toMatchSnapshot();
  });

  it('disconnects the child style observer on unmount', async () => {
    const observe = vi.spyOn(MutationObserver.prototype, 'observe');
    const disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect');

    try {
      const { container, unmount } = await render(
        <Fit>
          <span data-fit-child />
        </Fit>,
      );

      const child = container.querySelector('[data-fit-child]');
      const call = observe.mock.calls.findIndex(([target]) => target === child);
      expect(call).toBeGreaterThanOrEqual(0);

      const observer = observe.mock.contexts[call];
      await unmount();

      expect(disconnect.mock.contexts).toContain(observer);
    } finally {
      observe.mockRestore();
      disconnect.mockRestore();
    }
  });

  it('renders properly given element with ref prop as child', async () => {
    const { container } = await render(
      <Fit>
        <span
          ref={() => {
            // Intentionally empty
          }}
        />
      </Fit>,
    );

    expect(container).toMatchSnapshot();
  });
});
