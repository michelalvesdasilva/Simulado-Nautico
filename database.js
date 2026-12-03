/* Integração com a Edge Function. Apenas chave pública. */
const NauticoAPI = (() => {
 const url = 'https://jyodbbfjncxxpckmweha.supabase.co/functions/v1/simulado-api';
 const apikey = 'sb_publishable_wJwr_4Z7rZDAOx5PK-NPfg_2wAneU7g';
 async function call(action,email,data={},extra={}) {
  const response = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',apikey},body:JSON.stringify({action,email,data,...extra}),cache:'no-store',signal:AbortSignal.timeout(20000)});
  const result = await response.json();
  if(!response.ok || !result.success) throw new Error(result.error || 'Falha HTTP '+response.status);
  return result.data;
 }
 return {call};
})();
