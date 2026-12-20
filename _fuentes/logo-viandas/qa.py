from playwright.sync_api import sync_playwright
svg=open('/home/claude/logo3/despues.svg').read()
h=f"<html><head><style>*{{animation-play-state:paused!important}}</style></head><body style='margin:0;display:flex;gap:16px;align-items:center;background:#ddd;padding:10px'>{svg.replace('width=\"320\" height=\"320\"','width=\"480\" height=\"480\"')}{svg.replace('width=\"320\" height=\"320\"','width=\"96\" height=\"96\"')}{svg.replace('width=\"320\" height=\"320\"','width=\"48\" height=\"48\"')}</body></html>"
open('/home/claude/logo3/big.html','w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':700,'height':500});pg.goto('file:///home/claude/logo3/big.html');pg.wait_for_timeout(300);pg.screenshot(path='/home/claude/logo3/big.png')
