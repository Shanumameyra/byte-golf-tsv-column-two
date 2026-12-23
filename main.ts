f=require('fs');({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env);n=f.readdirSync(i)[0];r=`${f.readFileSync(i+'/'+n)}`.match(/.+/g);K=x=>x.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0));r.sort((a,b)=>K(a)<K(b)?-1:K(a)>K(b));f.writeFileSync(o+'/'+n.slice(0,-2)+'out',r.join(`
`)+`
`)