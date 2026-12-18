export async function onRequestPost({request,env}){
 const {prompt='',style='photorealistic'} = await request.json().catch(()=>({}));
 if(!prompt.trim()) return Response.json({error:'Describe your image first'},{status:400});
 const styles={photorealistic:'photorealistic, professional lighting, high detail',cartoon:'colorful cartoon illustration, clean lines',anime:'anime style, vibrant colors',product:'commercial product photography, studio lighting, clean background'};
 try{
  const r=await env.AI.run('@cf/black-forest-labs/flux-1-schnell',{prompt:`${prompt.trim().slice(0,1500)}, ${styles[style]||styles.photorealistic}`,steps:4});
  if(!r.image) return Response.json({error:'Image unavailable right now. Try again later.'},{status:503});
  return Response.json({image:`data:image/jpeg;base64,${r.image}`});
 }catch(e){return Response.json({error:'Daily free image limit reached or AI warming up. Try again later.'},{status:503})}
}
