const api = require('../dist/api.cjs');

describe('GitCat REST client', () => {
  let store, originalStorage, fetchSpy;
  beforeEach(() => {
    store = new Map();
    originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
      getItem: key => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: key => store.delete(key)
    }});
    fetchSpy = spyOn(globalThis, 'fetch');
  });
  afterEach(() => {
    if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage);
    else delete globalThis.localStorage;
  });
  const response = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

  it('stores and clears the session token', () => {
    expect(api.getToken()).toBeNull();
    api.setToken('test-token');
    expect(api.getToken()).toBe('test-token');
    api.clearToken();
    expect(api.getToken()).toBeNull();
  });
  it('sends the bearer token and returns repository data', async () => {
    api.setToken('test-token');
    fetchSpy.and.resolveTo(response(200, [{id: 7}]));
    expect(await api.listRepos()).toEqual([{id: 7}]);
    expect(fetchSpy).toHaveBeenCalledWith('https://gitcat.test/api/repos', jasmine.objectContaining({
      headers: jasmine.objectContaining({ Authorization: 'Bearer test-token' })
    }));
  });
  it('starts analysis with POST', async () => {
    fetchSpy.and.resolveTo(response(200, {job_id: 'a1', status: 'pending'}));
    expect(await api.startAnalysis(7)).toEqual({job_id: 'a1', status: 'pending'});
    expect(fetchSpy).toHaveBeenCalledWith('https://gitcat.test/api/repos/7/analyze', jasmine.objectContaining({method: 'POST'}));
  });
  it('returns null for a missing optional dashboard', async () => {
    fetchSpy.and.resolveTo(response(404, {error: 'Not found'}));
    expect(await api.getDashboard(7)).toBeNull();
  });
  it('does not swallow server errors', async () => {
    fetchSpy.and.resolveTo(response(500, {error: 'Server error'}));
    await expectAsync(api.getDashboard(7)).toBeRejectedWithError('Server error');
  });
  it('serializes chat messages as JSON', async () => {
    fetchSpy.and.resolveTo(response(200, {response: 'ok'}));
    expect(await api.sendChatMessage(3, 'Explain the repo')).toEqual({response: 'ok'});
    expect(fetchSpy).toHaveBeenCalledWith('https://gitcat.test/api/chat/message', jasmine.objectContaining({
      method: 'POST', body: JSON.stringify({session_id: 3, message: 'Explain the repo'})
    }));
  });
  it('does not send an Authorization header when logged out', async () => {
    fetchSpy.and.resolveTo(response(200, {repo_name: 'demo'}));
    await api.getPublicCard(7);
    const [, options] = fetchSpy.calls.mostRecent().args;
    expect(options.headers.Authorization).toBeUndefined();
  });
});
