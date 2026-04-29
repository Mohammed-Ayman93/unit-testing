const { isValidPassword } = require('./validator');

describe('isValidPassword', () => {

  test('should return valid true for a strong password', () => {
    expect(isValidPassword('Passws424ord1')).toEqual({
      valid: true,
      reason: ''
    });
  });

  test('should fail if password is too short', () => {
    expect(isValidPassword('Pa12A')).toEqual({
      valid: false,
      reason: 'Too short (min 8 characters)'
    });
  });

  test('should fail if password has no uppercase letter', () => {
    expect(isValidPassword('password1')).toEqual({
      valid: false,
      reason: 'Must contain an uppercase letter'
    });
  });

  test('should fail if password has no number', () => {
    expect(isValidPassword('Password')).toEqual({
      valid: false,
      reason: 'Must contain a number'
    });
  });

  test('should fail if password is not a string (number)', () => {
    expect(isValidPassword(12345678)).toEqual({
      valid: false,
      reason: 'Password must be a string'
    });
  });

  test('should fail if password is null', () => {
    expect(isValidPassword(null)).toEqual({
      valid: false,
      reason: 'Password must be a string'
    });
  });

  test('should fail if password is undefined', () => {
    expect(isValidPassword(undefined)).toEqual({
      valid: false,
      reason: 'Password must be a string'
    });
  });

  test('should accept shortest valid password (8 chars)', () => {
    expect(isValidPassword('Pass1234')).toEqual({
      valid: true,
      reason: ''
    });
  });

  test('should fail with empty string', () => {
    expect(isValidPassword('')).toEqual({
      valid: false,
      reason: 'Too short (min 8 characters)'
    });
  });

  test('should handle very long password', () => {
    const longPassword = 'Aqwe12r1rafasgaslqjnwfjr129384723949hhfjkasdbljkfbajsbdjfbaskd1';

    expect(isValidPassword(longPassword)).toEqual({
      valid: true,
      reason: ''
    });
  });

});