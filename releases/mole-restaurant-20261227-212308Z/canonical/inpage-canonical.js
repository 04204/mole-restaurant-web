// Runs the unmodified canonical rules script inside the page (local-first).
// The record lives in this browser's localStorage. With cloud backup enabled it is pulled at
// login, pushed in the background after changes, and a newer login elsewhere takes the session.
(function(root){
  var RealDate=root.Date,handlerReady=null,clockOffsetMs=0;
  var cloud=null,takenOver=false,pushTimer=null,pushChain=Promise.resolve(),checkTimer=null,activePlayer=null,backupState='idle';
  var device=RealDate.now().toString(36)+'-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  var PUSH_DELAY_MS=2000,RETRY_DELAY_MS=5000,CHECK_INTERVAL_MS=30000;
  // Browsers refuse a keepalive request whose body is over 64 KiB, and a well-played save comes near it (Owner F9, 2026-12-27).
  // Keepalive only matters while the page is closing; a hidden page sends a normal request as well.
  var KEEPALIVE_LIMIT=60000;
  // Why the backup failed, for looking at in the browser (Owner F9): the last twenty, newest last.
  var failures=root.__moleBackupFailures=[];
  function failed(operation,error,size){
    failures.push({at:new RealDate().toISOString(),operation:operation,reason:String(error&&error.message||error),size:size});
    if(failures.length>20)failures.shift();
    if(root.console&&root.console.warn)root.console.warn('[mole backup] '+operation+' failed: '+failures[failures.length-1].reason+' ('+size+' bytes)');
    diag({kind:'backup',op:operation,code:failures[failures.length-1].reason,size:size});
  }
  // What went wrong, kept in this browser across reloads (Owner F9, 2026-12-28: it fails on coming back to the window, and
  // a reload wiped the list above): the rules' refusals with their reason, the backup's failures and the page going out of
  // and back into view. The same thing again in a row is counted, not repeated. window.__moleDiag reads it, newest last.
  var DIAG_KEY='mole.inpage.diag',DIAG_LIMIT=80;
  function diag(entry){
    try{
      var list=JSON.parse(root.localStorage.getItem(DIAG_KEY)||'[]'),last=list[list.length-1],at=new RealDate().toISOString();
      if(last&&last.kind===entry.kind&&last.op===entry.op&&last.code===entry.code&&last.detail===entry.detail){last.times=(last.times||1)+1;last.last=at;}
      else{entry.at=at;list.push(entry);if(list.length>DIAG_LIMIT)list.splice(0,list.length-DIAG_LIMIT);}
      root.localStorage.setItem(DIAG_KEY,JSON.stringify(list));
    }catch(e){}
  }
  try{Object.defineProperty(root,'__moleDiag',{configurable:true,get:function(){try{return JSON.parse(root.localStorage.getItem(DIAG_KEY)||'[]');}catch(e){return [];}}});}catch(e){}

  function recordKey(playerId){return 'mole.inpage.canonical.'+playerId;}
  function metaKey(playerId){return 'mole.inpage.meta.'+playerId;}
  function readRecord(playerId){var raw=root.localStorage.getItem(recordKey(playerId));return raw?JSON.parse(raw):null;}
  function readMeta(playerId){var raw=root.localStorage.getItem(metaKey(playerId));return raw?JSON.parse(raw):{baseLock:'',dirty:false};}
  function writeMeta(playerId,meta){root.localStorage.setItem(metaKey(playerId),JSON.stringify(meta));}
  function localLock(){return RealDate.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
  function setState(state){if(backupState===state)return;backupState=state;if(cloud&&cloud.onState)try{cloud.onState(state);}catch(e){}}

  // The rules use Date.now() as trusted time. With cloud backup it follows the server clock,
  // so a device whose own clock is behind cannot fall before the saved economic watermark.
  function SandboxDate(){
    var args=Array.prototype.slice.call(arguments);
    if(!(this instanceof SandboxDate))return new RealDate(RealDate.now()+clockOffsetMs).toString();
    return args.length?new (Function.prototype.bind.apply(RealDate,[null].concat(args)))():new RealDate(RealDate.now()+clockOffsetMs);
  }
  SandboxDate.now=function(){return RealDate.now()+clockOffsetMs;};
  SandboxDate.UTC=RealDate.UTC;SandboxDate.parse=RealDate.parse;SandboxDate.prototype=RealDate.prototype;

  function loadHandler(rulesUrl){
    if(!handlerReady)handlerReady=root.fetch(rulesUrl,{cache:'no-store'}).then(function(r){
      if(!r.ok)throw new Error('rules '+r.status);return r.text();
    }).then(function(source){
      // Same two calls the Cloud Code script makes; same optimistic write-lock contract.
      function DataApi(){}
      DataApi.prototype.getProtectedItems=async function(projectId,playerId,keys){
        // One record per player; it answers to whichever key this rules build asks for.
        var item=readRecord(playerId);if(item)item.key=keys[0];return {data:{results:item?[item]:[]}};
      };
      DataApi.prototype.setProtectedItem=async function(projectId,playerId,next){
        var current=readRecord(playerId);
        if(next.writeLock!==(current?current.writeLock:''))throw {response:{status:409}};
        root.localStorage.setItem(recordKey(playerId),JSON.stringify({key:next.key,value:next.value,writeLock:localLock()}));
        var meta=readMeta(playerId);if(!meta.dirty){meta.dirty=true;writeMeta(playerId,meta);}
      };
      var module={exports:{}};
      new Function('module','require','Date',source)(module,function(){return {DataApi:DataApi};},SandboxDate);
      if(typeof module.exports!=='function')throw new Error('rules export');
      return module.exports;
    });
    return handlerReady;
  }

  function cloudCall(operation,extra,keepalive){
    var request=Object.assign({operation:operation},extra||{});
    var body=JSON.stringify({params:{request:JSON.stringify(request)}});
    return root.fetch(cloud.endpoint,{method:'POST',keepalive:!!keepalive&&body.length<=KEEPALIVE_LIMIT,
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+cloud.token},
      body:body
    }).then(function(r){if(!r.ok)throw new Error('backup '+r.status);return r.json();})
      .then(function(reply){if(!reply||!reply.output)throw new Error('backup reply');return reply.output;})
      .catch(function(error){failed(operation,error,body.length);throw error;});
  }

  // Login never reaches the rules without knowing what the cloud holds: an empty local store
  // would otherwise start a fresh restaurant and later overwrite the real one.
  function login(playerId){
    return cloudCall('pull').then(function(pull){
      if(!pull.ok)throw new Error('backup '+pull.code);
      clockOffsetMs=pull.serverTime*1000-RealDate.now();
      var meta=readMeta(playerId),local=readRecord(playerId);
      if(!local||meta.baseLock!==pull.lock){
        // Another device wrote since this copy was taken (or this browser has none): cloud wins.
        if(pull.record)root.localStorage.setItem(recordKey(playerId),JSON.stringify({key:'cloud',value:pull.record,writeLock:localLock()}));
        else root.localStorage.removeItem(recordKey(playerId));
        writeMeta(playerId,{baseLock:pull.lock,dirty:false});
      }
      takenOver=false;activePlayer=playerId;
      if(checkTimer)root.clearInterval(checkTimer);
      checkTimer=root.setInterval(function(){check(playerId);},CHECK_INTERVAL_MS);
      setState(readMeta(playerId).dirty?'pending':'done');
    });
  }

  function pushNow(playerId,keepalive){
    pushChain=pushChain.then(function(){
      if(takenOver)return false;
      var meta=readMeta(playerId),item=readRecord(playerId);
      if(!item||!meta.dirty)return true;
      var sentLock=item.writeLock;setState('pending');
      function attempt(expected,allowOwn){
        return cloudCall('push',{record:item.value,expectedLock:expected,device:device},keepalive).then(function(reply){
          if(reply.ok){
            var now=readRecord(playerId),still=!!now&&now.writeLock!==sentLock;
            writeMeta(playerId,{baseLock:reply.lock,dirty:still});
            if(still)schedulePush(playerId);else setState('done');
            return true;
          }
          if(reply.code==='BACKUP_CONFLICT'){
            // Our own earlier push landed but its reply was lost: adopt its lock and resend.
            if(allowOwn&&reply.device===device)return attempt(reply.lock,false);
            takenOver=true;setState('conflict');return false;
          }
          failed('push',new Error('backup '+reply.code),0);throw new Error('backup '+reply.code);
        });
      }
      return attempt(meta.baseLock,true);
    }).catch(function(){
      setState('failed');
      if(!takenOver&&activePlayer===playerId)schedulePush(playerId,RETRY_DELAY_MS);
      return false;
    });
    return pushChain;
  }
  function schedulePush(playerId,delay){
    if(pushTimer||takenOver)return;
    setState('pending');
    pushTimer=root.setTimeout(function(){pushTimer=null;pushNow(playerId);},delay||PUSH_DELAY_MS);
  }
  // An idle device never pushes, so it must look for a newer login elsewhere.
  function check(playerId){
    if(takenOver||activePlayer!==playerId)return Promise.resolve();
    // Nothing is played in a hidden page, and after an hour there its sign-in has run out: every check was refused (F9).
    if(root.document&&root.document.visibilityState==='hidden')return Promise.resolve();
    pushChain=pushChain.then(function(){
      return cloudCall('check').then(function(reply){
        if(reply.ok&&reply.lock!==readMeta(playerId).baseLock&&reply.device!==device){takenOver=true;setState('conflict');}
      });
    }).catch(function(){});
    return pushChain;
  }
  function stop(){if(checkTimer)root.clearInterval(checkTimer);checkTimer=null;if(pushTimer)root.clearTimeout(pushTimer);pushTimer=null;activePlayer=null;}

  if(root.document&&root.document.addEventListener)root.document.addEventListener('visibilitychange',function(){
    if(activePlayer)diag({kind:'page',op:root.document.visibilityState});
    if(cloud&&activePlayer&&root.document.visibilityState==='hidden'&&readMeta(activePlayer).dirty)pushNow(activePlayer,true);
  });

  var rejected=JSON.stringify({ok:false,code:'INVALID_SESSION'});
  root.MoleInPageCanonical={
    // endpoint: Cloud Code script URL. token: the signed-in player's access token.
    enableCloud:function(options){cloud={endpoint:options.endpoint,token:options.token,onState:options.onState||null};},
    setToken:function(token){if(cloud)cloud.token=token;},
    backupState:function(){return backupState;},
    // Visiting and the friend list, answered by the cloud backup store. None of it touches the game record.
    social:function(operation,playerId,details){
      if(!cloud||['visit','visitHome','visitRandom','room','board','gifts','sendLahm','takeLahmBack','dismissHelper','helpingAt','friends','addFriend','removeFriend'].indexOf(operation)<0)return Promise.resolve(JSON.stringify({ok:false,code:'VISIT_UNAVAILABLE'}));
      var request=details?JSON.parse(details):{};if(playerId)request.playerId=playerId;
      return cloudCall(operation,request).then(function(reply){return JSON.stringify(reply);});
    },
    send:function(requestJson,context,rulesUrl){
      var operation=JSON.parse(requestJson).operation,playerId=context.playerId;
      if(cloud&&takenOver&&operation!=='begin')return Promise.resolve(rejected);
      var before=cloud&&operation==='begin'?login(playerId):Promise.resolve();
      return before.then(function(){return loadHandler(rulesUrl||'canonical/MoleSession.js');})
        .then(function(handler){return handler({params:{request:requestJson},context:context});})
        .then(function(reply){
          if(!reply.ok)diag({kind:'rules',op:operation,code:reply.code,detail:reply.detail});
          if(!cloud||!reply.ok||operation==='heartbeat')return JSON.stringify(reply);
          if(operation==='end'){
            // Logging out and switching device must find this session's last state in the cloud.
            if(pushTimer){root.clearTimeout(pushTimer);pushTimer=null;}
            return pushNow(playerId).then(function(saved){
              if(takenOver)return rejected;
              if(!saved)return JSON.stringify({ok:false,code:'NETWORK_OR_BACKEND'});
              stop();return JSON.stringify(reply);
            });
          }
          if(readMeta(playerId).dirty){
            if(root.document&&root.document.visibilityState==='hidden')pushNow(playerId,true);else schedulePush(playerId);
          }
          return JSON.stringify(reply);
        });
    }
  };
})(typeof window!=='undefined'?window:globalThis);
