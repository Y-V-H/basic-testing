// Uncomment the code below and write your tests
import { getBankAccount, type BankAccount } from '.';

describe('BankAccount', () => {
  const initialBalance = 100;
  let account: BankAccount;
  let secondAccount: BankAccount;

  beforeEach(() => {
    account = getBankAccount(initialBalance);
    secondAccount = getBankAccount(initialBalance);
  });

  test('should create account with initial balance', () => {
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => account.withdraw(101)).toThrow(
      `Insufficient funds: cannot withdraw more than ${initialBalance}`,
    );
  });

  test('should throw error when transferring more than balance', () => {
    expect(() => account.transfer(101, secondAccount)).toThrow(
      `Insufficient funds: cannot withdraw more than ${initialBalance}`,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => account.transfer(90, account)).toThrow(`Transfer failed`);
  });

  test('should deposit money', () => {
    expect(account.deposit(100).getBalance()).toBe(200);
  });

  test('should withdraw money', () => {
    expect(account.withdraw(50).getBalance()).toBe(50);
  });

  test('should transfer money', () => {
    expect(account.transfer(50, secondAccount).getBalance()).toBe(50);
    expect(secondAccount.getBalance()).toBe(150);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(50);

    const result = await account.fetchBalance();
    expect(result).toBe(50);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(50);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(50);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    jest.spyOn(account, 'fetchBalance').mockResolvedValueOnce(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      'Synchronization failed',
    );
  });
});
