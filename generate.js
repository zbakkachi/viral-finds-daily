export async function onRequestPost({request,env}){
 const {product='',audience='US shoppers',type='caption'}=await request.json().catch(()=>({}));
 if(!product.trim()) return Response.json({error:'Enter a product name'},{status:400});
 const prompt=type==='prompt'?`Write one detailed English image-generation prompt for a commercial product photo of: ${product}. Include lighting, background, camera angle, style. No text in image.`:`Write 5 short English social media captions to sell this product to ${audience}: ${product}. Each with a hook, one benefit, a call to action and 3 hashtags. Honest claims only.`;
 try{
  const r=await env.AI.run('@cf/meta/llama-3.2-3b-instruct',{messages:[{role:'system',content:'You are a helpful marketing copywriter.'},{role:'user',content:prompt}],max_tokens:500});
  return Response.json({result:r.response||r.result?.response||JSON.stringify(r)});
 }catch(e){return Response.json({error:'AI is warming up or daily free limit reached. Try again later.'},{status:503})}
}
