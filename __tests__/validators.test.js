import {
  maskSecret,
  validateLogin,
  validatePayment,
  validateRegister,
} from '../src/utils/validators';

describe('Mobile Validators', () => {
  test('validates registration and login inputs', () => {
    const badReg = validateRegister({
      username: 'a',
      email: 'bad',
      password: '123',
    });
    expect(badReg.isValid).toBe(false);
    expect(badReg.errors.username).toBeTruthy();
    expect(badReg.errors.email).toBeTruthy();
    expect(badReg.errors.password).toBeTruthy();

    const goodReg = validateRegister({
      username: 'rahul_dev',
      email: 'Rahul@Example.com',
      password: 'password123',
    });
    expect(goodReg.isValid).toBe(true);
    expect(goodReg.sanitized.email).toBe('rahul@example.com');

    expect(validateLogin({ email: 'bad', password: '' }).isValid).toBe(false);
  });

  test('validates each payment type and includes only selected type fields', () => {
    const bank = validatePayment('Bank', {
      accountHolderName: 'Rahul Sharma',
      bankName: 'HDFC Bank',
      accountNumber: '123456789012',
      ifscCode: 'hdfc0000123',
      branchName: 'MG Road',
      upiId: 'ignored@upi',
    });
    expect(bank.isValid).toBe(true);
    expect(bank.payload.ifscCode).toBe('HDFC0000123');
    expect(bank.payload.upiId).toBeUndefined();

    expect(validatePayment('Paytm', { paytmNumber: '9876543210' }).isValid).toBe(true);
    expect(validatePayment('Paytm', { paytmNumber: '12345' }).isValid).toBe(false);

    expect(validatePayment('UPI', { upiId: 'User@OkAxis' }).payload.upiId).toBe('user@okaxis');
    expect(validatePayment('UPI', { upiId: 'invalid' }).isValid).toBe(false);

    expect(validatePayment('PayPal', { paypalEmail: 'Me@PayPal.com' }).isValid).toBe(true);
    expect(validatePayment('PayPal', { paypalEmail: 'bad' }).isValid).toBe(false);

    expect(
      validatePayment('USDT', {
        usdtAddress: 'TNPeeaaFB7K9cmo4uQpcU32zGK8G1NYqeL',
      }).isValid
    ).toBe(true);
    expect(
      validatePayment('USDT', {
        usdtAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
      }).isValid
    ).toBe(true);
    expect(validatePayment('USDT', { usdtAddress: 'bad-addr' }).isValid).toBe(false);
  });

  test('masks account number', () => {
    expect(maskSecret('123456789012', 4)).toBe('••••••••9012');
  });
});
