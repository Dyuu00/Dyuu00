import fs from 'node:fs'
const dest='public/cinema/'
fs.mkdirSync(dest,{recursive:true})
for(const file of ['gsap/dist/gsap.min.js','gsap/dist/ScrollTrigger.min.js','lenis/dist/lenis.min.js','lenis/dist/lenis.css'])fs.copyFileSync('node_modules/'+file,dest+file.split('/').pop())
for(const file of ['luz.mp4',...['pianta','bonnapan','stop','santanna'].map(x=>x+'.webp')]){
 if(fs.existsSync(dest+file))continue
 const r=await fetch('https://matheusvieiradev.netlify.app/cinema/'+file)
 if(!r.ok||!/^image|^video/.test(r.headers.get('content-type')))throw Error(file)
 fs.writeFileSync(dest+file,new Uint8Array(await r.arrayBuffer()))
}
