const $=id=>document.getElementById(id)
const key='tokyo.0408.'+JSON.stringify(window.tripData)
function read(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{alert('此瀏覽器無法儲存，重新整理前請先匯出行程。清單只會暫時保留。')}}
const trip=read(key,structuredClone(window.tripData))
const photos=['機窗','淺草','澀谷','目黑川','東京鐵塔']
const pad=n=>String(n).padStart(2,'0')
let current=0
function mapURL(q){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)}
function add(parent,tag,txt){
 const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el
}
function link(parent,txt,url){
 const a=add(parent,'a',txt+' ↗');a.href=url;a.target='_blank';a.rel='noopener';return a
}
trip.days.forEach((d,i)=>{
 const btn=add($('tabs'),'button','DAY '+pad(i+1))
 add(btn,'span','04.'+pad(i+8));btn.onclick=()=>render(i)
})
function render(i){
 current=i
 Array.from($('tabs').children).forEach((el,n)=>el.setAttribute('aria-pressed',n===i))
 const [title,pic,lines,sample]=trip.days[i]
 $('headline').textContent=title
 $('meta').textContent='DAY '+pad(i+1)+(sample?'　行程範例':'')
 const k=photos.indexOf(pic)
 $('photo').className=k===4?'tower':''
 $('photo').style.backgroundPosition=k===4?'':(k%2?'100%':'0%')+' '+(k>=2?'100%':'0%')
 $('photo').setAttribute('aria-label',pic+'示意圖')
 $('stops').replaceChildren()
 for(const line of lines.split('\n').filter(s=>s.trim())){
  const row=add($('stops'),'div','');row.className='stop'
  const parts=line.split(/[|｜]/)
  if(parts.length>1)add(row,'span',parts.shift())
  const place=parts.join('｜').trim()
  if(/機場|站$|公園$|寺$|通$|街$|路口$|鐵塔$|神宮$|步道$|代官山$/.test(place)&&!place.includes('確認')){
   link(row,place,mapURL((place.includes('機場')?'':'東京 ')+place.split('・')[0]))
  }else add(row,'div',place)
 }
 if(!$('stops').children.length)add($('stops'),'p','行程待安排')
 const [hotel,address,memo]=trip.stay
 $('hotel').textContent=$('nameStay').textContent=hotel||'尚未決定'
 $('address').textContent=address||'地址待補'
 $('memo').textContent=memo||'入住、退房時間待確認'
 $('map').hidden=!(address||hotel);$('map').href=mapURL(address||'東京 '+hotel)
 $('outbound').textContent=trip.flights[0]||'時間、航廈待確認'
 $('inbound').textContent=trip.flights[1]||'時間、航廈待確認'
}
function edit(title,labels,values,update){
 $('titleEdit').textContent=title;$('fields').replaceChildren()
 const inputs=labels.map((label,i)=>{
  const el=add(add($('fields'),'label',label),label==='圖片'?'select':label.startsWith('安排')?'textarea':'input','')
  if(el.tagName==='SELECT')photos.forEach(p=>add(el,'option',p))
  if(el.tagName==='TEXTAREA')el.rows=6
  el.value=values[i];return el
 })
 $('form').onsubmit=e=>{
  e.preventDefault();update(inputs.map(el=>el.value.trim()));save(key,trip);render(current);$('editor').close()
  $('status').textContent='本機修改可透過匯出 data.js 更新到 GitHub。'
 }
 $('editor').showModal()
}
function editDay(){
 edit('編輯 04.'+pad(8+current),['標題','圖片','安排（每行一筆，格式為 時間｜地點）'],trip.days[current],v=>{
  v[0]||='行程待安排';trip.days[current]=[...v,false]
 })
}
function editInfo(){
 edit('航班與住宿',['GK012 去程時間、航廈','MM627 回程時間、航廈','住宿名稱','地址','入住、退房及備註'],[...trip.flights,...trip.stay],v=>{
 trip.flights=v.slice(0,2);trip.stay=v.slice(2)
 })
}
function downloadData(){
 const url=URL.createObjectURL(new Blob(['window.tripData = '+JSON.stringify(trip,null,2)+';'],{type:'text/javascript;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
 $('status').textContent='請將下載的 data.js 替換網站同名檔案。行前清單僅保留在本機。'
}
const checks=['護照與入境文件','來回機票、航廈與行李額度','住宿確認單與日文地址','機場到市區的交通','旅遊保險與緊急聯絡資料','日圓、信用卡與交通卡','手機網路、充電器與行動電源','換洗衣物、薄外套與雨具','個人藥品與盥洗用品']
const checked=read('tokyo.pack.0408',{})
function progress(){$('count').textContent=checks.filter(c=>checked[c]).length+' / '+checks.length+' 已完成・僅存於此瀏覽器'}
checks.forEach(c=>{
 const label=add($('items'),'label',''),box=add(label,'input','')
 box.type='checkbox';box.checked=!!checked[c];label.append(c)
 box.onchange=()=>{checked[c]=box.checked;save('tokyo.pack.0408',checked);progress()}
})
progress()
for(const [txt,url] of [
 ['入境手續　Visit Japan Web','https://www.vjw.digital.go.jp/'],
 ['機場交通　成田國際機場','https://www.narita-airport.jp/zh-tw/'],
 ['市區交通　東京地鐵','https://www.tokyometro.jp/tcn/'],
 ['鐵路資訊　JR 東日本','https://www.jreast.co.jp/multi/zh-CHT/'],
 ['天氣預報　日本氣象廳','https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000'],
 ['旅外協助　外交部領事事務局','https://www.boca.gov.tw/'],
 ['日文翻譯　Google 翻譯','https://translate.google.com/?sl=zh-TW&tl=ja'],
 ['景點查詢　GO TOKYO','https://www.gotokyo.org/tc/']
])link($('links'),txt,url).textContent=txt
function toggle(open){$('nav').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'×':'☰'}
$('menu').onclick=()=>toggle(!$('nav').classList.contains('open'))
$('nav').onclick=()=>toggle(false)
render(0)
