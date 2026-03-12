import { FinicityAuthenticationPort } from '@/core/ports/FinicityAuthenticationPort';
//Enter Username at least 6 Characters
export class FinicityAuthenticationClient implements FinicityAuthenticationPort {
  async authenticate(
    partnerId: string,
    partnerSecret: string,
    appKey: string
  ): Promise<{ token: string }> {
    const response = await fetch(
      'https://api.finicity.com/aggregation/v2/partners/authentication',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Finicity-App-Key': appKey.trim(),
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          partnerId: partnerId.trim(),
          partnerSecret: partnerSecret.trim(),
        }),
      }
    );

    const raw = await response.text();
    console.log('AUTH status:', response.status);
    console.log('AUTH body:', raw);

    if (!response.ok) {
      throw new Error(`Authentication failed (${response.status}): ${raw}`);
    }

    const data = JSON.parse(raw);
    return { token: data.token };
  }

  async addTestCustomer(
    appKey: string,
    appToken: string,
    username: string
  ): Promise<{ id: string; username: string }> {
    const response = await fetch(
      'https://api.finicity.com/aggregation/v2/customers/testing',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Finicity-App-Key': appKey.trim(),
          'Finicity-App-Token': appToken.trim(),
        },
        body: JSON.stringify({
          username: username.trim(),
        }),
      }
    );

    const raw = await response.text();

    console.log('CREATE CUSTOMER status:', response.status);
    console.log('CREATE CUSTOMER body:', raw);
    console.log('finicity-request-id:', response.headers.get('finicity-request-id'));

    if (!response.ok) {
      throw new Error(`Add test customer failed (${response.status}): ${raw}`);
    }

    const data = JSON.parse(raw);
    return { id: data.id, username: data.username };
  }

  async generateConnectUrl(
    appKey: string,
    appToken: string,
    partnerId: string,
    customerId: string
  ): Promise<{ link: string }> {
    const response = await fetch(
      'https://api.finicity.com/connect/v2/generate',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Finicity-App-Key': appKey.trim(),
          'Finicity-App-Token': appToken.trim(),
        },
        body: JSON.stringify({
          partnerId: partnerId.trim(),
          customerId: customerId.trim(),
        }),
      }
    );

    const raw = await response.text();

    console.log('GENERATE CONNECT URL status:', response.status);
    console.log('GENERATE CONNECT URL body:', raw);

    if (!response.ok) {
      throw new Error(`Generate connect URL failed (${response.status}): ${raw}`);
    }

    const data = JSON.parse(raw);
    return { link: data.link };
  }
}