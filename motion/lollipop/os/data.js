/* 처음 자료. 사람·번호·문자는 모두 지어낸 것(번호는 쓰이지 않는 010-0000) */
(function(){
const ago=(h,m)=>{const d=LP.now();d.setMinutes(d.getMinutes()-(m||0));d.setHours(d.getHours()-h);return d.getTime()};
LP.GR=['친구','가족','학교','회사','기타'];LP.CAR=['SK Telecom','KTF','LG Telecom'];
/* led: 전화 올 때 바깥에 뜨는 그림 번호, sp: 단축번호 */
LP.DEF=()=>{LP.S=LP.S||{set:{y09:1}};const t=LP.now(),ym=LP.ymd(t).slice(0,8),nx=n=>{const d=LP.now();d.setDate(d.getDate()+n);return LP.ymd(d)};return{color:'aqua',
set:{y09:1,car:0,wall:0,wph:'',fx:1,lit:30,bri:5,skin:0,man:0,vib:1,ring:0,msgt:1,kt:0,vr:4,vm:4,vk:3,vc:4,vp:5,fs:1,ans:1,sim:1,led:0,ledt:'LOLLIPOP',sec:4,secp:0,secon:0,w2:'런던',ez:0,my:'010-0000-2009'},
pb:[['엄마','010-0000-0001',1,0,2],['아빠','010-0000-0002',1,3,6],['지은이','010-0000-1004',0,6,3],['민호','010-0000-7979',0,2,4],['수진','010-0000-2580',0,5,4],['현우 선배','010-0000-1212',2,7,0],['담임선생님','010-0000-3030',2,11,0],['영희 언니','010-0000-8282',0,10,0],['피자가게','02-000-8282',4,16,0],['우리집','02-000-0425',1,15,1]].map((c,i)=>({id:'c'+i,n:c[0],p:c[1],g:c[2],led:c[3],sp:c[4],lc:(i%8)})),
log:[['c2','in',1,20,184],['c3','miss',3,5,0],['c0','out',5,40,62],['c4','in',22,10,420],['c8','out',27,0,48],['c1','miss',30,30,0]].map((l,i)=>({id:'l'+i,c:l[0],k:l[1],t:ago(l[2],l[3]),d:l[4]})),
msg:[['c2','in','오늘 학교 끝나고 떡볶이 먹으러 갈래? ^^',0,12,0],['c3','in','야 숙제 뭐였지?? 답장 좀 ㅠㅠ',2,3,0],['c0','in','저녁에 일찍 들어와~ 김치찌개 끓여놨다',4,30,1],['c2','out','응! 정문에서 봐 ㅋㅋ',20,0,1],['c4','in','새 폰 롤리팝이야? 불빛 완전 예쁘다!!',26,8,1],['c6','in','내일은 체육복을 꼭 가져오세요.',49,0,1]].map((m,i)=>({id:'m'+i,c:m[0],b:m[1],x:m[2],t:ago(m[3],m[4]),rd:m[5]})),
al:[{id:'a0',n:'기상!',h:'07:10',d:[1,2,3,4,5],s:4,on:0},{id:'a1',n:'늦잠',h:'09:30',d:[0,6],s:5,on:0}],
ev:[{id:'e0',n:'지은이 생일 ♥',d:nx(3),h:'12:00',al:0},{id:'e1',n:'영화 보기',d:nx(1),h:'15:30',al:0},{id:'e2',n:'동아리 모임',d:ym+'15',h:'17:00',al:0}],
memo:[{id:'o0',x:'사고 싶은 것\n- 폰 스트랩\n- 롤리팝 사탕 한 통',t:ago(8)},{id:'o1',x:'수학 시험 3단원까지!\n공식 외우기',t:ago(50)}],
ph:[],mus:[],sc:{},sw:null,dic:[],dih:[],led:[],bt:{on:0,nm:'LG-SV800',vis:1,dev:[]},pl:{i:0,rep:0,sh:0,eq:0}}};
/* 받은 문자에 돌아오는 답장(흉내) */
LP.RE={c0:['그래 알았다~ 조심히 와','밥은 먹었니?','용돈 아껴 써라 ^^'],c1:['오냐','아빠는 회의중이다','집에서 보자'],c2:['ㅋㅋㅋ 완전 웃겨','응응! 이따 봐~♡','나 지금 수업중 ㅠㅠ','진짜?? 대박!!'],c3:['ㅇㅇ 알겠음','ㅋㅋㅋㅋ 뭐냐','피씨방 갈래?'],c4:['우와 좋겠다~','나도나도!! *^^*','조금만 기다려줘~'],x:['네 알겠습니다^^','누구세요??','ㅎㅎ 네~','지금은 바빠서 나중에 연락할게요']};
LP.IN=['지금 뭐해? ㅎㅎ','오늘 날씨 짱이다!! *^^*','나 문자 다 썼어 ㅠㅠ 전화해줘','주말에 영화 볼래?','ㅋㅋㅋㅋ 그거 봤어??','잘자~ 내꿈꿔 ♥'];
LP.nm=x=>{const c=LP.S.pb.find(c=>c.id===x||(x&&c.p.replace(/-/g,'')===String(x).replace(/-/g,'')));return c?c.n:LP.dash(x||'발신번호 표시제한')};
LP.pc=x=>LP.S.pb.find(c=>c.id===x||(x&&c.p.replace(/-/g,'')===String(x).replace(/-/g,'')));
LP.dash=s=>{s=String(s);if(!/^\d+$/.test(s))return s;if(s.startsWith('02'))return s.length>9?s.slice(0,2)+'-'+s.slice(2,6)+'-'+s.slice(6):s.length>5?s.slice(0,2)+'-'+s.slice(2,5)+'-'+s.slice(5):s.length>2?s.slice(0,2)+'-'+s.slice(2):s;if(/^01/.test(s)&&s.length>3)return s.length>10?s.slice(0,3)+'-'+s.slice(3,7)+'-'+s.slice(7):s.length>6?s.slice(0,3)+'-'+s.slice(3,s.length>7?6:7)+'-'+s.slice(s.length>7?6:7):s.slice(0,3)+'-'+s.slice(3);return s};
/* 세계 시각: 이름, 시간대, 경도, 위도 */
LP.CT=[['서울','Asia/Seoul',127,37],['도쿄','Asia/Tokyo',139.700,35.700],['베이징','Asia/Shanghai',116.400,39.900],['방콕','Asia/Bangkok',100.500,13.800],['뉴델리','Asia/Kolkata',77.200,28.600],['두바이','Asia/Dubai',55.300,25.200],['모스크바','Europe/Moscow',37.600,55.800],['카이로','Africa/Cairo',31.200,30],['파리','Europe/Paris',2.300,48.900],['런던','Europe/London',0,51.500],['상파울루','America/Sao_Paulo',-46.600,-23.500],['뉴욕','America/New_York',-74,40.700],['시카고','America/Chicago',-87.600,41.900],['로스앤젤레스','America/Los_Angeles',-118.200,34],['호놀룰루','Pacific/Honolulu',-157.900,21.300],['오클랜드','Pacific/Auckland',174.800,-36.900],['시드니','Australia/Sydney',151.200,-33.900]];
/* 전자사전: 영어|뜻|예문 (직접 쓴 짧은 낱말 풀이) */
LP.DIC=`able|~할 수 있는|I am able to swim.
about|~에 대하여, 약|Tell me about it.
accept|받아들이다|She accepted the gift.
achieve|이루다|He achieved his goal.
advice|충고, 조언|Thank you for your advice.
afraid|두려워하는|Don't be afraid.
afternoon|오후|Good afternoon!
again|다시|Try again.
airplane|비행기|The airplane is late.
alarm|경보, 자명종|Set the alarm for seven.
album|앨범, 사진첩|This is my photo album.
always|언제나|She always smiles.
angry|화난|Why are you angry?
animal|동물|What animal do you like?
answer|대답, 대답하다|Answer the phone, please.
apple|사과|An apple a day.
arrive|도착하다|The bus arrived.
autumn|가을|Leaves fall in autumn.
baby|아기|The baby is asleep.
balloon|풍선|A red balloon.
battery|건전지, 배터리|The battery is low.
beautiful|아름다운|What a beautiful day!
because|왜냐하면|Because I love you.
begin|시작하다|Let's begin.
believe|믿다|I believe you.
bird|새|A bird is singing.
birthday|생일|Happy birthday!
blue|파란, 파란색|The sky is blue.
book|책, 예약하다|I read a book.
borrow|빌리다|May I borrow a pen?
brave|용감한|Be brave.
bread|빵|I like fresh bread.
breakfast|아침 식사|I had breakfast.
bridge|다리|We crossed the bridge.
bright|밝은|A bright light.
brother|형제, 오빠, 형|My brother is tall.
button|단추, 버튼|Press the button.
cake|케이크|A piece of cake.
calculator|계산기|Use a calculator.
calendar|달력|Check the calendar.
call|전화하다, 부르다|Call me tonight.
camera|사진기, 카메라|Smile for the camera.
candy|사탕|A sweet candy.
careful|조심하는|Be careful!
catch|잡다|Catch the ball.
change|바꾸다, 잔돈|Keep the change.
cheap|값싼|This is cheap.
child|아이, 어린이|A happy child.
choose|고르다|Choose one.
city|도시|Seoul is a big city.
class|수업, 학급|Class is over.
clean|깨끗한, 청소하다|Clean your room.
climb|오르다|We climbed the hill.
clock|시계|The clock stopped.
close|닫다, 가까운|Close the door.
cloud|구름|A white cloud.
coffee|커피|A cup of coffee.
cold|추운, 감기|It is cold today.
color|색깔|What color is it?
come|오다|Come here.
cook|요리하다, 요리사|Dad cooks well.
country|나라, 시골|My country is Korea.
cousin|사촌|He is my cousin.
cry|울다|Don't cry.
cute|귀여운|What a cute puppy!
dance|춤, 춤추다|Shall we dance?
danger|위험|He is in danger.
daughter|딸|She is my daughter.
decide|결정하다|I can't decide.
delicious|맛있는|It is delicious.
dictionary|사전|Look it up in a dictionary.
different|다른|We are different.
difficult|어려운|A difficult question.
dinner|저녁 식사|Dinner is ready.
doctor|의사|See a doctor.
dream|꿈, 꿈꾸다|Sweet dreams.
drink|마시다|Drink some water.
early|일찍, 이른|I got up early.
easy|쉬운|It is easy.
enjoy|즐기다|Enjoy your meal.
enough|충분한|That is enough.
evening|저녁|Good evening.
exam|시험|I passed the exam.
exercise|운동, 연습|Exercise every day.
face|얼굴|Wash your face.
family|가족|I love my family.
famous|유명한|She is famous.
fast|빠른, 빨리|He runs fast.
favorite|가장 좋아하는|My favorite song.
festival|축제|A school festival.
find|찾다|Find the answer.
finish|끝내다|I finished it.
flower|꽃|A pretty flower.
fly|날다, 파리|Birds fly.
forget|잊다|Don't forget me.
free|자유로운, 무료의|Are you free today?
friend|친구|You are my best friend.
fruit|과일|Eat more fruit.
funny|재미있는, 웃긴|A funny story.
future|미래|In the future.
game|게임, 경기|Let's play a game.
garden|정원|A small garden.
gift|선물|This gift is for you.
give|주다|Give me a hint.
glad|기쁜|Glad to meet you.
glass|유리, 유리잔|A glass of milk.
good|좋은|Good job!
green|초록색|A green tree.
grow|자라다|Kids grow fast.
guess|추측하다|Guess what!
hair|머리카락|Long hair.
happy|행복한|I am happy.
hard|단단한, 열심히|Study hard.
hate|미워하다|I hate bugs.
hear|듣다|Can you hear me?
heart|심장, 마음|With all my heart.
heavy|무거운|A heavy bag.
hello|안녕, 여보세요|Hello, who is this?
help|돕다, 도움|Help me, please.
history|역사|Korean history.
holiday|휴일|Happy holidays!
home|집, 가정|I am home.
homework|숙제|Do your homework.
hope|희망, 바라다|I hope so.
hospital|병원|She is in the hospital.
hungry|배고픈|I am hungry.
hurry|서두르다|Hurry up!
ice|얼음|Ice cream.
idea|생각, 아이디어|Good idea!
important|중요한|An important call.
invite|초대하다|I invited him.
island|섬|Jeju Island.
job|직업, 일|A new job.
join|함께하다|Join us!
joke|농담|Just a joke.
journey|여행|A long journey.
key|열쇠, 단추|Press any key.
kind|친절한, 종류|You are so kind.
kitchen|부엌|Mom is in the kitchen.
know|알다|I know.
language|언어|A foreign language.
laugh|웃다|Don't laugh at me.
learn|배우다|I learn English.
leave|떠나다|Leave me alone.
letter|편지, 글자|I wrote a letter.
library|도서관|A quiet library.
light|빛, 가벼운|Turn on the light.
listen|듣다|Listen to music.
little|작은, 조금|A little star.
lollipop|막대 사탕|I want a lollipop!
lonely|외로운|I feel lonely.
long|긴|A long time ago.
lose|잃다, 지다|I lost my phone.
love|사랑, 사랑하다|I love you.
lucky|운 좋은|Lucky you!
lunch|점심 식사|What's for lunch?
magic|마법|A magic show.
market|시장|A night market.
memory|기억, 추억|Good memories.
message|문자, 전갈|Send me a message.
minute|분, 잠깐|Wait a minute.
mirror|거울|Look in the mirror.
miss|그리워하다, 놓치다|I miss you.
money|돈|I have no money.
month|달, 월|Next month.
moon|달|A full moon.
morning|아침|Good morning.
mountain|산|A high mountain.
movie|영화|Let's watch a movie.
music|음악|I love music.
name|이름|What is your name?
need|필요하다|I need you.
never|결코 ~않다|Never give up.
new|새로운|A new phone.
night|밤|Good night.
noise|소음|What is that noise?
number|숫자, 번호|My phone number.
ocean|대양, 바다|The blue ocean.
often|자주|I often walk.
open|열다, 열린|Open the folder.
parents|부모|My parents.
party|파티|A birthday party.
peace|평화|Peace and love.
people|사람들|Many people came.
phone|전화, 전화기|Whose phone is this?
photo|사진|Take a photo.
picture|그림, 사진|Draw a picture.
pink|분홍색|A pink phone.
plan|계획|I have a plan.
please|부디, 제발|Please call me.
pretty|예쁜, 꽤|You look pretty.
problem|문제|No problem.
promise|약속, 약속하다|I promise.
puppy|강아지|A little puppy.
question|질문|Any questions?
quick|빠른|A quick answer.
quiet|조용한|Be quiet.
rain|비, 비가 오다|It is raining.
rainbow|무지개|Look, a rainbow!
read|읽다|Read it aloud.
ready|준비된|Are you ready?
remember|기억하다|Remember me.
rest|쉬다, 휴식|Take a rest.
rich|부유한|He is rich.
river|강|The Han River.
sad|슬픈|A sad movie.
safe|안전한|Is it safe?
school|학교|I go to school.
sea|바다|By the sea.
season|계절|Four seasons.
secret|비밀|It is a secret.
send|보내다|Send it now.
shine|빛나다|Stars shine.
shy|수줍은|He is shy.
sing|노래하다|Sing a song.
sister|자매, 언니, 누나|My little sister.
sky|하늘|A clear sky.
sleep|자다, 잠|Sleep well.
smile|미소, 미소 짓다|Your smile is nice.
snow|눈, 눈이 오다|White snow.
sometimes|가끔|Sometimes I cry.
song|노래|My favorite song.
sorry|미안한|I am sorry.
special|특별한|A special day.
spring|봄|Spring is here.
star|별|A shooting star.
start|시작하다|Start the game.
station|역|Seoul Station.
stop|멈추다|Stop it!
story|이야기|Tell me a story.
strawberry|딸기|Strawberry milk.
strong|강한|A strong wind.
student|학생|I am a student.
study|공부하다|Study with me.
summer|여름|Summer vacation.
sun|해, 태양|The sun is hot.
surprise|놀라움|What a surprise!
sweet|달콤한|Sweet candy.
teacher|선생님|Our teacher.
thank|감사하다|Thank you.
think|생각하다|I think so.
ticket|표|Two tickets, please.
time|시간|What time is it?
tired|피곤한|I am tired.
today|오늘|Today is Friday.
together|함께|Let's go together.
tomorrow|내일|See you tomorrow.
travel|여행하다|I want to travel.
tree|나무|A tall tree.
true|진짜의|Is it true?
umbrella|우산|Take an umbrella.
understand|이해하다|I understand.
vacation|방학, 휴가|On vacation.
voice|목소리|A soft voice.
wait|기다리다|Wait for me.
walk|걷다|Let's walk.
want|원하다|What do you want?
warm|따뜻한|Warm milk.
watch|보다, 손목시계|Watch out!
water|물|Water, please.
weather|날씨|Nice weather.
weekend|주말|Have a nice weekend.
welcome|환영하다|You are welcome.
wind|바람|The wind blows.
window|창문|Open the window.
winter|겨울|A cold winter.
wish|소원, 바라다|Make a wish.
wonderful|훌륭한|A wonderful world.
word|낱말, 단어|A new word.
work|일하다, 일|I work hard.
world|세계|Around the world.
worry|걱정하다|Don't worry.
write|쓰다|Write your name.
year|해, 년|Happy New Year!
yellow|노란색|A yellow bus.
yesterday|어제|I saw him yesterday.
young|젊은, 어린|You look young.
zoo|동물원|We went to the zoo.`.split('\n').map(l=>l.split('|'));
/* 뒷배경 음악: 이 저장소에서 식으로 만든 샘플 곡 */
LP.TR=null;
})();
