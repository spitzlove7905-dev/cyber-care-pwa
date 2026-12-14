// Fixed upstream: visitors cannot select a URL or access administrative routes.
import manualIncidents from './_manual-incidents.js';

// Manual records (major personal-information leaks) are kept separate from the
// upstream automatic collection and merged only at read time, so removing this
// merge restores the previous behaviour exactly.
function mergeManualIncidents(payload) {
 if (!payload || !Array.isArray(payload.incidents)) return payload;
 const seenIds = new Set(payload.incidents.map(r => r && r.id).filter(Boolean));
 const seenEvents = new Set(payload.incidents.map(r => r && r.eventId).filter(Boolean));
 const seenSources = new Set();
 for (const r of payload.incidents) {
  for (const s of (r && r.sources) || []) if (s && s.url) seenSources.add(s.url);
 }
 const additions = manualIncidents.filter(r => {
  if (!r || !r.id || seenIds.has(r.id)) return false;
  if (r.eventId && seenEvents.has(r.eventId)) return false;
  const urls = ((r.sources || []).map(s => s && s.url).filter(Boolean));
  if (urls.length && urls.every(u => seenSources.has(u))) return false;
  return true;
 });
 if (!additions.length) return payload;
 return {...payload, incidents: [...payload.incidents, ...additions]};
}

export async function onRequestGet({params,env}) {
 const path=Array.isArray(params.path)?params.path.join('/'):params.path||'';
 if(!['database','status'].includes(path))return new Response('Not found',{status:404});
 try{
  if(!env.SECURITY_ALERTS)throw Error('binding_unavailable');
  const response=await env.SECURITY_ALERTS.fetch(new Request('https://security.internal/v1/database'+(path==='status'?'/status':''),{signal:AbortSignal.timeout(15000),redirect:'manual',headers:{accept:'application/json'}}));
  if(!response.ok)throw Error('upstream_http_'+response.status);
  if(path==='status')return new Response(response.body,{headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
  const text=await response.text();
  let body=text;
  try{ body=JSON.stringify(mergeManualIncidents(JSON.parse(text))); }catch{ /* upstream body is not JSON we recognise; pass it through unchanged */ }
  return new Response(body,{headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
 }catch(error){console.error('Security API upstream failure',String(error).slice(0,250));return Response.json({error:'collection_unavailable',reason:error.message==='binding_unavailable'?'binding_unavailable':/^upstream_http_\d+$/.test(error.message)?error.message:'upstream_fetch_failed'},{status:503,headers:{'cache-control':'no-store'}});}
}
