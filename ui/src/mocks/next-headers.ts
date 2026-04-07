export function headers() {
  return new Headers({
    'x-kb-id': 'dev-kb-id',
  });
}

export function cookies() {
  return {
    get: () => undefined,
    getAll: () => [],
    set: () => {},
    delete: () => {},
  };
}
