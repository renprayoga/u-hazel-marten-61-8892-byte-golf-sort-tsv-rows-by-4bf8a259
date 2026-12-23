f=require('fs')
i=f.readdirSync('/input')[0]
r=(f.readFileSync('/input/'+i)+'').split('\n')
k=a=>a?a.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0)):'ÿ'
r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
f.writeFileSync('/output/'+i.replace('in','out'),r.join('\n'))
