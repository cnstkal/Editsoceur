/* 어떤 모션의 몇 초에 어떤 소리가 나는지. 시각은 모션 안의 시각(1배속 기준).
   [소리, 시작, 끝] 끝이 있으면 그때까지 되풀이해 울리고 멈춤(E=모션 끝까지). o(k)는 모양·동작에서 고른 값, m은 그림 코드가 K.at 으로 알려 준 시각 */
(function(){
var E=1e9,R='iphone-reflection',N='iphone-text-ding',G='iphone-message',KT='kakaotalk',V='voicetalk',P='apple-pay',C='iphone-charge',M={};
/* 사용자가 준 소리 파일(audio/files)과 '내 소리'만 씀. 다른 이름은 버림 */
var OK=['kakaotalk','voicetalk','iphone-message','iphone-text-ding','iphone-reflection','iphone-radial','iphone-trap-remix','apple-pay','iphone-charge','iphone-screenshot','facetime-join','iphone-lock','emergency-alert'];function ok(n){return OK.indexOf(n)>=0||/^my:/.test(n)}function only(l){return l.filter(function(q){return ok(q[0])})}
function put(ids,f){var g=typeof f==='function'?function(o,m){return only(f(o,m))}:only(f);ids.split(' ').forEach(function(i){M[i]=g})}
function at(s){var a=[].slice.call(arguments,1);return a.map(function(t){return[s,t]})}
/* 카카오톡 */
put('ka-push',function(o){var m=o('jn_pu');return m==='push-lock'?at(KT,.45,1.6):m==='push-open'?at(KT,.4):m==='push-call'?[[V,.4,2.1],['call-connect',2.1]]:at(KT,.45)});
put('ka-app-badge',function(o,m){return(m.badge||[.5]).map(function(t){return[KT,t]})});put('ka-chats-open',function(o){if(String(o('jn_cl')||'').split(',')[0])return[];var n=o('ar')==='0'?0:+(o('ar')||1),l=[];for(var i=0;i<n;i++)l.push([KT,1.7+i*.7]);return l});
put('ka-call-start',function(o){var m=o('jn_cs');return m==='voice-answer'?[[V,0,2],[o('an')==='x'?'hang-up':'call-connect',2]]:m==='face-connect'?[[V,0,1.8],['call-connect',1.8]]:m==='call-end'?(o('ce')==='m'?[[V,0,1]]:at('hang-up',1)):[[V,1.5,3.3],['call-connect',3.3]]});
put('ka-msg-capture',at('iphone-screenshot',3.1));
/* 사운드클라우드 */
put('pi-asset-push',at('iphone-text-ding',.2));put('pi-me-push',at('iphone-text-ding',.4));put('sc-up-push',at('iphone-text-ding',.4));put('sc-asset-push',at('iphone-text-ding',.2));
/* 챗GPT */
put('cg-set-done',at('iphone-text-ding',.5));put('cg-asset-push',at('iphone-text-ding',.25));
/* 전화·FaceTime */
put('incoming-call-lockscreen incoming-call-unlocked',[[R,.5,E]]);put('incoming-call-fullscreen incoming-call-appear incoming-call-ringing incoming-call-hold incoming-call-caller-name incoming-call-photo incoming-call-no-photo incoming-call-unknown incoming-call-unsaved incoming-call-spam',[[R,0,E]]);
put('incoming-call-banner',[[R,.2,3.3]]);put('incoming-call-dismiss',[[R,0,.45]]);put('incoming-call-answer-button notification-answer-call',[[R,0,.95],['call-connect',.95]]);put('incoming-call-answer',[[R,0,.9],['call-connect',1.8]]);put('incoming-call-connect',[[R,0,1.05],['call-connect',1.2]]);
put('incoming-call-decline-button incoming-call-decline decline-fullscreen-to-home decline-fullscreen-to-app decline-banner-button decline-banner-only',[[R,0,1]]);put('decline-banner-swipe-up decline-banner-swipe-up-only',[[R,0,1.15]]);put('decline-side-button-lockscreen decline-side-button-banner',[[R,0,1.3]]);put('silence-side-button-lockscreen silence-side-button-banner decline-vs-silence',[[R,0,1.5]]);put('decline-ring-stop',[[R,0,1.35]]);
put('incoming-call-silence-side incoming-call-silence-volume',[[R,0,1.85]]);put('incoming-call-to-missed',[[R,0,1.2],[N,1.9]]);
put('facetime-connected',at('facetime-join',.7));
put('facetime-missed notification-missed-call notification-voicemail notification-image notification-banner',at(N,.12));put('lockscreen-missed-call notification-lockscreen',at(N,.6));put('notification-missed-calls',at(N,0,1.3,2.9));put('notification-banner-multiple',at(N,.1,2.2,4.3));put('notification-banner-replace',at(N,1.2));put('notification-stack notification-mixed-apps',at(N,.8,2.1));put('notification-group-update',at(N,1));
/* 다이내믹 아일랜드 */
put('dynamic-island-incoming-call',[[R,.25,4.25]]);put('dynamic-island-call-connect',[[R,0,.8],['call-connect',.95]]);put('dynamic-island-facetime-audio dynamic-island-facetime-video',at('facetime-join',.3));put('dynamic-island-call-interrupt',[[R,.8,3.6]]);
put('dynamic-island-timer-end',[['iphone-radial',1.2,3.85]]);put('dynamic-island-apple-pay',at(P,1.9));
/* 메시지 */
put('message_receive_gray',at(G,0));put('message_group_gray',at(G,0,.75,1.5));put('message_notification',at(G,.05));
/* 잠금·Face ID·결제 */
put('lockscreen_sleep',at('iphone-lock',.5));put('lockscreen_always_on',at('iphone-lock',.7));
put('safari_applepay inapp_purchase appstore_purchase',at(P,3.55));put('applepay_faceid_auth',at(P,1.5));put('faceid_applepay_success',at(P,.4));
put('lockscreen_notification_appear',at(N,.1));put('lockscreen_notification_stack',at(N,.1,1.2,2.3));
/* 충전·AirPods·AirDrop */
put('charger-connect',at(C,1.25));put('battery-charging charging-lock-text',at(C,.7));put('magsafe-charging',at(C,.3));put('magsafe-connect',at(C,.9));put('airpods-charging',at(C,.8));
put('screenshot-preview',function(o,m){return at.apply(0,['iphone-screenshot'].concat(m.shots||[.8]))});put('emergency-alert',[['emergency-alert',.1,E]]);
/* 다른 앱 */
put('calendar-notification yt_noti_banner',at(N,.5));put('calendar-notification-banner',at(N,.2));
/* 네이버 */
put('nv-noti-new',function(o){var a=o('jn_noti-new');return a==='push'?at(N,.45):a===''?at(N,.85):[]});
put('nv-asset-card',function(o){var a=o('jn_asset-card');return a==='asset-push'?at(N,.2):a==='asset-done'?at(P,.35):[]});
put('nv-pay-password',function(o){var a=o('jn_pay-password');return a==='pay-result'?at(o('m')==='x'?'error':P,.35):[]});
put('nv-order-in',function(o){var a=o('jn_order-in');return a==='order-done'?at(P,.35):[]});
/* 비리얼 */
put('br-time-push',at(N,.45));put('br-push',at(N,.45));put('br-push-hold',at(N,.1));put('br-asset-push',at(N,.2));
/* 페이스북 */
put('fb-noti-push',at(N,.45));put('fb-noti-new',at(N,.85));put('fb-asset-push',at(N,.25));put('fb-profile-friend',at(N,2.5));put('fb-msg-receive',at(N,1.7));
/* 틴더 */
put('td-push-show',at(N,.45));put('td-asset-push',at(N,.25));put('td-list-new-msg td-list-new-match',at(N,.85));put('td-chat-receive',at(N,1.7));put('td-sub-pay',at(P,2.65));
/* 버블 */
put('bu-etc-push',at(N,.45));put('bu-etc-tap',at(N,.35));put('bu-chat-open',function(o){return o('lo')==='n'?at(N,.95):[]});
/* 프롬 */
put('fr-alert-push',at(N,.45));put('fr-alert-tap',at(N,.35));put('fr-chat-open',function(o){return o('lo')==='n'?at(N,.95):[]});
/* 틱톡 */
put('tt-post-push',at(N,.45));put('tt-inbox-new',at(N,.95));put('tt-inbox-receive',at(N,1.7));
/* 에브리타임 */
put('ev-chat-push',at(N,.5));put('ev-chat-push-open',at(N,.2));put('ev-chat-note',at(N,.7));put('ev-board-comment',at(N,.7));
/* 디스코드 (실제 디스코드 소리가 아니라 앱에 있던 소리) */
var DR=function(k,t){return function(o,m){return at(k,m[k==='imessage-send'?'send':'recv']||t)}};put('dc-chat-receive',DR(N,2.4));put('dc-chat-mention',at(N,.9));put('dc-dm-chat',at('imessage-send',1.7).concat(at(N,3.5)));put('dc-dm-badge',at(N,.7,1.5,2.2));put('dc-alert-toast dc-asset-toast',at(N,.7));put('dc-asset-message',at(N,.15));put('dc-voice-incoming',[[R,.35,2.5],['call-connect',2.5]]);put('dc-asset-call',[[R,.1,E]]);
/* 위버스 */
put('wv-my-push',at(N,.5));put('wv-my-push-open',at(N,.3));put('wv-post-comment',at(N,.7));
/* 줌 (실제 줌 소리가 아니라 앱에 있던 소리) */
put('zm-meet-chat',at(N,.9,1.6));put('zm-chat-recv',at(N,1.5));put('zm-chat-group',at(N,.2,1.3,2.4));put('zm-chat-unread',at(N,.5,1.15,1.7));put('zm-alert-toast',at(N,.5));put('zm-asset-toast zm-asset-msg',at(N,.15));put('zm-plan-call',function(o){return o('d')?at('call-connect',1.7):[[R,.3,1.7],['call-connect',1.7]]});put('zm-asset-call',function(o){return o('s2')?[]:[[R,.1,2.2],['call-connect',2.2]]});
Object.defineProperty(M,'ok',{value:ok});window.SNDMAP=M;
})();
