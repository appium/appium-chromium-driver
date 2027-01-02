import {util} from 'appium/support.js';

import type {ChromiumDriver} from '../driver.js';

declare module '../driver.js' {
  interface ChromiumDriver {
    findElOrEls(...args: Parameters<typeof findElOrEls>): ReturnType<typeof findElOrEls>;
  }
}

/**
 * Find element(s) using the specified strategy and selector.
 * This is needed to make lookup by image working.
 *
 * @param strategy - The locator strategy to use
 * @param selector - The selector value
 * @param mult - Whether to find multiple elements
 * @param context - Optional context element ID
 * @returns Promise that resolves to the found element(s)
 */
export async function findElOrEls(
  this: ChromiumDriver,
  strategy: string,
  selector: string,
  mult: boolean,
  context?: string,
): Promise<any> {
  const endpoint = `/element${context ? `/${util.unwrapElement(context)}/element` : ''}${mult ? 's' : ''}`;
  const body = {
    using: strategy,
    value: selector,
  };
  return this.proxyCommand
    ? await this.proxyCommand(endpoint, 'POST', body)
    : await this.cd.jwproxy.command(endpoint, 'POST', body);
}
