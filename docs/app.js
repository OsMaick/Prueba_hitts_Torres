const $ = id => document.getElementById(id);
const departments = ['Tecnología','Administración','Comercial','Finanzas'];
const roles = ['Analista','Coordinador','Especialista','Asistente'];
const names = ['Ana','Luis','María','Carlos','Laura','Diego','Sofía','Daniel','Valeria','Andrés','Camila','Jorge','Paula','Mateo','Elena','Lucía','Nicolás','Sara','David','Julia','Tomás','Clara','Iván','Marta'];
const surnames = ['Torres','García','Pérez','Rojas','López','Castro','Vega','Ruiz'];
const seed = () => names.map((nombre,i) => ({id:i+1,usuario:'demo'+String(i+1).padStart(2,'0'),nombre,apellido:surnames[i%surnames.length],email:'demo'+(i+1)+'@example.com',departamento:departments[i%4],cargo:roles[(i+Math.floor(i/4))%4]}));
const key = 'osmaick-usuarios-demo-v1';
let users; try { users = JSON.parse(localStorage.getItem(key)) || seed(); } catch { users = seed(); }
let page = 1, editing = null, deleting = null;
const size = 6;
function save(){ try { localStorage.setItem(key,JSON.stringify(users)); } catch {} }
function options(select,values){ for(const value of values){ const option = document.createElement('option'); option.value=value; option.textContent=value; select.append(option); } }
options($('department'),departments); options($('role'),roles);
const form = $('form');
options(form.elements.departamento,departments); options(form.elements.cargo,roles);
function render(){
  $('count').textContent=users.length;
  $('departments').textContent=new Set(users.map(u=>u.departamento)).size;
  $('roles').textContent=new Set(users.map(u=>u.cargo)).size;
  const term=$('search').value.trim().toLocaleLowerCase('es');
  const filtered=users.filter(u=>[u.usuario,u.nombre,u.apellido,u.email].join(' ').toLocaleLowerCase('es').includes(term) && (!$('department').value || u.departamento===$('department').value) && (!$('role').value || u.cargo===$('role').value));
  const pages=Math.max(1,Math.ceil(filtered.length/size)); page=Math.min(page,pages);
  const rows=$('rows'); rows.replaceChildren();
  for(const u of filtered.slice((page-1)*size,page*size)){
    const tr=document.createElement('tr');
    for(const [label,value] of [['Usuario',u.usuario],['Nombre',u.nombre+' '+u.apellido],['Departamento',u.departamento],['Cargo',u.cargo],['Correo',u.email]]){
      const td=document.createElement('td'); td.dataset.label=label; td.textContent=value; tr.append(td);
    }
    const actions=document.createElement('td'); actions.dataset.label='Acciones';
    for(const [label,cls,fn] of [['Editar','link',()=>openForm(u)],['Eliminar','link delete',()=>{deleting=u.id;$('confirm').showModal();}]]){
      const button=document.createElement('button');button.textContent=label;button.className=cls;button.onclick=fn;actions.append(button);
    }
    tr.append(actions); rows.append(tr);
  }
  $('empty').hidden=filtered.length!==0;
  $('page').textContent='Página '+page+' de '+pages+' · '+filtered.length+' registros';
  $('prev').disabled=page===1; $('next').disabled=page===pages;
}
function openForm(user){ editing=user?.id??null; form.reset(); $('form-title').textContent=user?'Editar usuario':'Nuevo usuario'; if(user) for(const name of ['usuario','nombre','apellido','email','departamento','cargo']) form.elements[name].value=user[name]; $('editor').showModal(); }
$('new').onclick=()=>openForm(null); $('cancel').onclick=()=>$('editor').close();
form.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form)); if(editing!==null) users=users.map(u=>u.id===editing?{...u,...data}:u); else users.unshift({...data,id:Math.max(0,...users.map(u=>u.id))+1}); save();$('editor').close();render();};
$('confirm').addEventListener('close',()=>{if($('confirm').returnValue==='delete'){users=users.filter(u=>u.id!==deleting);save();render();}$('confirm').returnValue='';deleting=null;});
for(const id of ['search','department','role']) $(id).addEventListener(id==='search'?'input':'change',()=>{page=1;render();});
$('prev').onclick=()=>{page=Math.max(1,page-1);render();};$('next').onclick=()=>{page++;render();};
$('reset').onclick=()=>{if(confirm('¿Restablecer los datos de demostración?')){users=seed();save();page=1;$('search').value='';$('department').value='';$('role').value='';render();}};
render();
