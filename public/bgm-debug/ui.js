(() => {
  const {sections,buttons,icon,Player,score,cue,rate,setWave,paint}=BgmLab;
  const $=id=>document.getElementById(id);
  const two=n=>String(n).padStart(2,'0');
  const clock=t=>two(Math.floor(t/60))+':'+two(Math.floor(t%60))+'.'+two(Math.floor(t*100)%100);
  const falls=[0,1,3];
  let player,ctx,index=0,grid=0.25,seeking=false,position=0;
  const bank={}, original={}, custom={};

  function audio(samples) {
    const result=new AudioBuffer({numberOfChannels:1,length:samples.length,sampleRate:rate});
    result.copyToChannel(samples,0);
    return result;
  }
  function text(id,value) {
    if($(id).textContent!==value) $(id).textContent=value;
  }
  function log(action,note) {
    const entry=document.createElement('div');
    entry.className='entry';
    for(const [tag,value] of [['time',(ctx?.currentTime||0).toFixed(3)+' s'],['b',action],['span',note]]){
      const field=document.createElement(tag);
      field.textContent=value;entry.append(field);
    }
    $('log').prepend(entry);
    if($('log').childElementCount>150)$('log').lastChild.remove();
  }
  function init() {
    if(ctx)return;
    ctx=new AudioContext({latencyHint:'interactive'});
    player=new Player(ctx,bank,log);
    player.master.gain.value=$('volume').value/100;
    player.underwater($('dive').getAttribute('aria-pressed')==='true');
  }
  function unlock() {
    init();
    if(ctx.state!=='running')ctx.resume().catch(e=>log('エラー',e.message));
  }
  function sliders() {
    for(const id of ['air','volume']){
      const s=$(id);
      s.style.setProperty('--pct',100*(s.value-s.min)/(s.max-s.min)+'%');
    }
    text('airTime',$('air').value+' ms');
    text('level',$('volume').value+'%');
    if(player)player.master.gain.setTargetAtTime($('volume').value/100,player.now,0.01);
  }
  function unit() {
    const period=60000*grid/sections[index].bpm;
    text('interval',grid?Number(period.toFixed(2))+' ms 間隔':'拍待ちなし');
  }
  function show(i) {
    index=i;
    const s=sections[i],buf=bank[s.id];
    document.documentElement.style.setProperty('--accent',s.color);
    text('track',s.title);
    text('genre',s.genre);
    text('bpm',String(s.bpm));
    text('source',custom[s.id]?'読込音源':'仮音源');
    $('source').title=custom[s.id]||'内蔵シンセによる確認用の音';
    text('length',clock(buf.duration));
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
    const upcoming=sections[i+1];
    $('next').innerHTML=upcoming?'次へ '+icon('arrow')+' '+upcoming.title:'結びを再生 '+icon('arrow');
    $('success').disabled=$('miss').disabled=$('air').disabled=!falls.includes(i);
    text('hint',falls.includes(i)?'成功時は指定した着水時刻を優先します。失敗時は曲を維持します。':'滝のテストは旭橋・上川盆地・原生林で使えます。');
    unit();
    setWave(index,buf);
    position=0;
  }
  function refresh() {
    const info=player?.update();
    const c=player?.current, p=player?.pending;
    if(c && c.i!==index)show(c.i);
    const playing=ctx?.state==='running' && Boolean(c||player?.tail);
    if (playing !== ($('toggle').dataset.playing==='yes')) {
      $('toggle').innerHTML=icon(playing?'pause':'play');
      $('toggle').dataset.playing=playing?'yes':'no';
      $('toggle').setAttribute('aria-label',playing?'一時停止':'再生');
    }
    text('state',playing?(player.tail?.kind || (p?.sequence?'産卵中':p?'遷移中':'再生中')):(c||player?.tail?'一時停止':'待機中'));
    const duration=bank[sections[index].id].duration;
    if(!seeking){
      if(info)position=info.pos;
      if(!c && !player?.tail) position=0;
      $('seek').value=position/duration*10000;
    }
    const beat=position*sections[index].bpm/60;
    text('bar',two(1+Math.floor(beat/4))+'.'+(1+Math.floor(beat%4)));
    text('round',two(1+(info?.loop||0)));
    text('time',clock(position));
    paint(position/duration);
    buttons.forEach((b,n)=>b.classList.toggle('pending',p?.next?.i===n));
    text('reservation',p?p.label+'　'+Math.ceil((p.time-player.now)*1000)+' ms':player?.tail?player.tail.kind:'');
    $('finish').disabled=index!==5||!c;
    $('death').disabled=!c;
  }
  function frame() {refresh();requestAnimationFrame(frame);}
  function start(i,offset=0,timed=false) {
    unlock();
    if(i!==index)show(i);
    player.start(i,offset,timed);
    refresh();
  }
  function stop() {
    player?.stop();
    log('停止','予約と残響をクリア');
    refresh();
  }
  function toggle() {
    if(!player?.current && !player?.tail)return start(index);
    if(ctx.state==='running') {
      log('一時停止','音声時計を停止');
      ctx.suspend();
    } else {unlock();log('再開',sections[index].title);}
  }
  function move(i,air=null) {
    unlock();
    player.update();
    if(!player.current && i<sections.length && air===null)return start(i);
    if(!player.current) start(index);
    player.change(i,{grid,bridge:$('bridge').checked,air});
    refresh();
  }

  $('toggle').onclick=toggle;
  $('stop').onclick=stop;
  $('volume').oninput=$('air').oninput=sliders;
  $('grid').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    grid=Number(b.dataset.grid);
    for(const item of $('grid').children)item.setAttribute('aria-pressed',String(item===b));
    unit();
  };
  buttons.forEach((b,i)=>b.onclick=()=>move(i));
  $('next').onclick=()=>{
    if(!player?.current)start(index);
    move(index+1);
  };
  $('edge').onclick=()=>{
    const len=bank[sections[index].id].duration;
    start(index,Math.max(0,len-1));
  };
  $('seek').oninput=()=>{
    seeking=true;
    position=bank[sections[index].id].duration * $('seek').value/10000;
    refresh();
  };
  $('seek').onchange=()=>{
    seeking=false;
    start(index,position);
  };
  $('success').onclick=()=>move(index+1,Number($('air').value)/1000);
  $('miss').onclick=()=>{
    if(!player?.current) start(index);
    else {unlock();player.update();player.cancel();}
    log('失敗',sections[index].title+' を継続');
  };
  $('dive').onclick=()=>{
    const wet=$('dive').getAttribute('aria-pressed')!=='true';
    $('dive').setAttribute('aria-pressed',String(wet));
    $('dive').innerHTML=icon('water')+(wet?'浮上する':'潜水');
    if(!player?.current)start(index);
    player.underwater(wet);
    log(wet?'潜水':'浮上',wet?'LPF 900 Hz':'LPF 18 kHz');
  };
  function dry() {
    $('dive').setAttribute('aria-pressed','false');
    $('dive').innerHTML=icon('water')+'潜水';
    player?.underwater(false);
  }
  $('retry').onclick=()=>{dry();start(0);};
  $('death').onclick=()=>{unlock();player.death();};
  $('spawn').onclick=()=>{dry();start(5,0,true);};
  $('finish').onclick=()=>move(6);
  $('clear').onclick=()=>$('log').replaceChildren();
  addEventListener('keydown',e=>{
    if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||$('library').open)return;
    if(e.code==='Space'&&e.target.type!=='checkbox') {e.preventDefault();toggle();}
    if(e.code==='Escape')stop();
    if(/^[1-6]$/.test(e.key))move(Number(e.key)-1);
  });
  window.addEventListener('resize',()=>setWave(index,bank[sections[index].id]));
  $('assets').onclick=()=>$('library').showModal();
  $('close').onclick=()=>$('library').close();

  function assetRow(key,label,section) {
    const row=document.createElement('div');
    row.className='asset';
    row.innerHTML=`<span>${label}<small>仮音源</small></span>
      <label class="button">選択<input type="file" accept="audio/*,.wav" aria-label="${label}の音源"></label>
      <button class="plain">戻す</button>`;
    const input=row.querySelector('input'),status=row.querySelector('small'),reset=row.querySelector('button');
    reset.disabled=true;
    reset.onclick=()=>{
      stop();
      if(original[key])bank[key]=original[key];else delete bank[key];
      delete custom[key];
      status.textContent='仮音源';
      reset.disabled=true;
      show(index);
      text('fileStatus',label+' を仮音源に戻しました。');
    };
    input.onchange=async()=>{
      const f=input.files[0];if(!f)return;
      input.disabled=reset.disabled=true;
      try{
        init();
        const buf=await ctx.decodeAudioData(await f.arrayBuffer());
        if (buf.duration<0.02)throw new Error('音源が短すぎます。');
        stop();
        bank[key]=buf;custom[key]=f.name;
        status.textContent=f.name+' ・ '+buf.duration.toFixed(3)+' s';
        let note='読み込みました。';
        if(section) {
          const bars=buf.duration*section.bpm/240;
          note=Math.abs(bars-Math.round(bars))>0.0005?
            '長さが '+bars.toFixed(3)+' 小節です。末尾と拍の位置を確認してください。':Math.round(bars)+' 小節でループします。';
        }
        text('fileStatus',label+'　'+note);
        show(index);
      }catch(err){text('fileStatus','読み込みエラー　'+err.message);}
      finally{input.value='';input.disabled=false;reset.disabled=!custom[key];}
    };
    $('rows').append(row);
  }
  for(const s of sections){
    bank[s.id]=original[s.id]=audio(score(s));
    bank['to-'+s.id]=audio(cue(s.id));
    assetRow(s.id,s.id+'　'+s.title+'　'+s.bpm+' BPM',s);
  }
  for(let i=1;i<sections.length;i++){
    const a=sections[i-1],b=sections[i];
    assetRow(a.id+'-'+b.id,'つなぎ　'+a.id+' → '+b.id);
  }
  bank.end=original.end=audio(cue('end'));
  bank.egg=original.egg=audio(cue('egg'));
  assetRow('egg','卵のアクセント');
  assetRow('end','産卵完了・結び');
  sliders();show(0);frame();
  log('準備','区間を選ぶとループ再生します');
})();
