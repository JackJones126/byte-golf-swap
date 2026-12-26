let f=require('fs'),p=f.globSync('/input/*')[0];f.writeFileSync(p.replace('input','output').slice(0,-2)+'out',f.readFileSync(p,'utf8').replace(/([^\n])([^\n])/gu,'$2$1'))
