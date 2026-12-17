const root=document.querySelector('#page'),dialog=document.querySelector('#player');
const src=f=>'media/'+f;
const resumeURL=name=>name;
let en=true,key='',lastPos=0;
const localeKey='portfolio.language';
function prefersEnglish(){
 try{
  const saved=localStorage.getItem(localeKey);
  if(saved==='ko'||saved==='en')return saved==='en';
 }catch{}
 const primary=navigator.language||navigator.languages?.[0]||'en';
 return !/^ko(?:-|$)/i.test(primary);
}
const t=(a,b)=>en?b:a;
const links={berry:'https://drive.google.com/file/d/1nfH7i1GkwT4k8gGycToa3y2dxGwe5t7g/view',vr:'https://drive.google.com/file/d/1w03XarXdLc2ajk1YxxNMvPpeTsGBlLg7/view',arm:'https://drive.google.com/file/d/1YVQT8XGLiBEgPcBIHSVEBLo6BSHlgPxO/view',order:'https://youtu.be/OGHL0he_k2c',pick:'https://youtu.be/0-umZDyTllo'};
function path(id,lang=en){return '#/'+(lang?'en/':'ko/')+id}
function icon(name,size=17){
const paths={mail:'<rect x="2.4" y="4.5" width="19.2" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',file:'<path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5m-10 5h6m-6 4h6"/>',in:'<rect x="2.3" y="2.3" width="19.4" height="19.4" rx="2"/><path d="M7 10v7m0-10h.02M11 17v-7m0 3a3 3 0 1 1 6 0v4" stroke-width="2.1"/>',out:'<path d="M5 19 19 5M6 5h13v13"/>',left:'<path d="M20 12H4m7-7-7 7 7 7"/>',right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',close:'<path d="M5 5 19 19M5 19 19 5"/>',play:'<path d="M7 4.7v14.6L19 12Z" fill="currentColor" stroke-width="1.25"/>'};
return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>'}
function lang(){
 const link=(code,label)=>{
  const selected=code===document.documentElement.lang;
  return '<a lang="'+code+'" hreflang="'+code+'" href="'+path(key,code==='en')+'"'+(selected?' class="chosen" aria-current="true"':'')+'>'+label+'</a>';
 };
 return '<nav class="locale" aria-label="'+t('언어','Language')+'">'+link('en','English')+'<i></i>'+link('ko','한국어')+'</nav>';
}
const resume=()=>resumeURL(t('Jongho-Lee-CV.pdf','Jongho-Lee-CV-EN.pdf?v=cb4169b'));
const linkedIn=()=>'https://www.linkedin.com/in/jongholee54/?locale='+t('ko-KR','en-US');
const contact=()=>'<div class="contact"><a href="mailto:liberaljh@gmail.com">'+icon('mail')+'Email</a><a href="'+linkedIn()+'" target="_blank" rel="noopener noreferrer">'+icon('in')+'LinkedIn</a><a class="cv" href="'+resume()+'" type="application/pdf" hreflang="'+t('ko','en')+'" target="_blank" rel="noopener">'+icon('file')+t('이력서','Résumé')+'</a></div>';
const foot=()=>'<footer><span>© 2026 Jongho Lee</span><button class="quick" data-up>'+t('맨 위로 ↑','Back to top ↑')+'</button></footer>';
function projects(){return [
{id:'vla',title:t('로봇 조작을 위한 VLA 설계와 학습','Designing and training a VLA for manipulation'),meta:'2026  /  Vision-Language-Action',summary:t('작업자가 지정한 팔로 바구니를 들고, 도중에 집을 과일을 바꾸면 새 목표로 이동하는 로봇 정책 개발','A VLA that lets an operator choose which arm lifts a basket or redirect the gripper to a different fruit mid-task.'),poster:'gripper.jpg',movie:'switch'},
{id:'twin',title:t('온실 디지털 트윈과 월드 모델 기반 영상 증강','Greenhouse digital twin and world-model augmentation'),meta:'2026  /  Simulation',summary:t('태안 온실의 디지털 트윈과 토마토 생성기를 직접 구축하고 월드 모델로 시뮬레이션 영상 증강','Procedural tomato plants in a digital twin of the Taean greenhouse, with a world model for augmenting simulated footage.'),poster:'greenhouse-poster.jpg',movie:'greenhouse'},
{id:'whole',title:t('휴머노이드의 몸통과 양팔 협응 제어','Whole-body control for bimanual manipulation'),meta:'2026  /  Whole-Body Control',summary:t('양팔만으로 가위 각도를 맞추기 어려운 곳에서 작업자의 상체 움직임으로 로봇의 어깨 위치를 바꾸는 VR 원격조작','VR teleoperation that shifts the robot’s shoulders so the shears can approach a stem at the required angle.'),poster:'14_16.jpg',movie:'real'},
{id:'berry',title:t('양팔 딸기 수확 로봇','Bimanual strawberry harvesting'),meta:t('2025.01 – 2026.05  /  온실 PoC 완료','Jan 2025 – May 2026  /  Greenhouse PoC completed'),summary:t('양팔 원격조작 데이터 기반 π0.5 파인튜닝과 온실 수확 실증','Fine-tuning π0.5 on bimanual demonstrations and testing the policy in a working greenhouse.'),poster:'harvester.webp',movie:'berry'},
{id:'planning',title:t('물류 피킹과 커피 서빙을 위한 동작 계획','Motion planning for picking and coffee service'),meta:'2022–2024  /  PLAIF',summary:t('상자 안에서 물체를 집을 자세와 테이블 위에 컵을 놓을 위치를 찾고, 장애물을 피하는 경로 계획','Grasp selection in cluttered bins and collision-aware cup placement on a crowded table.'),poster:'can-pick.jpg',movie:'can-pick'},
{id:'control',title:t('웨이퍼 이송 로봇 제어와 티칭 펜던트 개발','Wafer handling controls and teach pendant firmware'),meta:'2021–2022  /  Robot and Design',summary:t('웨이퍼 이송 로봇의 서보 튜닝과 기존 제어기에 바로 연결할 수 있는 티칭 펜던트 펌웨어 개발','Servo tuning and replacement teach pendant firmware compatible with installed robot controllers.')}
]}
function clips(){return {
 greenhouse:[t('태안 온실 디지털 트윈','Taean greenhouse digital twin'),t('Isaac Sim에서 렌더링한 온실 통로, 줄기 받침과 과실의 근접 영상','Aisle views, lowered stems and fruit detail rendered in Isaac Sim.')],
 stemcheck:[t('줄기 접촉과 절단 시험','Plant contact and cutting test'),t('동일한 시드로 만든 두 버전의 물리 모델. 후반부에서 접촉과 절단에 따른 변형 비교','Two physics model versions with the same seed. The later frames compare contact and cutting.')],
 replay:[t('RB-Y1 실물과 시뮬레이터의 동작 비교','RB-Y1 hardware and simulation replay'),t('왼쪽은 태안 원격조작 기록, 오른쪽은 같은 동작을 시뮬레이터에서 0.86배속으로 재생한 결과','Taean teleoperation on the left and simulation replay at 0.86× on the right.')],
 real:[t('RB-Y1 온실 원격조작','RB-Y1 greenhouse teleoperation'),t("태안 온실의 RB-Y1 원격조작 영상. 왼쪽은 헤드 카메라, 오른쪽은 양쪽 손목 카메라","RB-Y1 teleoperation in Taean. Head camera on the left, wrist cameras on the right.")],
 berry:[t('양팔 딸기 수확','Bimanual strawberry harvesting'),t("온실 PoC 영상 중 과실을 잡고 줄기를 자르는 두 구간","Two excerpts from the greenhouse PoC showing grasping and stem cutting.")],
 stem:[t('줄기가 겹친 구간','Overlapping stems'),t('서로 붙은 딸기 중 왼쪽 과실을 잡은 뒤 옆 줄기 쪽에서 가위가 반복해서 닫히는 장면','The gripper holds the left berry while the shears repeatedly close near an adjacent stem.')],
 switch:[t('UR5e의 작업 대상 변경','Changing the target on a UR5e'),t("UR5e 실물 추론, 약 1.4배속. 작업자가 손목 카메라 화면에서 딸기를 클릭하자 오렌지를 놓고 딸기로 이동","UR5e policy rollout at about 1.4× speed. The gripper releases the orange and moves to the operator-selected strawberry.")],
 piper:[t('PiPER의 왼팔 지정','Left-arm instruction on PiPER'),t("PiPER 실물 추론, 2배속. 작업자가 지정한 왼팔로 바구니를 들어 올리는 동작","PiPER lifts the basket with the requested left arm. Hardware trial at 2× speed.")],
 sim:[t('RB-Y1 전신 원격조작','RB-Y1 teleoperation'),t("Isaac Sim에서 VR로 양팔을 원격조작한 구간","VR teleoperation of both arms in Isaac Sim.")],
 twin:[t('온실 영상의 외관 변환','Greenhouse appearance transfer'),t("왼쪽은 Isaac Sim 원본, 오른쪽은 같은 시점의 생성 영상","Isaac Sim on the left, generated footage from the same viewpoint on the right.")],
 'arm-miss':[t('PiPER의 팔 지정 실패','PiPER arm selection error'),t('PiPER 초기 모델의 실물 추론 기록','PiPER hardware recording with the initial policy.')],
 mockup:[t('실내 목업 수확','Indoor harvesting trial'),t('실내 목업에서의 양팔 수확 추론, 4배속. 모형 딸기마다 줄기를 따로 늘어뜨린 환경','Indoor policy trial at 4× speed. Each artificial strawberry hangs from a separate stem.')],
 'can-pick':[t('캔 직접 파지','Direct grasp'),t('캔 옆으로 핑거를 넣어 직접 파지','Direct grasp with clearance on both sides of the can')],
 'push-pick':[t('핑거로 밀어낸 뒤 흡착 파지','Push and suction pick'),t('벽에 붙은 상품을 밀어 눕힌 뒤 윗면을 흡착해 이송','Pushing the package flat, then lifting it with the suction pad')],
 'cup-path':[t('커피 서빙 로봇의 접근 경로 검증','Approach planning for coffee service'),t('커피 서빙 로봇의 경로 검증 화면. 초록색은 장애물의 점유 공간, tool_link는 로봇 말단의 좌표계','Approach paths for the coffee robot. Green volumes represent obstacles. The tool_link axes track the end effector.')]
}}
function pendantSketch(){
 return `<svg aria-hidden="true" viewBox="0 0 280 156" width="100%" height="100%" fill="none" preserveAspectRatio="xMidYMid meet">
 <g stroke="#333" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
 <path d="M74 116v7q0 9 9 9h43q9 0 9-9V97h38" stroke="#777" stroke-width="2.7"/>
 <rect x="40" y="27" width="68" height="90" rx="9" fill="white"/>
 <rect x="47" y="35" width="54" height="39" rx="2" fill="#dedede"/>
 <path d="M53 43h24m-24 7h14m-14 7h12m-12 7h19" stroke="#888"/>
 <path d="M81 65v-9l8-5v-4m-13 18h10m-1-19h8"/>
 <circle cx="61" cy="95" r="12"/><path d="M55 95h12m-6-6v12"/>
 <circle cx="91" cy="89" r="6" fill="#444"/><path d="M85 104h12"/>
 <rect x="173" y="44" width="71" height="70" rx="3" fill="white"/>
 <path d="M173 44l13-10h70l-12 10m12-10v68l-12 12" fill="#ddd"/>
 <path d="M181 54h54m-54 6h54m-54 6h54m-54 6h54" stroke="#999"/>
 <rect x="180" y="90" width="15" height="12" rx="1"/><path d="M203 76v30m10-8h5m7 0h7"/>
 <path d="M118 69h45l-5-5m5 16h-45l5 5" stroke="#888"/>
 </g></svg>`;
}
function item(p){
 const poster=p.poster?'<img src="'+src(p.poster)+'" alt="">':pendantSketch();
 const media=p.movie?'<button class="thumb '+p.id+'" data-play="'+p.movie+'" aria-label="'+clips()[p.movie][0]+t(' 영상 재생',' video')+'">'+poster+'<span class="play">'+icon('play',17)+'</span></button>':'<a class="thumb '+p.id+'" href="'+path(p.id)+'" tabindex="-1" aria-hidden="true">'+poster+'</a>';
 return '<article class="project">'+media+'<a class="entry" href="'+path(p.id)+'"><div class="meta">'+p.meta+'</div><h3>'+p.title+icon('out',18)+'</h3><p>'+p.summary+'</p></a></article>';
}
function experience(){
 const rows=[
 ['2024.05 – '+t('현재','Present'),t('대동에이아이랩','Daedong AI Lab'),t('책임연구원','Principal Researcher'),t("양팔 로봇의 VLA 정책 학습과 휴머노이드 전신 제어 개발","VLA training and inference across PiPER, UR5e and RB-Y1, with a Qwen backbone and a flow-matching action expert")],
 ['2022.10 – 2024.05',t('플라잎','PLAiF'),t('로보틱스 엔지니어','Robotics Engineer'),t("물류 피킹을 위한 파지 자세 탐색과 커피 서빙 로봇의 경로 계획","C++ grasp selection for bin picking and collision-free cup placement with MoveIt")],
 ['2021.02 – 2022.10',t('로봇앤드디자인','Robot and Design'),t('제어 엔지니어','Controls Engineer'),t("웨이퍼 이송 로봇의 서보 튜닝과 티칭 펜던트 펌웨어 개발","Servo tuning for wafer transfer robots and STM32 firmware for a replacement teach pendant")]];
 return '<section class="career"><h2>'+t('경력','Experience')+'</h2><ul>'+rows.map(([d,company,job,field])=>'<li><span class="tenure">'+d+'</span><div class="position"><b>'+company+'</b><span>'+job+'</span></div><p>'+field+'</p></li>').join('')+'</ul></section>';
}
function home(){
const list=projects();
return lang()+'<header class="profile"><div><h1 class="name">'+t('이종호 <span lang="en">Jongho Lee</span>','Jongho Lee <span lang="ko">이종호</span>')+'</h1><div class="role">Robot Learning Engineer'+t('','<span>Based in South Korea, open to relocation</span>')+'</div><p class="bio">'+t("산업용 로봇 제어와 모션 플래닝을 개발할 때는 한 문제를 해결하려고 추가한 규칙이 다른 동작을 방해하곤 했습니다. 그때부터 현장의 시행착오를 학습 데이터로 삼아 로봇의 판단과 행동을 개선하는 방법을 연구해 왔습니다. 지금은 로봇이 스스로 해결해야 할 문제를 정의하고, 필요한 데이터를 수집하는 방법부터 VLA 모델의 구조와 학습 방식까지 설계해 실제 로봇에서 검증합니다.","I design and train vision-language-action (VLA) models for bimanual manipulation. My work ranges from autonomous strawberry harvesting to whole-body control for humanoid robots.")+'</p>'+contact()+'</div><img class="portrait" src="'+src('portrait.webp')+'" alt="Jongho Lee"></header>'+experience()+'<section class="group"><header><h2>'+t('프로젝트','Projects')+'</h2></header>'+list.map(item).join('')+'</section>'+foot()}
function link(id,name){return '<a class="open" target="_blank" rel="noopener noreferrer" href="'+links[id]+'">'+name+icon('out',15)+'</a>'}
function fig(file,cap){return '<figure><img src="'+src(file)+'" '+(file==='04_19.png'?'style="aspect-ratio:1469/278" ':'')+'alt="'+cap+'"><figcaption>'+cap+'</figcaption></figure>'}
function film(id,poster){const [title,cap]=clips()[id];return '<figure><video data-name="'+id+'" playsinline muted controls preload="none" aria-label="'+title+'" poster="'+src(poster)+'" src="'+src(id+'.mp4')+'"></video><figcaption>'+cap+'</figcaption></figure>'}
function block(h,...l){return '<section class="story"><h2>'+h+'</h2>'+l.map(v=>v.startsWith('<')?v:'<p>'+v+'</p>').join('')+'</section>'}
function data(rows){return '<dl class="data">'+rows.map(r=>'<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('')+'</dl>'}
const note=v=>'<aside class="review">'+v+'</aside>';
const more=(id,v)=>'<a class="open" href="'+path(id)+'">'+v+icon('right',16)+'</a>';
const lead=v=>'<p class="lead">'+v+'</p>';
let exampleRobot='ur5e';
function policyFigure(){
 const button=(id,label)=>'<button type="button" data-robot="'+id+'" aria-pressed="'+(exampleRobot===id)+'" aria-controls="example-flow">'+label+'</button>';
 return '<figure class="policy"><div class="io-bar"><b>'+t('입력에서 제어 명령까지','From observation to control')+'</b><div role="group" aria-label="'+t('로봇 선택','Select robot')+'">'+button('ur5e',t('UR5e 외팔','UR5e single arm'))+button('piper',t('PiPER 양팔','PiPER dual arm'))+'</div></div><div id="example-flow" aria-live="polite">'+policyExample()+'</div></figure>';
}
function policyExample(){
 const pair=exampleRobot==='piper', dim=pair?14:7;
 const scenario=pair?t('왼팔로 바구니 잡기','Grasp the basket with the left arm'):t('선택한 딸기 집기','Pick the selected strawberry');
 const camera=pair?t('헤드와 양쪽 손목 카메라 3대','Head and both wrist cameras'):t('손목 카메라 1대','One wrist camera');
 const caption=pair?'Grab a basket':'Pick strawberry';
 const hint=pair?'L {"point_2d": [412, 233]}':'S {"point_2d": [446, 501]}';
 const task=pair?'Empty the basket':'Pack fruits into the basket';
 const goal=pair?'L: grab a basket | R: watch':'S: pick strawberry';
 const rows=[
 [t('영상과 상태 이력','Observation history'),t('영상 인코더는 카메라마다 1초 간격으로 추출한 과거 5프레임을 현재 영상과 함께 처리한다. VLM 백본에는 현재 영상 토큰, 과거 상태 토큰 5개, 작업 지시와 목표, 현재 상태 토큰 1개를 순서대로 입력한다.','The vision encoder combines the current frame with five prior frames sampled one second apart. The VLM backbone receives current visual tokens, five past state tokens, task and target text, then one projected current-state token.')],
 [t('VLM 백본 입력 예시','VLM backbone input example'),'<code>Task: '+task+',<br>Targets: '+hint+',<br>State: &lt;state token&gt;. Subtask:</code><small>'+t('입력 영상 기준으로 좌표를 0~1000 범위로 정규화한다. 대상을 지정하지 않으면 Targets: none을 사용한다.','Illustrative coordinates on a 0–1000 scale in the model view. Without a target, the field reads Targets: none.')+'</small>'],
 [t('VLM 백본 출력 예시','VLM backbone output example'),'<code>'+caption+' | '+goal+'</code><small>'+t('백본이 생성한 작업 단계와 팔별 역할까지 문맥에 포함해 8개 Full Attention 층의 Key와 Value를 Action Expert에 전달한다.','Eight full-attention layers supply keys and values that include the generated subtask and arm roles.')+'</small>'],
 [t('목표 벡터','Target vector'),'<code>'+(pair?t('2개 팔 × 3개 카메라 × 10 = 60차원','2 arms × 3 cameras × 10 = 60 values'):t('1개 팔 × 1개 카메라 × 10 = 10차원','1 arm × 1 camera × 10 = 10 values'))+'</code><small>'+t('팔과 카메라 조합마다 목표 유무, 가시성, 관측 경과 시간, 카메라 기준 XYZ와 바운딩 박스 좌표 4개를 묶는다. 깊이 정보가 없으면 XYZ는 0으로 채운다.','Each block contains presence, visibility, observation age, camera-frame XYZ and four bounding-box coordinates. Missing depth leaves XYZ at zero.')+'</small>'],
 ['Action Expert',t('VLM 백본의 문맥과 현재 관절 상태, 목표 벡터를 바탕으로 50개 시점의 동작을 예측한다.','The action expert uses the backbone context, current robot state and tracked target to predict a 50-step sequence.')],
 [t('제어기 입력','Controller input'),t('시작 관절각에 각 시점의 예측 변위를 더해 목표각을 복원한다. 그리퍼에는 절대 개방 폭을 사용한다. ','Predicted joint offsets are added to the joint angles at the start of the chunk. Gripper opening is absolute. ')+(pair?t('양팔은 각각 관절 6축과 그리퍼 1개를 제어하므로 시점당 총 14개 값을 출력한다.','Each arm contributes six joint angles and one gripper opening, for 14 values per step.'):t('관절 6축과 그리퍼 1개를 제어하므로 시점당 총 7개 값을 출력한다.','Each step specifies six joint angles and one gripper opening.'))]
 ];
 const h=(x,y,value,size=13,weight=400,color='#333',anchor='middle',font='')=>
   '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'" class="'+font+'">'+value+'</text>';
 const mono=(x,y,value,size=12.8)=>h(x,y,value,size,500,'#242424','middle','monotype');
 const box=(x,y,w,d,bg='#fff',stroke='#cecece',radius=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+d+'" rx="'+radius+'" fill="'+bg+'" stroke="'+stroke+'"/>';
 const line=(d,arrow=false,color='#777')=>'<path d="'+d+'" stroke="'+color+'" stroke-width="1.2" fill="none" '+(arrow?'marker-end="url(#io-arr)"':'')+'/>';
 const arrow=(x,y,dy)=>line('M'+x+' '+y+'v'+dy,true);
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const track=(x,y,n,w,fill='#dcdcdc')=>repeat(n,i=>box(x+i*(w+2),y,w,12,fill,'none',1.4));
 const svg=(w,d,body,label)=>'<svg viewBox="0 0 '+w+' '+d+'" class="pathway" role="img" aria-label="'+label+'">'+body+'</svg>';
 const row=(y,cells)=>cells.map(([x,w,txt,c])=>box(x,y,w,26,c||'#eee','none',3)+h(x+w/2,y+17.5,txt,12.5,500)).join('');
 const head=(txt)=>h(160,17,txt,14.5,650,'#121212');
 const module=(title,sub)=>box(1,253,318,68,'#222','#222',6)+
    h(160,281,title,16.5,620,'#fff')+h(160,304,sub,13.2,400,'#eee');
 const left=head(t('목표 중심점 → 텍스트','Target center → text'))+
    box(1,28,318,55)+mono(160,49,'Task: '+task,12.6)+mono(160,69,'Targets: '+hint,12.45)+
    box(1,101,171,57,'#f6f6f6','#ddd')+
    h(86,123,t('영상 인코더','Vision encoder'),13.5,650)+
    h(86,144,t('현재 영상 + 과거 5프레임','Current + 5 past frames'),12.7)+
    arrow(29,158,34)+
    line('M219 83V192',true)+line('M219 170H160V192',true)+
    h(238,179,t('텍스트','Text'),12,400,'#555','start')+
    row(195,[[1,56,'Image','#d9d9d9'],[60,75,'State × 5'],[138,44,'Task'],[185,68,'Targets','#d9d9d9'],[256,63,'State']])+
    h(160,236,t('State × 5는 과거 상태, 마지막 State는 현재 상태','Five past states, then current state after targets'),12.4,400,'#555')+
    arrow(160,240,11)+
    module(t('Qwen3.5  /  VLM 백본','Qwen3.5  /  VLM backbone'),t('영상, 상태와 작업 지시 해석','Scene and instruction encoding'))+
    arrow(160,321,23)+
    h(160,363,t('작업 단계와 팔별 역할','Subtask and arm roles'),14.5,650)+
    box(1,376,318,71,'#fafafa')+
    mono(160,403,'Subtask: '+caption,13.7)+mono(160,428,goal,13.1)+
    h(160,470,t('생성한 문장까지 포함한 문맥을 K/V로 전달','K/V includes the generated subtask'),13,500);
 const right=head(t('목표 추적값 → 수치 벡터','Tracked target → numeric vector'))+
    box(1,28,318,55)+
    h(160,48,pair?t('2개 팔 × 3대 × 10 = 60차원','2 arms × 3 views × 10 = 60 values'):t('1개 팔 × 1대 × 10 = 10차원','1 arm × 1 view × 10 = 10 values'),13.5,550)+
    track(21,58,1,25,'#666')+track(49,58,1,25,'#888')+track(77,58,1,25,'#aaa')+track(105,58,3,25,'#ccc')+track(189,58,4,25,'#e1e1e1')+
    h(160,102,t('유무 / 가시성 / 경과 시간 / XYZ / 경계 상자','Present / Visible / Age / XYZ / Box'),12.6)+
    arrow(53,112,40)+
    h(203,138,t('임베딩으로 변환','Embedding projection'),13,500)+
    row(155,[[1,103,t('목표 벡터','Target'),'#dadada'],[108,101,t('현재 상태','State')],[213,106,t('동작 입력','Actions')]])+
    line('M53 181v16h213v-16M159 181v16')+
    '<circle cx="160" cy="197" r="11" fill="#fff" stroke="#555"/>'+h(160,202,'+',17,500)+
    h(160,228,t('시점별로 합산한 동작 토큰 50개','50 action tokens, summed per step'),13,550)+
    arrow(160,234,16)+
    module('Action Expert','Flow Matching')+
    arrow(160,321,23)+
    h(160,363,t('시점별 동작 출력','Action at each step'),14.5,650)+
    box(1,376,318,71,'#fafafa')+
    mono(160,403,pair?'[ Δq₁ … Δq₆, g ] × 2':'[ Δq₁ … Δq₆, g ]',15)+
    h(160,428,pair?t('왼팔 7개 + 오른팔 7개','7 left + 7 right'):t('관절 변위 6개 + 그리퍼 폭 1개','6 joint offsets + 1 gripper width'),13)+
    arrow(160,447,38);
 const middle=h(40,277,'K / V',13.6,650)+line('M0 287H77',true,'#444')+h(40,306,t('8개 층','8 layers'),12.6,500);
 const output=svg(704,88,
    box(1,1,702,86,'#f5f5f5','#d5d5d5',6)+
    h(22,28,t('동작 시퀀스','Action chunk'),13.8,550,'#444','start')+
    h(22,60,'50 × '+dim,22,650,'#181818','start','monotype')+
    line('M150 17V71',false,'#ccc')+
    h(175,29,t('관절 목표각','Joint targets'),13.2,600,'#222','start')+
    h(175,58,t('시작 관절각 + 예측 변위','Initial angles + offsets'),13,400,'#444','start')+
    line('M352 17V71',false,'#ccc')+
    h(377,29,t('그리퍼','Gripper'),13.2,600,'#222','start')+
    h(377,58,t('절대 개방 폭','Absolute width'),13,400,'#444','start')+
    line('M493 44H533',true)+
    h(613,29,t('로봇 제어기','Controller'),13.2,600)+
    h(613,58,pair?t('양팔 각각 6축 + 1','6 + 1 per arm'):t('관절 6축 + 1','6 joints + 1'),13),t('50개 시점의 제어 명령','50 control steps'));
 return `<div class="io-map">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="io-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="#565656"/></marker></defs></svg>
  <div class="io-scene"><div class="sample-shot ${pair?'dual':'single'}"><img alt="" src="${src(pair?'piper.png':'switch.png')}"><i></i></div><div><strong>${scenario}</strong><span>${camera} / ${t('하나의 목표를 두 경로로 전달','Two representations of one target')}</span></div></div>
  <div class="branch" aria-hidden="true"></div>
  <div class="io-lanes">
    ${svg(320,488,left,t('영상과 목표점을 토큰으로 입력해 작업 단계와 팔 역할 생성','Images and a target point inform subtask and arm selection'))}
    <div class="io-cross">${svg(80,488,middle,t('8개 층에서 Key와 Value 전달','Layer-wise key and value transfer'))}<span>${t('백본의 8개 층에서 Action Expert로 K/V 전달','K/V to the expert from eight backbone layers')} ↓</span></div>
    ${svg(320,488,right,t('목표 벡터와 현재 상태를 동작 토큰에 더하고 동작 시퀀스 생성','The expert combines target and state with action tokens to produce the action sequence'))}
  </div>
  <div class="io-end">${output}<div>${t('동작 시퀀스','Action chunk')} <b>50 × ${dim}</b><br>${t('시작 관절각 + 예측 변위, 그리퍼 절대 개방 폭','Initial angles + offsets and absolute gripper width')}<br>↓ ${t('로봇 제어기','Controller')} / ${pair?t('양팔 각각 6축 + 1','6 + 1 per arm'):t('관절 6축 + 1','6 joints + 1')}</div></div>
 </div><figcaption>${t('공통 모델의 입출력 예시. Δq는 시작 관절각 기준 변위, g는 그리퍼 개방 폭을 뜻한다. PiPER 실물 추론에서는 헤드 카메라의 목표 정보만 전송했다.','Example inputs for the shared model. PiPER hardware runs supplied target features from the head camera only. Δq denotes joint offsets from the start of the chunk and g denotes gripper opening.')}</figcaption>`+
 '<details class="contract"><summary>'+t('입출력 상세 사양','Input and output details')+'</summary>'+data(rows)+'</details>';
}
function transferFigure(){return '<figure><div class="still"><img src="'+src('39_40.jpg')+'" alt="Generated"><img class="upper" src="'+src('39_32.jpg')+'" alt="Isaac Sim"><span class="lhs">Isaac Sim</span><span class="rhs">'+t('생성 영상','Generated')+'</span><div class="divider"></div><input type="range" min="0" max="100" value="50" aria-label="'+t('원본과 생성 영상의 비교 경계','Compare simulated and generated frames')+'"></div><figcaption>'+t("가운데 경계선을 좌우로 움직여 같은 위치의 작물과 통로 비교","Drag the divider to compare the plants and aisle in the same frame.")+'</figcaption></figure>'}
// Each case study is self-contained for direct links from the CV.
function opening(overview,scope){
 return lead(overview)+'<div class="scope"><b>'+t('담당','Role')+'</b><span>'+scope+'</span></div>';
}
function matrix(caption,heads,rows){
 const line=(row,heading)=>'<tr>'+row.map((cell,i)=>heading?'<th scope="col">'+cell+'</th>':i?'<td>'+cell+'</td>':'<th scope="row">'+cell+'</th>').join('')+'</tr>';
 return '<figure class="matrix"><table><caption>'+caption+'</caption><thead>'+line(heads,true)+'</thead><tbody>'+rows.map(row=>line(row,false)).join('')+'</tbody></table></figure>'
}
function roleScores(){
 const row=(label,n)=>'<div><span>'+label+'</span><i><i style="width:'+n+'%"></i></i><b>'+n+'%</b></div>';
 return '<figure class="scores"><strong>'+t('팔 지시에 맞는 문장을 더 높게 평가한 프레임 비율','Frames scored correctly under both arm instructions')+'</strong>'+row(t('초기 모델','Initial'),9)+row(t('재학습 후','Retrained'),100)+'<figcaption>'+t('PiPER 학습 데이터 100프레임 기준. 재학습 시 문장 손실의 가중치도 함께 변경했으므로 두 변경의 효과는 분리할 수 없다.','Caption evaluation on 100 PiPER training frames. Retraining also changed the weighting of the text loss.')+'</figcaption></figure>';
}
// Greenhouse evidence. Each entry is an observed output of the generator.
function plantEngines(){
return [
 [t('주줄기와 화방 배치','Stem and truss placement'),
 t('주줄기를 마디마다 연장하면서 자중에 의한 처짐과 위로 자라는 굴성을 반영했다. 잎은 줄기 둘레를 약 137.5°씩 돌아가며 달리고, 잎 세 장마다 화방이 나오는 지점에서 줄기가 꺾이도록 모델링했다.','The main axis grows node by node under gravity and upward curvature. Successive leaves rotate about 137.5° around the stem. A change in the growth axis introduces a kink where a truss forms every three leaves.'),
 [['stem-bends.jpg',t('화방이 갈라지는 마디의 굴곡 비교','Bends at the stem and truss junction')],['stem-mark.webp',t('적엽 후 줄기에 남은 잎자루와 절단면','Petiole stubs and cut surfaces after leaf removal')],['stem-variation.jpg',t('개체별 편차를 적용하기 전후의 줄기와 하부 잎 배치','Stem and leaf positions before and after adding plant-level variation')]]],
 [t('잎맥을 따라 달라지는 소엽의 윤곽','From venation to leaf shape'),
 t('주맥에서 뻗는 측맥의 각도와 길이를 정하고 그 끝을 연결해 잎의 윤곽을 만들었다. 실제 소엽에서 측정한 폭과 길이의 비율, 비대칭 정도를 기준으로 형상을 샘플링하고 주맥을 따라 말리는 정도를 바꿨다.','Lateral vein angles and lengths define the leaf margin. I sampled blade proportions and asymmetry within the measured range of real leaflets, then varied the curl around the midrib.'),
 [['leaf-veins.webp',t('실제 잎, 생성한 잎의 윤곽과 잎맥 골격','Real leaves, generated outlines and vein skeletons')],['leaf-shapes.webp',t('실측 형상 범위에서 샘플링한 소엽','Leaflets sampled within measured shape bounds')],['leaf-folds.webp',t('깊이 영상에서 측정한 잎의 단면과 말림 모델','Leaf cross sections from depth data and the curl model')],['leaf-pbr.webp',t('잎 표면의 굴곡과 재질을 적용한 결과','Leaf surface geometry and materials')]]],
 [t('꽃에서 열매로 이어지는 생장','From flower to fruit'),
 t('한 화방에 달린 꽃마다 개화와 착과 시점을 다르게 줬다. 토마토의 심실 수와 심실별 수정 정도가 달라지면 과실 표면의 골과 좌우 비대칭도 달라지도록 모델링했다. 여기에 숙도에 따른 색 변화를 적용해 같은 화방에 여러 생장 단계가 공존하도록 했다.','Flowers on a truss open and set fruit at different times. Locule count and pollination per locule shape the lobes and asymmetry of each tomato. Ripening changes its color, so several stages coexist on a truss.'),
 [['truss-stages.webp',t('개화부터 착과와 숙성까지의 단계별 형상','Flowering, fruit set and ripening')],['fruit-shapes.webp',t('실제 토마토와 생성한 과실의 형태 및 표면 비교','Real and generated fruit shapes and surface detail')],['fruit-ripe.webp',t('농장 시계를 앞당긴 뒤의 과실 색상','Fruit color after advancing the simulation clock')]]],
 [t('줄기 내리기와 유인','Leaning and lowering'),
 t('재배사가 길게 자란 줄기를 내리면 아래쪽 줄기는 받침에 눕고 위쪽은 유인줄을 따라 다시 올라간다. 줄기 길이를 보존하면서 그루마다 눕는 구간과 다시 일어서는 위치를 계산해, 통로에서 보이는 잎과 열매의 높이를 바꿨다.','Lowered stems run along supports before turning upward to follow the training strings. A length-preserving calculation determines where each stem lies and rises, changing the position of fruit and leaves along the aisle.'),
 [['stem-lowering.webp',t('실제 온실의 줄기 받침과 높이별 기울기 측정 결과','Stem supports and measured lean at different heights')],['lowered-end.webp',t('열 끝에서 받침을 따라 돌아가는 가상 줄기','Simulated stems turning around the end of a row')]]]
]}
const mediaButton=(f,cap)=>'<button type="button" class="inspect13" data-plate="'+f+'" aria-label="'+t('확대 보기','Enlarge')+' / '+cap+'"><img src="'+src(f)+'" alt="'+cap+'"><span aria-hidden="true">'+icon('out',15)+'</span></button>';
function plate13(f,cap){
 return '<figure class="plate13">'+mediaButton(f,cap)+'<figcaption>'+cap+'</figcaption></figure>'
}
function engineGallery(){
 return '<div class="parts13">'+plantEngines().map(([title,description,photos])=>
 '<section class="part13">'+mediaButton(...photos[0])+'<div><h3>'+title+'</h3><p>'+description+'</p><button type="button" class="show13" data-plate="'+photos[0][0]+'">'+t('그림 '+photos.length+'장 보기','View '+photos.length+' figures')+icon('out',14)+'</button></div></section>').join('')+'</div>';
}
const phase13=[
 {pct:0,plants:['single-0-a.jpg','single-0-b.jpg'],aisle:'stage-0.webp',counts:[42,45]},
 {pct:75,plants:['single-75-a.jpg','single-75-b.jpg'],aisle:'stage-75.webp',counts:[27,28]},
 {pct:100,plants:['single-100-a.jpg','single-100-b.jpg'],aisle:'stage-100.webp',counts:[23,24]}
];
let activePhase=1;
function phaseView(i){
 const phase=phase13[i], name=[t('적엽 전','Before leaf removal'),t('태안 온실 관측 기준','Taean field reference'),t('기준선까지 적엽 완료','Removal up to the cut line')][i];
 const detail=[t('하부 잎이 배지까지 늘어져 줄기와 열매를 가린다.','Lower leaves hang down toward the substrate and obscure the stems and fruit.'),t('재배 기준선 아래에 로봇이 제거할 잎을 그루당 4장씩 남겼다.','Four leaves per plant remain below the grower’s cut line for the robot to remove.'),t('작업 대상 잎을 모두 제거해 기준선 위의 잎과 하부 과실이 남는다.','All leaves below the cut line have been removed. The upper canopy and lower fruit remain.')][i];
 const pair=phase.plants.map((f,j)=>{
 const count='Seed '+(j?2:0)+' / '+t('잎 '+phase.counts[j]+'장',phase.counts[j]+' leaves');
 return '<div>'+mediaButton(f,phase.pct+'% / '+count)+'<small>'+count+'</small></div>'
 }).join('');
 return '<div class="plants13">'+pair+'<div class="aisle13">'+mediaButton(phase.aisle,t('통로에서 본 적엽 단계 ','Aisle view at ')+phase.pct+'%')+'<small>'+t('같은 통로, 고정 카메라','Fixed camera in the same aisle')+'</small></div></div><div class="legend13"><b>'+name+'</b><span>'+detail+'</span></div>';
}
function stageFigure(){
 const label=t('적엽률','Leaf removal stage');
 return '<figure class="stage13" id="leaf-stages"><div class="chooser13"><strong>'+label+'</strong><div role="group" aria-label="'+label+'">'+phase13.map((p,i)=>'<button type="button" data-phase="'+i+'" aria-controls="plant-view" aria-pressed="'+(activePhase===i)+'">'+p.pct+'%</button>').join('')+'</div></div><div id="plant-view" aria-live="polite" aria-atomic="true">'+phaseView(activePhase)+'</div><figcaption>'+t('두 개체의 잎 수는 그루 전체 기준. 통로 사진은 단계별 배치 예시로, 0% 시험 장면의 끝 두 그루는 75% 모델을 사용했다.','Counts cover all leaves on each plant. Aisle renders illustrate separate layouts. The last two plants in the 0% preview used the 75% model.')+'</figcaption></figure>';
}
function twinLinks(){
 const links=[['plants',t('토마토 생성기','Plant generator')],['pruning',t('적엽률 비교','Leaf removal')],['physics',t('물리와 제어','Physics and control')],['transfer',t('영상 증강','Visual transfer')]];
 return '<nav class="index13" aria-label="'+t('온실 프로젝트 목차','Greenhouse sections')+'">'+links.map(([id,label])=>'<a href="'+path('twin/'+id)+'" data-section="'+id+'">'+label+' ↓</a>').join('')+'</nav>'
}
function greenhouseStudy(){
return opening(t('태안 토마토 온실의 디지털 트윈 구축과 월드 모델 기반 영상 증강 실험','I built a digital twin of the Taean greenhouse to test robot motion and explored using a world model to augment simulated footage.'),t('온실 디지털 트윈 전체 구조 설계 및 구현, 토마토 생성기 개발, RB-Y1 제어 연동, 월드 모델 파인튜닝','Designed and built the greenhouse digital twin, procedural plant generator and RB-Y1 interface, and fine-tuned the world model'))+
twinLinks()+
block(t('실증 온실의 구조와 작물 배치 재현','Reconstructing the greenhouse'),
t('토마토 잎을 자를 때는 통로 폭과 작물까지의 거리에 따라 가위의 접근 각도가 달라진다. 현장에 로봇을 둔 채 실험실에서도 같은 조건으로 동작을 검토하기 위해, 태안 온실 도면과 실측값을 바탕으로 Isaac Sim에 1 ha 규모의 재배동을 구축했다.','The aisle width and the distance to each plant limit the angle at which the shears can approach a leaf. I reconstructed a one-hectare bay in Isaac Sim from Taean greenhouse drawings and measurements so motion tests could continue while the robot was on site.'),
film('greenhouse','greenhouse-overview.jpg'))+
'<div id="plants" class="jump13">'+block(t('시드 하나로 한 그루의 형태를 결정하는 과정','From a random seed to a distinct plant'),
t('처음에는 마디와 잎마다 길이를 무작위로 바꿨다. 하지만 한 그루에 잎이 수십 장씩 달리다 보니 편차가 평균화돼, 통로에서 보면 어느 그루나 비슷한 거리까지 잎을 뻗었다.','Initially, each node and leaf varied independently. Across dozens of leaves those differences averaged out, so neighboring plants reached almost the same distance into the aisle.'),
t('그래서 시드마다 줄기 높이와 기울기, 마디 간격, 잎자루와 소엽의 길이 배율을 먼저 정했다. 이 값을 한 그루의 공통 특성으로 두고, 마디와 잎마다 작은 편차를 더했다. 같은 시드와 설정으로 같은 그루를 다시 만들 수 있어 재배 조건만 바꿔 비교할 수도 있다.','Each seed now determines plant-wide height, lean, internode spacing and length scales for leaf stalks and leaflets. Local variation is layered on top. Reusing a seed and configuration reconstructs the same plant for controlled comparisons.'),
plate13('seed-series.webp',t('시드만 달리해 생성한 토마토 10그루. 같은 시점에서 비교한 잎과 화방의 배치','Ten seed variants seen from the same angle. Leaf and truss positions vary across plants.')),
t('이렇게 만든 한 그루의 구조를 Blender에서 메시와 재질로 변환하고, 부위별 관절을 포함한 USD로 내보냈다. 온실 전체를 채울 때는 시드와 재배 조건을 달리해 미리 생성한 여러 그루를 인스턴스로 재사용했다.','Blender turns each generated structure into meshes and materials. USD export preserves the joints between parts. A pool of plants generated with different seeds and cultivation settings is instanced across the greenhouse.'),
engineGallery())+'</div>'+
'<div id="pruning" class="jump13">'+block(t('같은 그루에서 적엽률에 따라 달라지는 시야','Varying leaf removal on the same plants'),
t('높이만으로 자를 잎을 정하면 마디 간격이 다른 그루마다 남는 잎 수가 달라진다. 재배 기준에 맞춰 과실 지름이 4 cm에 도달한 화방을 찾고, 그 지점부터 개화 화방 아래까지 잎이 13~18장 남도록 적엽 기준선을 조정했다.','A fixed cutting height leaves different leaf counts on plants with different internode lengths. The generator locates a truss whose fruit has reached 4 cm in diameter and adjusts the cut line to retain 13–18 leaves up to the flowering truss.'),
t('적엽률은 이 기준선까지의 작업 진행도를 나타낸다. 0%는 적엽 전, 100%는 기준선 아래의 잎을 모두 제거한 상태다. 태안에서 로봇이 작업을 시작할 때처럼 그루당 네 장이 남은 상태를 75%로 정하고, 세 기준점 사이의 잎 수는 선형 보간했다.','At 0%, the plant still has all its leaves. At 100%, every leaf below the cut line has been removed. I set 75% to match the starting condition in Taean, with four leaves per plant still to remove, and interpolated leaf counts between those three reference points.'),
stageFigure())+'</div>'+
'<div id="physics" class="jump13">'+block(t('작업할 그루에만 물리 연산을 집중한 이유','Scaling plant physics to a full greenhouse'),
t('한 그루 안에서도 잎자루와 줄기가 따로 휘어야 그리퍼에 밀리는 모습과 절단 후의 움직임을 재현할 수 있다. 각 부품의 연결점을 PhysX 관절로 만들고, 가위가 잎자루를 자르면 해당 관절을 해제하도록 구현했다.','To reproduce how a plant bends on contact and responds to cutting, the stem and petioles must move separately. Each attachment is a PhysX joint that can be released when the shears sever the petiole.'),
plate13('plant-physx.webp',t('한 그루의 부품 구성과 관절 구조. 잎자루가 주줄기에서 갈라지는 지점이 절단의 기준','Plant parts and their joint structure. The petiole junction provides the reference for cutting.')),
t('재배동의 1만 6천여 그루를 모두 이렇게 계산하기에는 관절 수가 너무 많았다. 로봇이 직접 다루는 그루에서만 휘어짐과 절단을 계산하고, 인접한 그루는 충돌만 검사했다. 배경 작물은 물리 연산 없이 렌더링했다.','Joint simulation was too costly for over 16,000 plants. I enabled bending and leaf detachment on the plants within the robot’s work area. Nearby plants retained collision geometry, and distant plants were rendered without physics.'),
'<div class="split evidence13">'+plate13('work-plant.jpg',t('물리 연산을 적용한 작업 대상 그루의 위치','Target plant with physics enabled in the simulated row'))+plate13('cut-sites.png',t('잎자루별 절단점과 작업 후보','Cut points on individual petioles'))+'</div>',
t('작물의 물리 반응과 로봇의 제어 응답은 따로 검증했다. 먼저 한 그루를 밀고 자를 때의 변형을 확인했다. 이어 실제 RB-Y1 제어 소프트웨어를 연결해 태안에서 기록한 관절 명령을 재생했다. 실물과 시뮬레이터 사이에 응답 지연 차이가 남아 있어 자세와 충돌 여부, 동작 순서를 중심으로 비교했다.','I first tested plant deformation under contact and cutting. Then I connected the physical RB-Y1 control software and replayed joint commands recorded in Taean. Remaining response delays limited the comparison to poses, collisions and motion order.'),
'<div class="split evidence13">'+film('stemcheck','stemcheck-poster.jpg')+film('replay','replay-poster.jpg')+'</div>')+'</div>'+
'<div id="transfer" class="jump13">'+transferStory()+'</div>';
}


function transferStory(){return block(t('줄기 위치는 그대로 두고 빛과 질감을 바꾸는 실험','Changing the appearance while preserving stem positions'),
t('가상 작물의 구조를 알고 있으므로 잎자루의 절단점을 카메라 영상에 투영해 학습 라벨을 만들 수 있다. 다만 시뮬레이션 영상의 조명과 질감을 실제 온실에 가깝게 바꿀 때 줄기 위치까지 달라지면 이 라벨이 어긋난다.','Projecting the 3D cut points from the plant generator into the camera view provides labels for training. Those labels remain valid only if the stems stay in place when the images take on the lighting and texture of the real greenhouse.'),
t('그래서 실제 온실 영상으로 NVIDIA Cosmos 3 Nano를 LoRA 방식으로 파인튜닝하고, 영상 변환 전후의 작물 위치를 비교했다. 윤곽선만으로는 작물 배치를 유지하기 어려워 깊이 영상과 객체별 분할 지도를 함께 입력했다.','NVIDIA Cosmos 3 Nano was fine-tuned on greenhouse footage using LoRA. Edge guidance alone allowed changes to plant layout, so the next trials used depth and segmentation maps together.'),
transferFigure(),film('twin','twin.jpg'))+
note(t('일부 통로 영상에는 원본에 없던 붉은 토마토가 생겼다. 이처럼 장면 구성이 달라지면 원본 라벨을 그대로 쓰기 어렵다. 증강 데이터가 실제 로봇의 작업 성능에 미치는 영향은 아직 평가하지 않았다.','Some aisle clips introduced ripe tomatoes absent from the simulation. Such changes limit direct label reuse. The effect on real-world policy performance remains unmeasured.'));
}

function pickingDemo(){
 const title=t('플라잎 피스피킹 시연','PLAiF piece picking demo');
 return '<figure class="piece14"><div class="screen14"><a data-demo href="'+links.pick+'" target="_blank" rel="noopener noreferrer" aria-label="'+title+' / YouTube"><img src="'+src('piece-picking.jpg')+'" alt="'+title+'"><span>'+icon('play',20)+'YouTube</span></a></div><figcaption>'+t('상자 안의 상품을 집어 옮기는 피스피킹 시연','Picking and transferring individual items from a bin')+' / PLAiF</figcaption></figure>'
}
function mapImages(){
 return [
 ['volume.webp',t('접근과 후퇴가 가능한 작업 공간. 왼쪽은 몸통 고정, 오른쪽은 몸통 이동 허용','Workspace for approach and retreat. The torso is fixed on the left and free to move on the right.')],
 ['35_40.png',t('측면 단면. 몸통을 움직여 확보한 영역은 녹색으로 표시','Side section. Green marks the additional workspace gained with torso motion.')],
 ['35_41.png',t('수평 단면. 몸통을 움직여 확보한 영역은 녹색으로 표시','Horizontal section. Green marks the additional workspace gained with torso motion.')]]
}
function operatorImages(){
 return [[t('vr-map.webp','vr-map-en.webp'),t('VR 작업자의 양손과 어깨에 대응하는 RB-Y1의 손목과 몸통','Mapping the operator’s hands and shoulders to the wrists and torso of the RB-Y1')],
 ['45_31.png',t('몸통의 역기구학을 풀 때 사용한 가슴 방향 벡터','Chest orientation vectors used for torso inverse kinematics')]]
}
function pair14(items){return '<div class="split stills14">'+items.map(p=>plate13(...p)).join('')+'</div>'}
function gallery14(items,label){
 return '<figure class="plate13 stack14">'+mediaButton(...items[0])+'<figcaption>'+items[0][1]+'</figcaption><button class="show13" type="button" data-plate="'+items[1][0]+'">'+label+icon('out',14)+'</button></figure>'
}
function story(id){switch(id){
case 'berry':
return opening(t('양팔 로봇을 원격조작해 딸기 수확 데이터를 수집하고, π0.5 파인튜닝 후 실제 온실에서 추론 테스트','I collected bimanual harvesting demonstrations through teleoperation, fine-tuned π0.5 and tested the policy in a working strawberry greenhouse.'),t('양팔 로봇 하드웨어와 제어 소프트웨어 개발, 데이터 수집, 정책 학습과 온실 PoC','Robot hardware and control software development, data collection, policy training and greenhouse trials'))+
film('berry','berry-poc.jpg')+
block(t('양팔 원격조작 데이터 수집','Bimanual teleoperation and data collection'),
t('딸기를 놓치지 않으려면 한 팔이 과실을 확실히 잡은 뒤에 반대편 가위가 닫혀야 한다. 두 도구가 맞물리는 순간을 포착하기 위해 각 손목 카메라가 반대편 도구를 바라보도록 배치했다. 헤드 카메라에는 양팔과 주변 과실이 함께 들어온다.','One arm grasps the fruit before the other cuts the stem. Each wrist camera faces the opposite tool to capture the grasp and cut, while the head camera covers both arms and the surrounding fruit.'),
fig('04_19.png',t('원격조작 데이터 수집 화면. 왼쪽부터 헤드 카메라와 양쪽 손목 카메라','The head camera and two wrist views during teleoperation.')),
t('세 카메라의 영상과 양팔의 관절 상태, 조작 명령을 동기화해 학습 데이터셋을 구성했다. 이 데이터로 파인튜닝한 정책을 실내 목업에서 먼저 시험한 뒤 실제 온실에 적용했다.','I synchronized all three camera streams with joint states and control commands from both arms to build the training dataset. I tested the fine-tuned policy on an indoor mock-up before taking it to the greenhouse.'),
film('mockup','mockup.jpg'))+
block(t('온실에서 드러난 절단 오류','Why the shears missed the stem'),
t('실내 목업과 달리 온실에서는 여러 딸기가 한데 자라 줄기가 겹쳐 보였다. 로봇이 원하는 딸기를 잡고도 가위를 옆 줄기로 가져가거나, 줄기를 자르기 전에 팔을 거두는 경우가 있었다.','Clusters in the greenhouse made individual stems difficult to distinguish. Even after a correct grasp, the shears sometimes moved toward a neighboring stem, or the arms withdrew before cutting.'),
film('stem','stem.jpg'),
t('인접한 줄기를 더 잘 구별할 수 있도록 손목 영상에서 도구 주변을 잘라 모델에 입력했다. 접근과 후퇴를 구분하는 단서로는 가위의 개폐 상태를 사용했다. 이후 시험에서도 일부 장면에서는 가위가 옆 줄기로 향했다.','For the strawberry trials, wrist images were cropped around the tools and the state of the shears helped distinguish approach from retreat. Some stem mix-ups persisted.'),
t('원격조작 기록을 되짚어 보니 줄기에 접근할 때도, 절단 후 물러날 때도 가위가 열려 있었다. 한 프레임만 보면 비슷한 두 장면에서 다음 동작은 정반대였다. 이때의 경험을 바탕으로 후속 VLA에서는 이전 프레임과 관절 상태를 함께 참조하는 메모리 구조를 구상했다.','In the recordings, the shears could be open both on approach and on retreat. The same view could call for opposite movements. That observation led me to explore using recent frames and joint states as memory in the next VLA.'))+
block(t('실제 온실에서의 수확 결과','Greenhouse trial'),
t('온실에서 연속 촬영한 영상 한 편을 분석한 결과, 대상 과실의 75%에서 줄기 절단과 파지를 모두 확인했다. 나머지는 절단 순간이 화면에 잡히지 않아 판정을 보류했다.','In one continuous greenhouse recording, both cutting and grasping were visible for 75% of the target berries. The remaining attempts could not be scored because the cutting point was out of view.'),
link('berry',t('온실 추론 원본 영상','Full greenhouse recording')))+
note(t('가위가 옆 줄기로 향한 장면만으로는 모델이 다른 줄기를 선택했는지, 원하는 줄기를 향하다가 궤적이 빗나갔는지 알기 어려웠다. 두 오류를 구분하기 위해 후속 VLA에 작업 대상을 직접 지정하는 입력을 추가했다.','A missed cut left two possibilities. The policy may have chosen the wrong stem, or its trajectory may have missed the intended one. Explicit target selection in the next model made the two questions easier to test separately.'));
case 'vla':
return lead(t('작업 중 팔별 역할과 조작 대상을 변경할 수 있는 VLA 설계 및 실물 검증','I designed and tested a VLA that lets an operator change arm assignments and target objects during a task.'))+
film('switch','switch.png')+
block(t('작업 단계와 팔별 역할, 대상을 분리한 이유','Giving different instructions for the same scene'),
t('딸기 수확 실험에서 로봇이 과실을 제대로 잡고도 가위를 옆 줄기로 가져가는 경우가 있었다. 작업자가 절단할 위치만 다시 지정할 수 있다면, 그 지점까지 가위를 움직이는 일은 계속 로봇에 맡길 수 있다.','On an earlier strawberry harvester, the gripper could hold the right fruit while the shears approached a neighboring stem. I wanted the operator to be able to specify a new cutting point while the policy continued to control the shears.'),
t('다음 과제인 토마토 적엽에서는 같은 장면에서도 재배 지침에 따라 자를 잎이 달라졌다. 잎이 뻗은 방향에 따라 잡는 팔과 자르는 팔도 바꿔야 했다. 작업자나 상위 모델이 필요한 결정에만 개입할 수 있도록 작업 단계, 팔별 역할, 대상을 각각 독립된 입력으로 분리했다.','The next task, tomato leaf removal, required different cuts in the same scene depending on grower instructions. Leaf orientation also changed which arm should hold or cut. I made the subtask, arm roles and target separate inputs so an operator or a supervisory model could override any one of them.'),
matrix(t('토마토 잎 하나를 제거하는 작업의 지시 예시','Example instructions for removing a tomato leaf'),[t('제어 입력','Input'),t('외부에서 정하는 내용','External choice'),t('지시 예시','Example')],[
[t('작업 단계','Subtask'),t('지금 수행할 동작','What to do next'),t('절단 전 잎 고정','Hold before cutting')],
[t('팔별 역할','Arm roles'),t('각 팔이 맡을 동작','Which arm does what'),t('왼팔로 잡고 오른팔로 절단','Left holds, right cuts')],
[t('작업 대상','Target'),t('영상에서 다룰 위치와 범위','Where to act'),t('자를 잎의 위치를 점이나 상자로 표시','Mark a point or box on the leaf')]]),
t('외부 지시가 없으면 VLA가 다음 작업과 대상을 선택한다. 상위 VLM(System 2)이 특정 항목을 지정하면 그 지시를 우선하되, 다음 지시가 올 때까지는 VLA가 최신 영상과 관절 상태를 바탕으로 동작을 갱신한다. 실물 실험에서는 작업자가 지시를 바꿨고, 상위 VLM 연동은 단위 테스트로 확인했다.','The VLA can propose its own subtask and target. Explicit inputs from a higher-level vision-language model (System 2) can override those choices. Between instructions, the VLA adjusts its motion using the latest images and joint states. Operators supplied the instructions in hardware trials. The System 2 interface was unit-tested.'))+
block(t('하나의 목표를 VLM 백본과 Action Expert에 전달하는 이유','Why both the VLM backbone and the action expert receive the target'),
t('첫 영상에서 작업자가 손목 카메라 화면의 딸기를 클릭하자 UR5e가 오렌지를 놓고 딸기로 이동했다. 이때 SAM 2.1이 클릭한 딸기를 추적하고, VLA 내부의 VLM 백본(Qwen3.5)은 대상의 중심점과 영상, 작업 지시를 함께 해석해 다음 작업을 ‘딸기 집기’로 구체화한다.','In the opening clip, the operator clicks a strawberry in the wrist view. The UR5e releases the orange and moves to the selected berry. SAM 2.1 tracks the berry, and the VLM backbone inside the VLA (Qwen3.5) interprets its center point alongside the image and task to generate “Pick strawberry.”'),
t('딸기가 제자리에 있어도 팔이 움직이면 손목 카메라에서 보이는 딸기의 위치는 달라진다. 이 변화를 동작에 바로 반영할 수 있도록 추적기가 갱신한 바운딩 박스를 Action Expert에도 직접 입력했다. 깊이 정보가 있으면 카메라 좌표계의 3D 위치도 함께 전달한다.','Even a stationary berry shifts in the wrist view as the arm moves. To make those changes available to the action expert, I fed it the updated bounding box directly, along with 3D coordinates in the camera frame when depth was available.'),
t('Action Expert는 백본이 해석한 작업 맥락과 최신 목표 위치, 현재 관절 상태를 바탕으로 관절 변위와 그리퍼 개방 폭을 예측한다. 이때 관절 변위를 동작 시퀀스 시작 시점의 관절각에 더하면 제어기에 보낼 목표각이 된다.','The action expert combines the backbone context with the updated target and measured joint state. It predicts joint offsets and the gripper opening for each step. Adding the offsets to the initial joint angles gives the controller its joint targets.'),
t('동작 방향을 판단할 때는 최근의 움직임도 필요하다. 딸기 수확 때 가위가 접근하는 장면과 후퇴하는 장면이 비슷했던 점을 고려해, 영상 인코더가 현재 프레임과 직전 5초의 영상을 함께 처리하도록 했다. 같은 시점의 관절 상태는 별도 토큰으로 백본에 입력했다.','Approach and retreat can look alike in a single frame, as they did on the harvester. The vision encoder therefore incorporates five seconds of visual history. The backbone also receives the corresponding joint states as separate tokens.'),
policyFigure())+
block(t('팔 지시보다 바구니 위치를 따른 초기 정책','When basket position outweighed the arm instruction'),
t('잎을 자르는 데 실패했을 때는 모델이 지시를 잘못 해석했는지, 절단 동작이 부정확했는지 구분하기 어렵다. 그래서 지시를 따르는 능력만 따로 시험했다. 양팔 PiPER에서는 바구니를 그대로 두고 사용할 팔을 바꿨고, 외팔 UR5e에서는 여러 과일 가운데 집을 대상만 바꿨다.','A failed cut could reflect a misunderstood instruction or a motion error. I tested arm and object selection separately to isolate instruction following. On the two-arm PiPER the basket stayed fixed and only the assigned arm changed. On the single-arm UR5e only the target fruit changed.'),
'<div class="miss14">'+film('arm-miss','arm-miss.jpg')+'<div><h3>'+t('오른팔 지시가 왼팔 동작으로 이어진 과정','Where the right-arm instruction was lost')+'</h3><p>'+t('영상 상단의 작업자 지시에는 오른팔이 적혀 있다. 그런데 VLA가 생성한 역할 문장에서는 왼팔이 바구니를 잡고 오른팔은 지켜본다. 실제로 먼저 움직인 팔도 왼팔이었다.','The operator selected the right arm. In the generated subtask, the left arm was assigned to grasp and the right arm to watch. The left arm then moved first.')+'</p></div></div>',
t('팔을 선택하는 단계에서 이미 지시와 다른 결과가 나왔다. 원격조작 기록을 다시 보니 작업자는 대부분 바구니에 가까운 팔을 썼다. 이 데이터에서는 바구니 위치만 보고도 어느 팔을 쓸지 예측할 수 있었다.','The mismatch was already visible in the assigned roles. Reviewing the demonstrations showed that the operator usually reached with the nearer arm. Basket position alone was a reliable cue for which arm to use.'),
t('바구니 위치만으로 정답을 예측할 수 없도록 같은 영상에서 팔 지시와 정답 문장을 반대쪽 팔에 맞춰 바꾼 샘플을 만들었다. 원래 기록된 관절 궤적은 새 지시와 모순되므로 이렇게 바꾼 샘플에는 문장 손실만 적용했다.','To break that correlation, some training examples swapped the arm assignment on the same image. Their new captions described the requested roles. Because the recorded joints still followed the old instruction, these examples trained the caption only.'),
matrix(t('같은 화면에 두 가지 지시를 붙인 학습 예시','Two instructions for the same frame'),[t('구분','Input'),t('원래 기록','Recorded'),t('지시 교체','Reassigned')],[
[t('지정한 팔','Arm'),t('왼팔','Left'),t('오른팔','Right')],
[t('정답 문장','Caption'),t('왼팔은 잡기, 오른팔은 관찰','Left grasps, right watches'),t('오른팔은 잡기, 왼팔은 관찰','Right grasps, left watches')],
[t('학습에 사용','Supervision'),t('문장과 실제 동작','Caption and motion'),t('바꾼 문장만 사용','Revised caption only')]]),
t('같은 프레임에 왼팔과 오른팔을 번갈아 지정하고, 각 지시에서 두 역할 문장의 우도를 비교했다. 왼팔을 지정했을 때는 왼팔로 잡는 문장에, 오른팔을 지정했을 때는 오른팔로 잡는 문장에 더 높은 우도를 준 경우만 집계했다.','I evaluated each PiPER frame twice, once per arm instruction. A frame counted as correct only if the model assigned higher likelihood to the matching role caption under both instructions.'),roleScores())+
block(t('실제 로봇에서 확인한 팔 선택과 과일 선택','From caption scores to physical trials'),
t('문장의 우도가 바뀌어도 실제로 어느 팔이 움직일지는 별도로 확인해야 한다. PiPER에서는 지정한 팔이 먼저 움직이는지 확인했고, UR5e에서는 목표 과일에 도달한 경우와 파지까지 성공한 경우를 구분해 기록했다.','Caption likelihood cannot establish which arm will move. The hardware test recorded which arm initiated motion on PiPER and distinguished reaching from grasping on UR5e.'),
'<div class="split">'+film('piper','piper.png')+fig('gripper.jpg',t('UR5e 손목 화면에서 추적 중인 딸기와 그리퍼','Tracked strawberry and gripper in the UR5e wrist view.'))+'</div>',
data([[t('PiPER / 팔 선택','PiPER / Arm choice'),t('좌우 각 4회, 총 8회 모두 지정한 팔로 동작 시작. 평가 기준은 팔 선택까지','The requested arm moved first in all eight trials, four per side. The test measured arm choice only.')],[t('UR5e / 대상 선택','UR5e / Object choice'),t('13회 중 지정한 과일에 10회 도달, 8회 파지. 처음 선택한 과일을 도중에 바꾼 5회 중 3회 파지','The arm reached the requested fruit in 10 of 13 trials and grasped it in eight. The robot grasped the newly selected fruit in three of five mid-task target changes.')]]),
link('arm',t('실물 추론 원본 영상','Full hardware trials')))+
block(t('작업 단계에 따른 추론 해상도와 강화학습 평가 구간','Using task boundaries in inference and training'),
t('UR5e로 과일을 담을 때는 여러 과일 중 하나를 집는 순간에 가장 세밀한 시각 정보가 필요했다. 모든 단계에서 고해상도 영상을 처리하면 동작 생성이 늦어지므로, 정책이 예측한 작업 단계가 집기일 때만 해상도를 높였다.','Fine visual detail matters most when approaching fruit. To limit processing cost, the UR5e switched image resolution according to the predicted subtask.'),
matrix(t('UR5e의 단계별 영상 입력','UR5e camera input by subtask'),[t('집기','Pick'),t('바구니에 놓기','Place'),t('복귀','Return')],[['512 × 512','256 × 256','256 × 256']]),
t('강화학습에서도 작업 단계의 경계가 중요했다. 과일을 반복해서 담을 때 다음 과일을 집는 시간이 직전 배치의 Advantage에 영향을 줬다. 이를 분리하기 위해 집기와 배치의 경계에서 계산을 끊고, 작업 단계별로 가치 함수를 다시 학습했다.','In repeated fruit packing, the duration of the next pick affected the advantage assigned to the previous placement. I limited the advantage calculation to the current subtask and retrained the value model to evaluate each subtask separately.'))+
note(t('실제 로봇에서 작업 단계에 따라 해상도가 전환되는 것을 확인했다. 해상도별 파지율과 강화학습 전후의 실물 성공률은 비교하지 않았다.','Resolution switching was verified on hardware. Grasp rates by resolution and physical success rates before and after reinforcement learning were not compared.'));
case 'whole':
return opening(t('VR에서 작업자의 양손과 어깨 움직임으로 RB-Y1의 양팔과 몸통을 함께 제어하는 원격조작 시스템 개발','An operator wearing a VR headset uses two controllers to steer the arms of an RB-Y1 humanoid during tomato leaf removal. Leaning shifts the robot’s shoulders, giving the shears a better approach angle when the arms alone cannot align them.'),t('작업 공간 분석, 몸통 자세 표현 설계, VR 원격조작과 로봇 제어 구현','Workspace analysis, chest pose representation, VR teleoperation and robot control'))+
'<div class="split field">'+fig('vr-operator.jpg',t('로봇 손목 카메라에서 본 VR 작업자','The VR operator in the robot’s wrist-camera view.'))+fig('torso-reach.jpg',t('잎 사이로 팔을 뻗은 실제 RB-Y1','The physical RB-Y1 reaching between plants.'))+'</div>'+
block(t('손이 닿아도 가위 각도를 맞추기 어려운 이유','Why reaching the stem is not enough'),
t('토마토 잎을 자를 때는 가위 끝이 절단점에 닿아도 잎자루가 두 날 사이에 들어오도록 손목을 돌려야 한다. 팔을 끝까지 뻗은 자세에서는 이 각도를 맞추기 어렵다. 몸통을 작물 쪽으로 기울여 어깨를 앞으로 옮기면 같은 지점에 팔꿈치를 굽힌 채 접근할 수 있어 가위 각도를 조절할 여유가 생긴다.','The leaf stalk must fit between the blades. At full extension the wrist has little freedom to rotate. Bringing the shoulder closer allows a bent elbow at the same point, leaving more freedom to align the shears.'),
t('작업 범위를 계산할 때는 절단점에 접근해 작업을 마치고 물러날 때까지 관절 한계, 자기 충돌, 특이점을 피할 수 있는지 확인했다. 이 기준으로 계산한 양팔의 작업 가능 부피는 몸통을 함께 쓸 때가 고정했을 때의 약 두 배였다.','A kinematic analysis checked approach and retreat against joint limits, self-collision and singularities. Allowing torso movement roughly doubled the estimated combined working volume relative to a fixed torso.'),
gallery14(mapImages(),t('측면과 수평 단면 보기','Inspect the side and horizontal sections')))+
block(t('양손을 쓰는 VR 원격조작에서의 몸통 제어','Steering the torso with both hands occupied'),
t('작업자는 VR 헤드셋으로 로봇의 시야를 보면서 양손 컨트롤러로 두 팔을 조작한다. 양손을 쓰는 동안에도 몸통을 움직일 수 있도록, VR에서 추정한 어깨 움직임을 따라 로봇의 가슴 목표 자세를 조금씩 당기는 방식(Drag)을 구현했다. 호흡처럼 작은 움직임은 걸러냈다.','The operator sees the robot’s camera feeds through a VR headset and uses one controller per arm. To control the torso at the same time, I implemented a drag controller that shifts the target chest pose in response to shoulder motion estimated in VR. A deadband filters out small movements such as breathing.'),
t('몸통을 또 하나의 팔로 보면 가슴은 그 팔의 끝점에 해당한다. 가슴의 위치와 방향 벡터를 목표로 몸통의 역기구학을 먼저 풀고, 그 결과로 달라진 어깨 위치를 기준으로 양팔의 관절각을 각각 계산했다.','I modeled the torso as an additional arm with the chest as its end effector. The inverse kinematics solver first computes the torso joints from the target chest position and orientation, then solves for both arms using the updated shoulder positions.'),
pair14(operatorImages()),
t('학습 데이터에도 원격조작 중의 가슴 목표 자세를 같은 형식으로 기록했다. 정책이 이 자세를 예측하도록 학습하면 원격조작에 쓰던 역기구학과 속도 제한을 그대로 적용할 수 있다.','The same chest target is stored in the training data. Predicted targets pass through the inverse kinematics and speed limits used during teleoperation.'))+
block(t('원격조작으로 수집한 동작과 정책 검증 범위','What the operator and policy each controlled'),
t('태안 온실에서는 작업자가 실제 RB-Y1을 원격조작해 적엽 데이터를 수집했다. 아래 두 영상은 같은 VR 조작 방식을 실제 로봇과 시뮬레이터에 각각 적용한 결과다.','An operator collected leaf-removal data with the physical robot in Taean and used the same VR controls to move the simulated robot.'),
'<div class="split">'+film('real','real.jpg')+film('sim','sim.jpg')+'</div>',
t('학습한 정책을 시험할 때는 실험실에서 수집한 클립 제거 데이터를 사용했다. 이 정책은 시뮬레이터에 연결해 시험했으며, 실제 온실에서의 자율 적엽은 아직 검증하지 않았다.','A separate policy trained on lab recordings of clip removal was connected to the simulator. Autonomous greenhouse leaf removal has yet to be tested.'),
link('vr',t('온실 원격조작 원본 영상','Full greenhouse teleoperation recording')));
case 'twin':return greenhouseStudy();
case 'planning':
return opening(t('물류 피킹 로봇의 파지 자세 탐색과 커피 서빙 로봇의 컵 배치 경로 계획','A warehouse robot must slide its fingers between packages. A serving robot must lower a cup without hitting anything on the table. Both planners start from object detections and search for a feasible pose and approach path.'),t('외부 비전 모듈의 출력을 바탕으로 파지 자세 탐색, 충돌 검사, 집기와 이송, 컵 배치 제어 구현','Grasp planning, collision tests, picking, transport and cup placement using detections supplied by the vision team'))+
block(t('바로 집을 수 없는 상품의 자세를 바꾸는 피스피킹','Repositioning an item to make a grasp possible'),
t('비전 모듈이 상품의 6D 포즈를 알려줘도 상자 벽과 상품 사이에 핑거가 들어갈 공간이 부족할 수 있다. 각 핑거를 원통으로 근사하고, 후보 자세마다 원통 안에 주변 점군이 들어오는지 검사하는 C++ 알고리즘을 구현했다.','Even with the 6D pose from the vision module, the gap between an item and the bin wall may be too narrow for the fingers. I modeled each finger as a cylinder and implemented a C++ collision check against the surrounding point cloud for each candidate grasp.'),
'<div class="split picks15">'+film('can-pick','can-pick.jpg')+film('push-pick','push-pick.jpg')+'</div>',
t('두 번째 영상의 포장 상자는 상자 벽에 붙어 있어 위에서 바로 집기 어려웠다. 핑거를 내리다가 접촉력이 감지되면 상품을 밀어 눕히고, 바뀐 자세를 다시 인식해 파지 위치를 계산했다. 영상에서는 새로 드러난 면에 흡착 패드를 대고 상품을 꺼낸다.','The package in the second clip rests against the bin wall. When the robot senses contact as it lowers a finger, it pushes the package onto its side. The vision module estimates the new pose, and the planner recomputes the grasp. The suction pad then lifts it by the exposed face.'),
pickingDemo(),
'<div class="contact demo14">'+link('pick',t('YouTube에서 보기','Watch on YouTube'))+link('order',t('주문 상품 피킹 / YouTube','Order picking / YouTube'))+'</div>')+
block(t('컵이 놓일 자리와 그곳까지의 경로를 함께 탐색','Finding a clear path to set down a cup'),
t('커피 서빙 로봇의 비전 모듈은 물체별 바운딩 박스와 깊이만 제공했다. 이 정보로 테이블 위 장애물의 위치를 추정한 뒤, 컵을 놓을 목표 지점을 중심으로 탐색 반경을 넓혀 가며 가까운 빈자리부터 찾았다.','For coffee service, the vision module provided only bounding boxes and depth readings. The planner estimated occupied regions and searched outward in rings from the requested position for the nearest free spot.'),

t('컵이 들어갈 자리가 비어 있어도 그곳까지 팔을 뻗는 도중에 다른 물체와 부딪힐 수 있다. 접근 방향이 막힌 후보를 먼저 걸러내 MoveIt으로 경로를 계산할 후보 수를 줄였다. 이동 중 사람의 손이 감지되면 로봇이 멈추도록 했다.','An empty spot could still have a blocked approach. I filtered out those candidates before asking MoveIt to plan a path. The robot stopped if it detected a hand during the approach.'),
film('cup-path','cup-path.jpg'))+
note(t('피스피킹 로봇은 전시용 데모까지, 커피 서빙 로봇은 납품 전 검증까지 진행했다.','The picking system was demonstrated at an exhibition. The coffee-serving robot reached pre-delivery testing.'));
case 'control':
return opening(t('웨이퍼 이송 로봇의 서보 튜닝과 기존 제어기에 호환되는 티칭 펜던트 펌웨어 개발','Wafer-transfer robots in semiconductor equipment rely on a handheld teach pendant to register transfer positions and move the robot. When the pendant was discontinued, its replacement needed to work with controllers already in the field.'),t('로봇 제어기 설정, 서보 게인 조정, STM32 펌웨어 개발과 호환성 시험','Controller configuration, servo tuning, STM32 firmware development and compatibility tests'))+
block(t('제어기 변경 없이 펜던트만 교체','Replacing the pendant without changing the controller'),
t('웨이퍼 이송 위치를 등록할 때 쓰던 티칭 펜던트가 단종됐다. 현장에 설치된 제어기를 수정하지 않고 펜던트만 교체할 수 있도록 기존 통신 규약을 유지했다. 다인큐브에서 제공한 보드와 예제 코드를 바탕으로 기존 조작 기능을 STM32 펌웨어에 구현했다.','The replacement kept the original communication protocol so the installed controller could stay in place. I used Daincube hardware and sample code to develop STM32 firmware that reproduced the original pendant functions.'),
'<figure class="pendant">'+pendantSketch()+'<figcaption>'+t('교체한 티칭 펜던트와 그대로 사용한 로봇 제어기 사이의 양방향 통신 개념도','Communication between the replacement pendant and the existing robot controller. Schematic.')+'</figcaption></figure>',
t('새 펜던트를 실제 로봇 제어기에 연결해 통신 호환성과 기존 조작 기능을 검증한 뒤 국내외 납품 장비에 적용했다.','Bench tests with the production controller verified communication and existing functions before deployment on equipment shipped in Korea and overseas.'))+
block(t('웨이퍼 이송 로봇의 구동 설정','Configuring the robot and drives'),
t('펜던트에 등록한 위치로 웨이퍼를 이송하기 위해 Precise Automation 제어기에서 로봇의 기구학 파라미터와 피드포워드를 설정했다. 구동부에서는 Panasonic AC 서보 모터의 게인을 조정했다.','I configured the kinematic model and feedforward parameters on Precise Automation controllers and tuned the Panasonic AC servo drives for wafer transfers between taught positions.'));
}}
function detail(p,list){
 const next=list[(list.indexOf(p)+1)%list.length];
 return '<article class="detail"><nav class="detailbar"><a class="back" href="'+path('')+'">'+icon('left')+t('이종호','Jongho Lee')+'</a>'+lang()+'</nav><header class="articlehead"><div class="meta">'+p.meta+'</div><h1>'+p.title+'</h1></header>'+story(p.id)+'<div class="end"><a href="'+path('')+'">'+icon('left')+t('프로젝트 목록','Projects')+'</a><a href="'+path(next.id)+'">'+'<span class="next-wrap"><small>'+t('다음 프로젝트','Next project')+'</small>'+next.title+'</span>'+icon('right')+'</a></div>'+foot()+'</article>'}
let prev='';
function render(){
 if(viewer13.open)viewer13.close();
 if(dialog.open)dialog.close();
 const route=location.hash.slice(2).split('/');
 const wasEnglish=en;
 // Keep legacy #/project links in Korean. The bare URL uses the saved or browser language.
 const explicit=route[0]==='en'||route[0]==='ko';
 en=explicit?route.shift()==='en':location.hash.startsWith('#/')?false:prefersEnglish();
 key=route[0]||'';
 document.documentElement.lang=en?'en':'ko';
 const list=projects();const p=list.find(k=>k.id===key);
 if(!p){if(key && history.replaceState)history.replaceState(null,'',path(''));key=''}
 if(!prev&&p)lastPos=window.scrollY;
 const pos=prev===key&&wasEnglish!==en?window.scrollY:!p?lastPos:0;
 root.innerHTML=p?detail(p,list):home();
 document.title=(p?p.title+' — ':'')+t('이종호','Jongho Lee')+' | Robot Learning';
 root.focus({preventScroll:true});window.scrollTo(0,pos);prev=key;
 if((key==='twin'&&['plants','pruning','physics','transfer'].includes(route.at(-1)))){
  root.querySelector('#'+route.at(-1))?.scrollIntoView({block:'start'});
 }
 if(key==='berry' && route.includes('cut'))root.querySelectorAll('.story')[1]?.scrollIntoView({block:'start'});
 if(key==='vla' && route.includes('architecture'))root.querySelector('.policy')?.scrollIntoView({block:'start'});
 if(location.hostname==='127.0.0.1'||location.hostname==='localhost')root.querySelectorAll('video[data-name]').forEach(v=>loadVideo(v,v.dataset.name));
 const slider=root.querySelector('input[type=range]');
 if(slider)slider.oninput=()=>{root.querySelector('.upper').style.clipPath='inset(0 '+(100-slider.value)+'% 0 0)';root.querySelector('.divider').style.left=slider.value+'%'};
}
const player=dialog.querySelector('video');
const cache=new Map();
async function loadVideo(el,id,play=false){
 el.dataset.clip=id;
 const f=src(id+'.mp4');
 try{
  if(!f.startsWith('blob:')&&(location.hostname==='127.0.0.1'||location.hostname==='localhost')){
   if(!cache.has(f))cache.set(f,fetch(f).then(r=>r.blob()).then(x=>URL.createObjectURL(x)));
   const url=await cache.get(f); if(el.dataset.clip!==id)return; el.src=url;
  }else{el.src=f}
 }catch{el.src=f}
 if(play)el.play().catch(()=>{});
}
document.querySelector('#exit').innerHTML=icon('close',21);
document.querySelector('#exit').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{player.pause();delete player.dataset.clip;player.removeAttribute('src');player.load()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true);
root.addEventListener('click',e=>{
 const choice=e.target.closest('.locale a');
 if(choice && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){
  try{localStorage.setItem(localeKey,choice.lang)}catch{}
 }
 const demo=e.target.closest('a[data-demo]');
 if(demo && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && /^https?:$/.test(location.protocol)){
  e.preventDefault();
  const frame=document.createElement('iframe');
  frame.title=demo.getAttribute('aria-label');
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src='https://www.youtube-nocookie.com/embed/0-umZDyTllo?playsinline=1&rel=0&autoplay=1&mute=1';
  document.querySelectorAll('video').forEach(m=>m.pause());
  demo.replaceWith(frame);
  return;
 }
 const control=e.target.closest('button[data-robot]');
 if(control){
  if(control.dataset.robot===exampleRobot)return;
  const target=root.querySelector('#example-flow');
  const wasOpen=target.querySelector('details').open;
  exampleRobot=control.dataset.robot;
  root.querySelectorAll('button[data-robot]').forEach(b=>b.setAttribute('aria-pressed',String(b===control)));
  target.innerHTML=policyExample();
  target.querySelector('details').open=wasOpen;
  return;
 }
 const thumb=e.target.closest('[data-play]');
 if(e.target.closest('[data-up]')){window.scrollTo(0,0);root.focus({preventScroll:true})}
 if(!thumb)return;
 const id=thumb.dataset.play;
 const [title,caption]=clips()[id];
 document.querySelector('#videoTitle').textContent=title;document.querySelector('#filmcaption').textContent=caption;
 document.querySelector('#exit').setAttribute('aria-label',t('닫기','Close'));
 dialog.showModal();loadVideo(player,id,true);
});
const viewer13=document.querySelector('#plate-view');
let album13=[], pict13=0;
function photo13(index){
 pict13=(index+album13.length)%album13.length;
 const [name,alt]=album13[pict13];
 const scroll=viewer13.querySelector('.paper13');
 scroll.classList.remove('full13');
 scroll.scrollTop=0;scroll.scrollLeft=0;
 const img=scroll.querySelector('img');
 img.alt=alt;img.src=src(name);
 viewer13.querySelector('#caption13').textContent=alt;
 viewer13.querySelector('.counter13').textContent=(pict13+1)+' / '+album13.length;
 viewer13.querySelectorAll('[data-shift]').forEach(btn=>{btn.hidden=album13.length===1;btn.setAttribute('aria-label',btn.dataset.shift==='1'?t('다음 그림','Next figure'):t('이전 그림','Previous figure'))});
 viewer13.querySelector('[data-close]').textContent=t('닫기','Close');
 viewer13.querySelector('[data-zoom]').textContent=t('원본 크기','Actual size');
}
viewer13.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(e.target===viewer13||button?.hasAttribute('data-close')){viewer13.close();return}
 if(button?.hasAttribute('data-shift')){photo13(Number(button.dataset.shift)+pict13);return}
 if(button?.hasAttribute('data-zoom')||e.target.tagName==='IMG'){
 const sc=viewer13.querySelector('.paper13');
 const img=sc.querySelector('img'),bb=img.getBoundingClientRect();
 const pt=e.target===img?[(e.clientX-bb.x)/bb.width,(e.clientY-bb.y)/bb.height]:[.5,.5];
 const large=sc.classList.toggle('full13');
 viewer13.querySelector('[data-zoom]').textContent=large?t('화면 맞춤','Fit to screen'):t('원본 크기','Actual size');
 if(large){sc.scrollLeft=pt[0]*img.clientWidth-sc.clientWidth/2;sc.scrollTop=pt[1]*img.clientHeight-sc.clientHeight/2}
 }
});
viewer13.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 if(viewer13.querySelector('.full13'))return;
 e.preventDefault();photo13(pict13+(e.key==='ArrowRight'?1:-1));
 }
});
root.addEventListener('click',e=>{
 const jump=e.target.closest('a[data-section]');
 if(jump && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey){
  e.preventDefault();history.replaceState(null,'',jump.getAttribute('href'));root.querySelector('#'+jump.dataset.section)?.scrollIntoView({block:'start'});return;
 }
 const stage=e.target.closest('button[data-phase]');
 if(stage){
  activePhase=Number(stage.dataset.phase);
  root.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(stage===b)));
  root.querySelector('#plant-view').innerHTML=phaseView(activePhase);
  return;
 }
 const open=e.target.closest('button[data-plate]');
 if(open){
 const name=open.dataset.plate;
 const match=[...plantEngines().map(p=>p[2]),mapImages(),operatorImages()].find(pics=>pics.some(([f])=>f===name));
 const img=open.querySelector('img');
 album13=match||[[name,img.alt]];
 photo13(album13.findIndex(([f])=>f===name));
 viewer13.showModal();
 }
});


if('scrollRestoration'in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
render();



