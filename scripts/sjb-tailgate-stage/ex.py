import sys,re,zstandard
from pypdf import PdfReader
r=PdfReader(sys.argv[1]);p=r.pages[0]
print('pages',len(r.pages),p.mediabox)
pc=p['/PieceInfo']['/Illustrator']['/Private']
keys=sorted([k for k in pc if k.startswith('/AIPrivateData')],key=lambda k:int(k[14:]))
data=b''.join(pc[k].get_object().get_data() for k in keys)
hdr=data[:40];print(hdr)
i=data.find(b'_Data')+5
out=zstandard.ZstdDecompressor().stream_reader(data[i:]).read()
open(sys.argv[2],'wb').write(out);print(len(out))
