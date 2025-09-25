// Future backend integration placeholder
export type ApiResponse<T> = { data: T };

export const api = {
  async get<T>(_url: string): Promise<ApiResponse<T>> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error('Not implemented');
  },
  async post<T>(_url: string, _body: unknown): Promise<ApiResponse<T>> {
    await new Promise(r => setTimeout(r, 200));
    throw new Error('Not implemented');
  }
};


