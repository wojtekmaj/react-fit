import { describe, expect, it } from 'vitest';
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

  it('fits within a fixed scroll container on a short page', async () => {
    const { container } = await render(
      <>
        <style>{'html { height: 24px; min-height: 0; }'}</style>
        <div
          style={{
            position: 'fixed',
            top: 40,
            left: 40,
            overflow: 'auto',
            height: 240,
            width: 240,
          }}
        >
          <div style={{ height: 20 }}>
            <Fit>
              <div data-fit-child style={{ height: 120, width: 120 }} />
            </Fit>
          </div>
        </div>
      </>,
    );

    const child = container.querySelector('[data-fit-child]');

    expect(child?.clientHeight).toBe(120);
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
