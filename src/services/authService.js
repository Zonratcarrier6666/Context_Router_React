export const authService = {
  async login(credentials) {
    const response = await fetch('https://app-interface-innpulse360-production.up.railway.app/api/v1/usuarios/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    return await response.json();
  },
};