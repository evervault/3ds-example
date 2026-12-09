// The Evervault browser SDK is loaded from https://js.evervault.com/v2 in
// index.html. The @evervault/browser npm package is deprecated and ships no
// types, so this declares only the parts of the SDK that this example uses.

interface EvervaultEventTarget {
  on(event: string, callback: (payload: any) => void): void;
}

interface EvervaultCard extends EvervaultEventTarget {
  mount(selector: string): void;
  update(options: { theme: unknown }): void;
}

interface EvervaultThreeDSecure extends EvervaultEventTarget {
  mount(selector?: string): void;
}

interface EvervaultClient {
  ui: {
    card(options: { theme: unknown }): EvervaultCard;
    threeDSecure(sessionId: string): EvervaultThreeDSecure;
  };
}

interface Window {
  Evervault: new (teamId: string, appId: string) => EvervaultClient;
}
