// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios', () => ({
  create: jest.fn(),
}));

describe('throttledGetDataFromApi', () => {
  const mockGet = jest.fn();

  beforeEach(() => {
    (axios.create as jest.Mock).mockReturnValue({ get: mockGet });
    mockGet.mockResolvedValue({ data: 'test data' });
    throttledGetDataFromApi.cancel();
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/test');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi('/test');

    expect(mockGet).toHaveBeenCalledWith('/test');
  });

  test('should return response data', async () => {
    const result = await throttledGetDataFromApi('/test');

    expect(result).toBe('test data');
  });
});
