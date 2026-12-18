export async function onRequestPost({request,env}){
 const {product='',audience='US shoppers',type='caption',model='fast'}=await request.json().catch(()=>({}));
 if(!product.trim()) return Response.json({error:'Enter a product name'},{status:400});
 const prompts={prompt:`Write one detailed English image-generation prompt for a commercial product photo of: ${product}. Include lighting, background, camera angle, style. No text in image.`,hashtags:`Write 30 English hashtags for TikTok, Instagram and Pinterest about: ${product}. Mix broad, niche and buyer-intent tags. Output only hashtags grouped in 3 lines.`,description:`Write an honest English product description for: ${product}. Include a hook headline, 3 benefits, who it is for, and a short FAQ. No invented specifications or prices.`,titles:`Write 10 viral English short-video titles and hooks for: ${product}. Each under 8 words, curiosity-driven, honest claims only.`}; const prompt=prompts[type]||`Write 5 short English social media captions to sell this product to ${audience}: ${product}. Each with a hook, one benefit, a call to action and 3 hashtags. Honest claims only.`;
 try{
  const models={fast:'@cf/meta/llama-3.2-3b-instruct',quality:'@cf/meta/llama-3.3-70b-instruct-fp8-fast',gemma:'@cf/google/gemma-3-12b-it',mistral:'@cf/mistralai/mistral-small-3.1-24b-instruct'}; const r=await env.AI.run(models[model]||models.fast,{messages:[{role:'system',content:'You are a helpful marketing copywriter.'},{role:'user',content:prompt}],max_tokens:500});
  return Response.json({result:r.response||r.result?.response||JSON.stringify(r)});
 }catch(e){return Response.json({error:'AI is warming up or daily free limit reached. Try again later.'},{status:503})}
}
