# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add crmDeleteContact / crmDeleteDeal / crmDeleteActivity after crmCompleteActivity ──
old1 = "function crmCompleteActivity(id){const a=crmData.activities.find(x=>x.id===id);if(a)a.completado=true;crmSave(crmData);renderCrm();showToast('✓ Listo');}"
new1 = (
    old1 +
    "\nlet _pendingDeleteCrmC=null;\n"
    "function crmDeleteContact(id){if(_pendingDeleteCrmC===id){crmData.contacts=crmData.contacts.filter(c=>c.id!==id);crmSave(crmData);document.getElementById('crm-modal-overlay').classList.remove('open');renderCrm();showToast('Contacto eliminado');_pendingDeleteCrmC=null;}else{_pendingDeleteCrmC=id;showToast('Toca de nuevo para eliminar');setTimeout(()=>{if(_pendingDeleteCrmC===id)_pendingDeleteCrmC=null;},3000);}}\n"
    "let _pendingDeleteCrmD=null;\n"
    "function crmDeleteDeal(id){if(_pendingDeleteCrmD===id){crmData.deals=crmData.deals.filter(d=>d.id!==id);crmSave(crmData);document.getElementById('crm-modal-overlay').classList.remove('open');renderCrm();showToast('Deal eliminado');_pendingDeleteCrmD=null;}else{_pendingDeleteCrmD=id;showToast('Toca de nuevo para eliminar');setTimeout(()=>{if(_pendingDeleteCrmD===id)_pendingDeleteCrmD=null;},3000);}}\n"
    "let _pendingDeleteCrmA=null;\n"
    "function crmDeleteActivity(id){if(_pendingDeleteCrmA===id){crmData.activities=crmData.activities.filter(a=>a.id!==id);crmSave(crmData);renderCrm();showToast('Actividad eliminada');_pendingDeleteCrmA=null;}else{_pendingDeleteCrmA=id;showToast('Toca de nuevo para eliminar');setTimeout(()=>{if(_pendingDeleteCrmA===id)_pendingDeleteCrmA=null;},3000);}}"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: crm delete functions x3')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add Eliminar button to contact modal (edit mode only) ──
old2 = """onclick="crmSaveContact('${id||''}')">Guardar</button></div>`;}"""
new2 = """onclick="crmSaveContact('${id||''}')">Guardar</button>${id?`<button class="crm-modal-cancel" style="color:#ef4444;border-color:#ef444422;margin-top:6px;width:100%" onclick="crmDeleteContact('${id}')">✕ Eliminar contacto</button>`:''}</div>`;}"""

if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: delete button in contact modal')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add Eliminar button to deal modal (edit mode only) ──
old3 = """onclick="crmSaveDeal('${id||''}')">Guardar</button></div>`;}"""
new3 = """onclick="crmSaveDeal('${id||''}')">Guardar</button>${id?`<button class="crm-modal-cancel" style="color:#ef4444;border-color:#ef444422;margin-top:6px;width:100%" onclick="crmDeleteDeal('${id}')">✕ Eliminar deal</button>`:''}</div>`;}"""

if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: delete button in deal modal')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add delete button to activity rows in renderActRow ──
# The return statement ends: ...+'</div></div>'+btn+'</div>';}
old4 = "+'</div></div>'+btn+'</div>';}"
new4 = "+'</div></div>'+btn+'<button class=\"crm-add-btn\" style=\"color:#ef4444;opacity:.7;margin-left:4px\" onclick=\"crmDeleteActivity(\\''+a.id+'\\')\">✕</button></div>';}"

if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: delete button in activity rows')
    changes += 1
else:
    print('FAIL Change 4')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/4 changes applied')
