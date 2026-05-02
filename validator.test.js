const { isValidPassword } = require('./validator');

describe('password validator', () => {

  test('valid password should return true', () => {
    const result = isValidPassword('Test1234');

    expect(result.valid).toBe(true);
    expect(result.reason).toBe('');
  });

  test('password shorter than 8 characters should fail', () => {
    const result = isValidPassword('Abc1234');

    expect(result.valid).toBe(false);
    expect(result.reason).toBe('Too short (min 8 characters)');
  });

  test('password without uppercase should fail', () => {
    const result = isValidPassword('password123');

    expect(result.valid).toBe(false);
    expect(result.reason).toBe('Must contain an uppercase letter');
  });

  test('password without number should fail', () => {
    const result = isValidPassword('Password');

    expect(result.valid).toBe(false);
    expect(result.reason).toBe('Must contain a number');
  });

  test('non string input should fail', () => {
    const result = isValidPassword(12345678);

    expect(result.valid).toBe(false);
    expect(result.reason).toBe('Password must be a string');
  });

  test('exactly 8 characters valid password should pass', () => {
    const result = isValidPassword('Abcd1234');

    expect(result.valid).toBe(true);
    expect(result.reason).toBe('');
  });

});