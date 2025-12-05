import axios from "axios";

export function airtableClient(accessToken) {
  return axios.create({
    baseURL: "https://api.airtable.com/v0/",
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
}

// OAuth token exchange
export async function exchangeCode(code) {
  const url = "https://airtable.com/oauth2/v1/token";

  const data = {
    grant_type: "authorization_code",
    code,
    client_id: process.env.AIRTABLE_CLIENT_ID,
    client_secret: process.env.AIRTABLE_CLIENT_SECRET,
    redirect_uri: process.env.OAUTH_REDIRECT_URI
  };

  const res = await axios.post(url, data, {
    headers: { "Content-Type": "application/json" }
  });

  return res.data;
}
