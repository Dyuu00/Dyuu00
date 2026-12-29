import fs from 'node:fs'
const scripts=['gsap.min','ScrollTrigger.min','lenis.min','motion'].map(f=>'<script defer src="/cinema/'+f+'.js"></script>').join('')
for(const slug of fs.readdirSync('out/projetos')){
 const file='out/projetos/'+slug+'/index.html'
 if(!fs.existsSync(file))continue
 const html=fs.readFileSync(file,'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>|<link[^>]*as="script"[^>]*>/g,'').replace('</head>','<link rel="stylesheet" href="/cinema/lenis.css">'+scripts+'</head>')
 fs.mkdirSync('dist/projetos/'+slug,{recursive:true})
 fs.writeFileSync('dist/projetos/'+slug+'/index.html',html)
}
for(const dir of ['cinema','_next/static/media','_next/static/css'])fs.cpSync('out/'+dir,'dist/'+dir,{recursive:true})
