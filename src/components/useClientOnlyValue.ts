/** On native, the value is available immediately (no SSR). */
export function useClientOnlyValue<S, C>(_server: S, client: C): C {
  return client;
}
