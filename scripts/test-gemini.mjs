import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

try {
  loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url)));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const key = (process.env.API_GEMINI_KEY || process.env.GEMINI_API_KEY || '').trim();
const model = process.argv[2] || process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
const redact = (value) => String(value).split(key).join('[REDACTED]');

async function main() {
  if (!key) throw new Error('Thieu API_GEMINI_KEY hoac GEMINI_API_KEY trong .env.');

  console.log(`Dang test Gemini: ${model}...`);
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'Reply with exactly: GEMINI_OK' }] }],
        generationConfig: { maxOutputTokens: 64, temperature: 0 },
      }),
      signal: AbortSignal.timeout(30000),
    },
  );
  const data = await response.json();
  if (!response.ok) {
    const hints = {
      400: 'Kiem tra key va tham so request.',
      401: 'Key khong hop le.',
      403: 'Key bi chan hoac khong co quyen goi API.',
      404: 'Model khong kha dung. Thu model khac: npm run test:gemini -- TEN_MODEL',
      429: 'Het quota / vuot gioi han. Loi nay khong dong nghia key sai.',
    };
    throw new Error(`HTTP ${response.status}: ${data.error?.message || response.statusText}\n${hints[response.status] || ''}`);
  }
  const reply = data.candidates?.[0]?.content?.parts
    ?.filter((part) => !part.thought)
    .map((part) => part.text || '').join('').trim();
  if (!reply) throw new Error('API tra HTTP 200 nhung khong co text. Finish reason: ' + (data.candidates?.[0]?.finishReason || data.promptFeedback?.blockReason || 'unknown'));
  console.log('Thanh cong: key goi duoc Gemini.');
  console.log('Gemini:', redact(reply));
}

main().catch((error) => {
  console.error(key ? redact(error.message) : error.message);
  if (error.cause?.code) console.error('Network:', error.cause.code);
  process.exitCode = 1;
});
