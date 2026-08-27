export const gcd = (a:number,b:number):number => b ? gcd(b,a%b) : Math.abs(a);
export const simplify = (n:number,d:number) => { const g=gcd(n,d); return [n/g,d/g] as const; };
export const equivalentFraction = (a:string,b:string) => {
  const parse=(v:string)=>v.trim().split('/').map(Number); const [an,ad]=parse(a),[bn,bd]=parse(b);
  return !!ad && !!bd && [an,ad,bn,bd].every(Number.isFinite) && an*bd===bn*ad;
};
export const normalize = (v:string) => v.trim().toLowerCase().replace(/\s+/g,' ');
export const isCorrectAnswer = (q:{type:string,answer:string}, input:string) => {
  if (q.type==='fraction' && input.includes('/') && q.answer.includes('/')) return equivalentFraction(q.answer,input);
  const expected=Number(q.answer), actual=Number(input); if (Number.isFinite(expected)&&Number.isFinite(actual)) return Math.abs(expected-actual)<1e-8;
  return normalize(q.answer)===normalize(input);
};
export const round = (n:number,places=2) => Number(n.toFixed(places));
