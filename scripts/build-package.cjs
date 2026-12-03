const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');
const files=['SKILL.md','agents/openai.yaml','references/examples.md'];
const dest=path.join(root,'dist','z-agent-communication');
const hashes={};
for(const file of files){
 const src=path.join(root,file),out=path.join(dest,file),data=Buffer.from(fs.readFileSync(src,'utf8').replace(/\r\n/g,'\n'));fs.writeFileSync(src,data);
 if(data.toString('utf8').includes('\u2014'))throw Error('Em dash in runtime resource: '+file);
 fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,data);
 const actual=fs.readFileSync(out);
 if(!data.equals(actual))throw Error('Package mismatch: '+file);
 hashes[file]=crypto.createHash('sha256').update(actual).digest('hex');
}
function list(dir,prefix=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?list(path.join(dir,x.name),prefix+x.name+'/'):[prefix+x.name]);}
if(JSON.stringify(list(dest).sort())!==JSON.stringify([...files].sort()))throw Error('Unexpected runtime package files');
const manifest={skill:'z-agent-communication',version:'2026-12-03-candidate',runtimePackage:'dist/z-agent-communication',files:hashes};
fs.writeFileSync(path.join(root,'dist','manifest.json'),JSON.stringify(manifest,null,2)+'\n');
process.stdout.write(JSON.stringify(manifest,null,2)+'\n');
