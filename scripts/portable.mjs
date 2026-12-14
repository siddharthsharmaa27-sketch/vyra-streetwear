import {readFile,writeFile,readdir} from 'node:fs/promises'
const html=await readFile('VYRA-offline.html','utf8')
const media={}
for (const f of await readdir('public/images'))media['/images/'+f]='data:image/webp;base64,'+(await readFile('public/images/'+f)).toString('base64')
const fallback='<main style="font-family:Arial;text-align:center;padding:24px"><h1>VYRA</h1><img alt="Street Pulse" src="'+media['/images/pulse.webp']+'"><p>If this preview stays here, download the HTML file and open it in Chrome or Edge.</p></main>'
const page=html.replace('<div id="root"></div>',()=>'<div id="root">'+fallback+'</div>').replace(/window\.vyraMedia=.*?<\/script>/s,()=> 'window.vyraMedia='+JSON.stringify(media)+'</script>').replace('<script type="module">','<script>(()=>{').replace('</script></body>','})();</script></body>')
await writeFile('VYRA.html',page)
