// Disposable local HTTP tests; no external providers or user manuscripts.
delete process.env.GROQ_API_KEY; delete process.env.OPENAI_API_KEY; delete process.env.GOOGLE_API_KEY;
const assert=require('node:assert/strict');
const request=require('supertest');
const JSZip=require('jszip');
const app=require('./index.js');
const xml='<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>A synthetic paragraph for safe extraction testing.</w:t></w:r></w:p></w:body></w:document>';
(async()=>{
 let r=await request(app).get('/api/status');assert.equal(r.status,200);assert.equal(r.headers['cache-control'],'no-store');
 r=await request(app).get('/api/status').set('Host','outside.invalid');assert.equal(r.status,403);
 r=await request(app).post('/api/find-gaps').set('Origin','https://outside.invalid').send({text:'synthetic'});assert.equal(r.status,403);
 r=await request(app).get('/api/status').set('Sec-Fetch-Site','cross-site');assert.equal(r.status,403);
 r=await request(app).post('/api/find-gaps').send({text:[]});assert.equal(r.status,400);
 r=await request(app).post('/api/create-pdf-blank').send({title:'Name & value',content:'Synthetic {text} \\input{literal}'});assert.equal(r.status,200);assert.ok(r.body.latex.includes('Name \\& value'));assert.ok(r.body.latex.includes('\\textbackslash{}input\\{literal\\}'));
 r=await request(app).post('/api/upload-doc').attach('file',Buffer.from('not a document'),{filename:'fake.pdf',contentType:'application/pdf'});assert.equal(r.status,415);
 r=await request(app).post('/api/upload-doc').attach('file',Buffer.from('not a document'),{filename:'fake.docx',contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});assert.equal(r.status,400);
 const zip=new JSZip();
 zip.file('[Content_Types].xml','<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 zip.file('_rels/.rels','<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 zip.file('word/document.xml',xml);
 const docx=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'});
 r=await request(app).post('/api/upload-doc').attach('file',docx,{filename:'safe.docx',contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
 assert.equal(r.status,200,r.text);assert.match(r.body.text,/synthetic paragraph/);
 const stream='BT /F1 12 Tf 72 700 Td (A synthetic PDF paragraph for extraction testing.) Tj ET';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'\nendstream'];
 let pdf='%PDF-1.4\n', offsets=['0000000000 65535 f \n'];for(let i=0;i<objects.length;i++){offsets.push(String(Buffer.byteLength(pdf)).padStart(10,'0')+' 00000 n \n');pdf+=(i+1)+' 0 obj\n'+objects[i]+'\nendobj\n';}
 const xref=Buffer.byteLength(pdf);pdf+='xref\n0 '+offsets.length+'\n'+offsets.join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 r=await request(app).post('/api/upload-doc').attach('file',Buffer.from(pdf),{filename:'safe.pdf',contentType:'application/pdf'});
 assert.equal(r.status,200,r.text);assert.match(r.body.text,/synthetic PDF paragraph/);
 console.log('PASS: 10 local security and valid manuscript regressions (PDF, DOCX, cross-origin, Host, headers, invalid input, LaTeX escaping).');
})().catch(e=>{console.error(e);process.exitCode=1});
