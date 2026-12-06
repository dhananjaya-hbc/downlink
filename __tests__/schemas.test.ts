import { loginSchema, registerSchema } from '@/features/auth/schemas';

const validRegister = {
  firstName: 'Emily',
  username: 'emilys',
  email: 'emily@example.com',
  password: 'supersecret1',
  confirmPassword: 'supersecret1',
};

// Returns the first error message, or undefined when the input is valid
function firstError(result: {
  success: boolean;
  error?: { issues: { message: string }[] };
}) {
  return result.success ? undefined : result.error?.issues[0].message;
}

describe('loginSchema', () => {
  it('accepts the demo account', () => {
    expect(
      loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' }).success,
    ).toBe(true);
  });

  it('rejects a username shorter than 3 characters', () => {
    const result = loginSchema.safeParse({ username: 'em', password: 'emilyspass' });
    expect(firstError(result)).toBe('Username must be at least 3 characters');
  });

  it('rejects a password shorter than 6 characters', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: '123' });
    expect(firstError(result)).toBe('Password must be at least 6 characters');
  });
});

describe('registerSchema', () => {
  it('accepts valid input', () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...validRegister, email: 'not-an-email' });
    expect(firstError(result)).toBe('Enter a valid email address');
  });

  it('reports mismatched passwords on the confirmPassword field', () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      confirmPassword: 'different1',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['confirmPassword']);
      expect(result.error.issues[0].message).toBe('Passwords do not match');
    }
  });

  it('rejects a password with no digit', () => {
    const result = registerSchema.safeParse({
      ...validRegister,
      password: 'nodigitshere',
      confirmPassword: 'nodigitshere',
    });
    expect(firstError(result)).toBe('Password must contain a number');
  });
});
