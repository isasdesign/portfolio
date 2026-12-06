P=[
("Mossea","Web design","Un sito per un brand di cosmetica: homepage, pagine prodotto e versione per tablet e smartphone, con un’estetica calda e fotografica che mette al centro la pelle.","p01-01",["p01-02"]),
("Chachi","Branding · Boutique per bambini","Un’identità giocosa e tenera per un negozio di abbigliamento per bambini: logo, colori pastello, shopper, cartellini e insegna.","p02-02",["p02-05","p02-03","p02-04"]),
("Meraki","Branding · Beauty salon","Un’identità elegante e terrosa per un salone di bellezza: logo con dettagli oro, biglietti da visita e flyer.","p03-02",["p03-01","p03-03"]),
("Luna Caribeña","Branding · Ospitalità","Il marchio di una struttura sul mare, pensato per vivere ovunque: insegne, bandiere da spiaggia, sdraio e accessori per le camere.","p04-02",["p04-01","p04-03","p04-04"]),
("Estudio Espresso","Branding · Caffetteria","Logo e applicazioni per una caffetteria dal tono morbido e accogliente: bicchieri, shopper e insegna.","p05-02",["p05-01","p05-03"]),
("Glow Store","Branding · Beauty store","Un logo dalle curve morbide e calde per un negozio beauty, declinato su insegna, sticker e biglietti da visita.","p06-01",["p06-02","p06-03","p06-04"]),
("Valerita’s Cakes","Branding · Pasticceria","Un’identità dolce e allegra per una pasticceria: biglietti da visita, sticker, packaging e un pattern riconoscibile.","p07-01",["p07-03","p07-02","p07-04"]),
("Sparkling Diva","Branding · Mini spa","Brand per una mini spa: logo, pattern floreale, biglietti da visita, carta intestata e insegna.","p08-01",["p08-02","p08-03","p08-04"]),
("BG","Branding · Packaging","Monogramma e packaging per un brand di moda: cartellini su carta kraft, gift card, carta da pacchi e card di cura del capo.","p09-02",["p09-01","p09-03","p09-04"]),
("Novel","Branding","Un monogramma deciso e versatile, applicato su carta, ricamo, etichetta e abbigliamento.","p10-01",["p10-03","p10-02","p10-04"]),
]
pages=[]
for i,(n,c,d,h,t) in enumerate(P):
    num=f"{i+1:02d}"
    th="".join(f'<div><img class="cover" src="{{{{IMG}}}}projects/{x}.webp" alt=""></div>' for x in t)
    side = "l" if i%2 else "r"
    pages.append(f'''<section class="page proj {side}">
  <div class="hero"><img class="cover" src="{{{{IMG}}}}projects/{h}.webp" alt=""></div>
  <div class="ptext"><span class="pnum">{num}</span><div><p class="eyebrow">{c}</p><h2>{n}</h2><p class="pdesc">{d}</p></div></div>
  <div class="thumbs n{len(t)}">{th}</div>
  <span class="folio">{i+5:02d}</span>
</section>''')
s=open('/root/work/tpl/brochure_src.html').read().replace('<!--PROJECTS-->',"\n".join(pages))
open('/root/work/tpl/brochure.html','w').write(s)
