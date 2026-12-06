import sys, re, subprocess, os, pathlib
W='/root/work'
css=open(f'{W}/tpl/base.css').read()
logo=open(f'{W}/out/logo.svg').read()
heart=logo.replace('viewBox="-4 -4 1407 394"','viewBox="305 -2 115 118"')
qr=open(f'{W}/out/qr.svg').read()
qr=re.sub(r'width="(\d+)" height="(\d+)"',r'viewBox="0 0 \1 \2"',qr).replace('#3a2338','currentColor')
ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
icons={'I_MAIL':ic+'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 'I_IG':ic+'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
 'I_WEB':ic+'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
 'I_ARROW':ic+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>'}
IMG='file:///root/work/src/x/isa-design-portfolio/assets/img/'
for name in sys.argv[1:]:
    s=open(f'{W}/tpl/{name}.html').read()
    s=s.replace('{{CSS}}',css).replace('{{LOGO}}',logo).replace('{{HEART}}',heart).replace('{{QR}}',qr).replace('{{IMG}}',IMG)
    for k,v in icons.items(): s=s.replace('{{'+k+'}}',v)
    open(f'{W}/build/{name}.html','w').write(s)
    pdf=f'{W}/build/{name}.pdf'
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--no-pdf-header-footer','--virtual-time-budget=8000',
        f'--print-to-pdf={pdf}',f'file://{W}/build/{name}.html'],capture_output=True)
    import pypdfium2 as pdfium
    d=pdfium.PdfDocument(pdf)
    print(name, len(d), [tuple(round(x/72*25.4,1) for x in d[i].get_size()) for i in range(min(2,len(d)))])
    os.makedirs(f'{W}/prev/{name}',exist_ok=True)
    for i in range(len(d)):
        sc= 4 if d[i].get_size()[0]<300 else (2 if d[i].get_size()[0]<700 else 1)
        d[i].render(scale=sc).to_pil().convert('RGB').save(f'{W}/prev/{name}/{i+1:02d}.png')
