import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
const env = fs.readFileSync('.env.local','utf8');
const key = env.match(/^GEMINI_API_KEY\s*=\s*(.+)$/m)[1].trim().replace(/^['"]|['"]$/g,'');
const ai = new GoogleGenAI({ apiKey: key });
try {
  const pager = await ai.models.list({ config: { pageSize: 100 } });
  const names = [];
  for await (const m of pager) if (/flash/.test(m.name) && m.supportedActions?.includes('generateContent')) names.push(m.name.replace('models/',''));
  console.log('flash models:', names.join(', '));
} catch (e) { console.log('list error:', e.message?.slice(0,200)); }
for (const model of process.argv.slice(2)) {
  const t = Date.now();
  try {
    const r = await ai.models.generateContent({ model, contents: 'Say OK', config: { maxOutputTokens: 20 } });
    console.log(model, '->', JSON.stringify(r.text), (Date.now()-t)+'ms');
  } catch (e) { console.log(model, 'ERROR', (Date.now()-t)+'ms', e.message?.slice(0,160)); }
}
