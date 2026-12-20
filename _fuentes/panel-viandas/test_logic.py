from playwright.sync_api import sync_playwright
errs=[];fails=[]
def ok(c,m):
    if not c: fails.append(m)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':393,'height':760})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/panel/index.html'); pg.wait_for_timeout(3500)
    ev=pg.evaluate
    # 1 todas -> por preparar 0
    ev("for(let k=0;k<5;k++){S.dia=0;A.todas(k)}")
    ok(ev("delDia(0).filter(z=>z.st==='pend').length")==0,'todas no deja por preparar 0')
    # 2 devolver -> queda pend y lo cocinado sigue
    i=ev("delDia(0).find(z=>z.st==='listo').i"); before=ev("D.prep[0].join()")
    ev(f"A.devolver({i})")
    ok(ev(f"asignar(0).est[{i}]")=='pend','devuelto sigue listo')
    ok(ev("D.prep[0].join()")==before,'devolver descontó cocinado')
    # 3 marcar listo desde pedidos con faltante suma a prep sin duplicar
    ev("D=nuevoD();S.dia=0");
    tot=ev("totales(0)"); pend=ev("delDia(0).filter(z=>z.st==='pend').map(z=>z.i)")
    j=pend[0]; ev(f"A.listo({j})"); pg.wait_for_timeout(700)
    ok(ev(f"asignar(0).est[{j}]")=='listo','marcar listo no quedó listo')
    ok(all(a<=b for a,b in zip(ev("D.prep[0]"),tot)),'prep supera total')
    # 4 menos en cocina devuelve pedidos a pendiente
    ev("D.prep[0][0]=fijos(0)[0];render()")
    ok(ev("delDia(0).filter(z=>z.st==='listo'&&z.o.q[0]>0).length")==0,'bajar cocina no devolvió pedidos')
    # 5 próxima semana separada
    ev("A.copiar();D.N.MENU[0][0][2]=9999;D.N.sin[2]=true")
    ok(ev("D.MENU[0][0][2]")==6500,'editar próxima semana cambió la actual')
    ok(ev("D.sinServicio[2]")==False,'cerrar día próxima semana afectó actual')
    # 6 compras: tilde y pedido nuevo destilda
    ev("const x=compras().find(z=>z.g==='picada');A.tilde('picada')")
    ok(ev("(D.comprado.picada||0)>=compras().find(z=>z.g==='picada').comprar-1e-6"),'tilde no marcó')
    ev("D.P[1].dias[0]={q:[0,0],x:[0,0,0]};D.P.push({cobrado:0,dias:{3:{q:[3,0],x:[0,0,0]}}});D.CLI.push(['X','Retira',''])")
    ok(ev("(D.comprado.picada||0)<compras().find(z=>z.g==='picada').comprar-1e-6"),'más pedidos no destildó')
    # 7 recargar mantiene
    ev("D.MENU[4][1][0]='PRUEBA';guardar()"); pg.reload(); pg.wait_for_timeout(800)
    ok(ev("D.MENU[4][1][0]")=='PRUEBA','recargar perdió datos')
    # 8 orden ruta exacto vs bruto
    r=ev("(()=>{const ps=[2,3,4,5,7];const o=ordenar(ps,true);return [largo(o,true)]})()")
    ok(r[0]>0,'ruta')
print('ERR',errs);print('FALLAS',fails or 'ninguna')
