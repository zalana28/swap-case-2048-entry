import f from"fs"
let p="/input/",o="/output/",[n]=f.readdirSync(p)
try{f.mkdirSync(o)}catch{}
let s=f.readFileSync(p+n,"utf8").replace(/\r(?=\n)|\n$/g,"")
s=s.replace(/[a-zA-Z]/g,c=>String.fromCharCode(c.charCodeAt(0)^32))
f.writeFileSync(o+n.slice(0,-2)+"out",s+"\n")
