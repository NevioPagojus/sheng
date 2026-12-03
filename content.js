/* Shēng course content.
 * Stable IDs matter: saves reference lesson ids, chapter ids and item ids ("s:ma1", "w:老师").
 * Never rename an id; add new ones instead.
 * Syllables use numbered pinyin with v for ü (lv3 = lǚ). Tone 5 = neutral.
 * Text markup: **bold**, {s:ma1} playable syllable, {w:老师} playable word, line breaks = paragraphs.
 */
window.WORDS = {
  '你':{p:'ni3',de:'du',en:'you'},
  '我':{p:'wo3',de:'ich',en:'I, me'},
  '他':{p:'ta1',de:'er',en:'he'},
  '你好':{p:'ni3 hao3',say:'ni2 hao3',de:'Hallo',en:'hello'},
  '很好':{p:'hen3 hao3',say:'hen2 hao3',de:'sehr gut',en:'very good'},
  '谢谢':{p:'xie4 xie5',de:'danke',en:'thank you'},
  '再见':{p:'zai4 jian4',de:'tschüss',en:'goodbye'},
  '对不起':{p:'dui4 bu5 qi3',de:'Entschuldigung',en:'sorry'},
  '没关系':{p:'mei2 guan1 xi5',de:'macht nichts',en:"it's okay"},
  '老师':{p:'lao3 shi1',de:'Lehrer(in)',en:'teacher'},
  '学生':{p:'xue2 sheng5',de:'Schüler, Student',en:'student'},
  '朋友':{p:'peng2 you5',de:'Freund(in)',en:'friend'},
  '一':{p:'yi1',de:'eins',en:'one'},
  '二':{p:'er4',de:'zwei',en:'two'},
  '三':{p:'san1',de:'drei',en:'three'},
  '四':{p:'si4',de:'vier',en:'four'},
  '五':{p:'wu3',de:'fünf',en:'five'},
  '六':{p:'liu4',de:'sechs',en:'six'},
  '七':{p:'qi1',de:'sieben',en:'seven'},
  '八':{p:'ba1',de:'acht',en:'eight'},
  '九':{p:'jiu3',de:'neun',en:'nine'},
  '十':{p:'shi2',de:'zehn',en:'ten'},
  '吃':{p:'chi1',de:'essen',en:'to eat'},
  '喝':{p:'he1',de:'trinken',en:'to drink'},
  '水':{p:'shui3',de:'Wasser',en:'water'},
  '茶':{p:'cha2',de:'Tee',en:'tea'},
  '咖啡':{p:'ka1 fei1',de:'Kaffee',en:'coffee'},
  '米饭':{p:'mi3 fan4',de:'Reis (gekocht)',en:'rice (cooked)'},
  '面包':{p:'mian4 bao1',de:'Brot',en:'bread'},
  '看':{p:'kan4',de:'sehen, lesen',en:'to look, to read'},
  '听':{p:'ting1',de:'hören',en:'to listen'},
  '说':{p:'shuo1',de:'sprechen',en:'to speak'},
  '去':{p:'qu4',de:'hingehen',en:'to go'},
  '想':{p:'xiang3',de:'möchten, denken',en:'to want, to think'},
  '爱':{p:'ai4',de:'lieben',en:'to love'},
  '喜欢':{p:'xi3 huan5',de:'mögen',en:'to like'},
  '是':{p:'shi4',de:'sein (ist)',en:'to be (is)'},
  '不':{p:'bu4',de:'nicht',en:'not'},
  '很':{p:'hen3',de:'sehr',en:'very'},
  '好':{p:'hao3',de:'gut',en:'good'},
  '大':{p:'da4',de:'groß',en:'big'},
  '小':{p:'xiao3',de:'klein',en:'small'},
  '人':{p:'ren2',de:'Mensch',en:'person'},
  '什么':{p:'shen2 me5',de:'was',en:'what'},
  '吗':{p:'ma5',de:'Fragepartikel',en:'question particle'},
  '叫':{p:'jiao4',de:'heißen',en:'to be called'},
  '名字':{p:'ming2 zi5',de:'Name',en:'name'},
  '中文':{p:'zhong1 wen2',de:'Chinesisch',en:'Chinese'},
  '汉语':{p:'han4 yu3',de:'Chinesisch (Sprache)',en:'Chinese (language)'},
  '现在':{p:'xian4 zai4',de:'jetzt',en:'now'},
  '今天':{p:'jin1 tian1',de:'heute',en:'today'},
  '明天':{p:'ming2 tian1',de:'morgen',en:'tomorrow'},
  '铅笔':{p:'qian1 bi3',de:'Bleistift',en:'pencil'},
  '音乐':{p:'yin1 yue4',de:'Musik',en:'music'},
  '妈妈':{p:'ma1 ma5',de:'Mama',en:'mom'},
  '爸爸':{p:'ba4 ba5',de:'Papa',en:'dad'},
  '学习':{p:'xue2 xi2',de:'lernen',en:'to study'},
  '没有':{p:'mei2 you3',de:'nicht haben',en:'not have'},
  '学校':{p:'xue2 xiao4',de:'Schule',en:'school'},
  '女儿':{p:'nv3 er2',de:'Tochter',en:'daughter'},
  '水果':{p:'shui3 guo3',say:'shui2 guo3',de:'Obst',en:'fruit'},
  '可以':{p:'ke3 yi3',say:'ke2 yi3',de:'dürfen, können',en:'may, can'},
  '好看':{p:'hao3 kan4',de:'hübsch',en:'good-looking'},
  '问题':{p:'wen4 ti2',de:'Frage, Problem',en:'question, problem'},
  '电脑':{p:'dian4 nao3',de:'Computer',en:'computer'},
  '不是':{p:'bu4 shi4',say:'bu2 shi4',de:'ist nicht',en:'is not'},
  '不去':{p:'bu4 qu4',say:'bu2 qu4',de:'geht nicht hin',en:"doesn't go"},
  '不对':{p:'bu4 dui4',say:'bu2 dui4',de:'falsch',en:'not right'},
  '不要':{p:'bu4 yao4',say:'bu2 yao4',de:'will nicht',en:"don't want"},
  '不用':{p:'bu4 yong4',say:'bu2 yong4',de:'nicht nötig',en:'no need'},
  '不好':{p:'bu4 hao3',de:'nicht gut',en:'not good'},
  '不来':{p:'bu4 lai2',de:'kommt nicht',en:"doesn't come"},
  '一个':{p:'yi1 ge4',say:'yi2 ge5',aud:'yi2 ge4',de:'ein(e) (Stück)',en:'one (of sth.)'},
  '一下':{p:'yi1 xia4',say:'yi2 xia4',de:'mal kurz',en:'a bit, briefly'},
  '一样':{p:'yi1 yang4',say:'yi2 yang4',de:'gleich',en:'the same'},
  '一天':{p:'yi1 tian1',say:'yi4 tian1',de:'ein Tag',en:'one day'},
  '一直':{p:'yi1 zhi2',say:'yi4 zhi2',de:'immer, geradeaus',en:'always, straight on'},
  '一起':{p:'yi1 qi3',say:'yi4 qi3',de:'zusammen',en:'together'},
  '一般':{p:'yi1 ban1',say:'yi4 ban1',de:'normalerweise',en:'usually'},
};

const S = a => a.map(x => 's:' + x), Wd = a => a.map(x => 'w:' + x);
const T = (de, en) => ({ de, en });

window.COURSE = { phases: [
{ id:'p0', title:T('Phase 0 · Laute & Pinyin','Phase 0 · Sounds & Pinyin'),
  desc:T('Töne, Anlaute, Auslaute, Schreibregeln und erste Wörter – nur nach Gehör.','Tones, initials, finals, spelling rules and first words – by ear only.'),
  chapters:[

/* ───────────── 1 TONES ───────────── */
{ id:'c1', title:T('Die Töne','The tones'), lessons:[
 { id:'c1l1', title:T('Vier Töne','Four tones'), learn:S(['ma1','ma2','ma3','ma4','ba1','ba2','ba3','ba4','yi1','yi2','yi3','yi4']), blocks:[
   {t:'text', ...T(
     'Jede chinesische Silbe hat eine **Tonhöhen-Melodie**. Gleiche Laute, anderer Ton = anderes Wort.\n{s:ma1} Mutter · {s:ma2} Hanf · {s:ma3} Pferd · {s:ma4} schimpfen\nTippe auf eine Silbe, um sie zu hören.',
     'Every Chinese syllable has a **pitch melody**. Same sounds, different tone = different word.\n{s:ma1} mother · {s:ma2} hemp · {s:ma3} horse · {s:ma4} to scold\nTap a syllable to hear it.')},
   {t:'contour', syl:'ma'},
   {t:'rule', title:T('Die Tonskala 1–5','The 1–5 pitch scale'), ...T(
     'Stell dir deinen Stimmumfang als Skala von 1 (tief) bis 5 (hoch) vor.\n**1. Ton** 5→5 · hoch und flach, wie ein gehaltener Ton\n**2. Ton** 3→5 · steigend, wie ein überraschtes „Ja?“\n**3. Ton** 2→1→4 · tief, oft knarzig\n**4. Ton** 5→1 · scharf fallend, wie ein genervtes „Nein!“',
     'Think of your voice range as a scale from 1 (low) to 5 (high).\n**Tone 1** 5→5 · high and flat, like a held note\n**Tone 2** 3→5 · rising, like a surprised "yeah?"\n**Tone 3** 2→1→4 · low, often creaky\n**Tone 4** 5→1 · sharp fall, like an annoyed "no!"')},
   {t:'grid', rows:[['ma1','ma2','ma3','ma4'],['ba1','ba2','ba3','ba4'],['yi1','yi2','yi3','yi4']]},
   {t:'speak', items:['ma1','ma2','ma3','ma4']},
   {t:'drill', kind:'tone', items:['ma1','ma2','ma3','ma4','ba1','ba2','ba3','ba4','yi1','yi2','yi3','yi4'], n:10},
 ]},
 { id:'c1l2', title:T('1. vs. 4. Ton','Tone 1 vs. 4'), learn:S(['da1','da4','gao1','gao4','shu1','shu4','qu1','qu4']), blocks:[
   {t:'text', ...T(
     'Der **1. Ton** bleibt oben – kein Absinken am Ende. Der **4. Ton** startet genauso hoch und fällt dann schnell und entschlossen.\nTypischer Fehler: den 4. Ton zu schwach fallen lassen. Lieber übertreiben.',
     '**Tone 1** stays high – no dropping at the end. **Tone 4** starts just as high, then falls fast and decisively.\nCommon mistake: a weak tone 4. Exaggerate it.')},
   {t:'grid', rows:[['da1','da4'],['gao1','gao4'],['shu1','shu4'],['qu1','qu4']]},
   {t:'speak', items:['da1','da4','gao1','gao4']},
   {t:'drill', kind:'tone', tones:[1,4], items:['da1','da4','gao1','gao4','shu1','shu4','qu1','qu4','ma1','ma4','ba1','ba4'], n:10},
 ]},
 { id:'c1l3', title:T('2. vs. 3. Ton','Tone 2 vs. 3'), learn:S(['mai2','mai3','hao2','hao3','you2','you3','mi2','mi3']), blocks:[
   {t:'text', ...T(
     'Das ist die schwierigste Unterscheidung. Der **2. Ton** steigt klar nach oben. Der **3. Ton** geht nach **unten** – das Tiefe ist sein Kern.',
     'This is the hardest pair. **Tone 2** clearly rises. **Tone 3** goes **down** – being low is its core.')},
   {t:'rule', title:T('Der „halbe“ 3. Ton','The "half" third tone'), ...T(
     'Im normalen Sprechen steigt der 3. Ton fast nie wieder an. Er ist einfach **tief** (2→1). Den vollen Bogen (2→1→4) hörst du nur am Satzende oder bei isolierten Silben – wie in diesen Aufnahmen.',
     'In normal speech, tone 3 almost never rises again. It is simply **low** (2→1). You only hear the full dip (2→1→4) at the end of a sentence or on isolated syllables – like in these recordings.')},
   {t:'grid', rows:[['mai2','mai3'],['hao2','hao3'],['you2','you3'],['mi2','mi3']]},
   {t:'speak', items:['mai2','mai3','hao2','hao3']},
   {t:'drill', kind:'tone', tones:[2,3], items:['mai2','mai3','hao2','hao3','you2','you3','mi2','mi3','ma2','ma3','ba2','ba3'], n:10},
 ]},
 { id:'c1l4', title:T('Neutraler Ton & Mix','Neutral tone & mix'), learn:Wd(['妈妈','爸爸','谢谢','什么']), blocks:[
   {t:'text', ...T(
     'Der **neutrale Ton** ist kurz und leicht – ohne Tonzeichen. Seine Höhe ergibt sich aus der Silbe davor. Er steht oft auf der zweiten Silbe von Wörtern und bei Partikeln wie {w:吗}.',
     'The **neutral tone** is short and light – no tone mark. Its pitch depends on the syllable before it. It often sits on the second syllable of words and on particles like {w:吗}.')},
   {t:'words', items:['妈妈','爸爸','谢谢','什么','名字','吗']},
   {t:'speak', words:['妈妈','爸爸','谢谢','什么']},
   {t:'drill', kind:'tone', items:['ma1','ma2','ma3','ma4','da1','da4','mai2','mai3','hao2','hao3','gao1','gao4','yi1','yi2','yi3','yi4','mi2','mi3','qu1','qu4'], n:12},
 ]},
], test:[{kind:'tone', items:['ma1','ma2','ma3','ma4','ba1','ba2','ba3','ba4','yi1','yi2','yi3','yi4','da1','da4','gao1','gao4','shu1','shu4','qu1','qu4','mai2','mai3','hao2','hao3','you2','you3','mi2','mi3','tang1','tang2','tang3','tang4','wen1','wen2','wen3','wen4'], n:20}]},

/* ───────────── 2 INITIALS ───────────── */
{ id:'c2', title:T('Anlaute','Initials'), lessons:[
 { id:'c2l1', title:T('b p m f · Behauchung','b p m f · aspiration'), learn:S(['ba1','pa1','bu4','pu4','bi3','pi3','bao3','pao3','fa1','fo2']), blocks:[
   {t:'text', ...T(
     'Im Pinyin unterscheiden sich **b** und **p** nicht durch Stimmhaftigkeit, sondern durch **Behauchung**: p kommt mit einem kräftigen Luftstoß, b ohne.\nDeutsches p, t, k sind schon behaucht – die passen. Für b denk an das p in „**Sp**aß“: ein p ohne Luftstoß.',
     'In pinyin, **b** and **p** differ not by voicing but by **aspiration**: p comes with a strong puff of air, b without.\nEnglish p, t, k at the start of a word are already aspirated. For b, think of the p in "**sp**in": a p with no puff.')},
   {t:'rule', title:T('Papiertest','Paper test'), ...T(
     'Halte ein Blatt Papier vor den Mund. Bei {s:pa1} sollte es sich bewegen, bei {s:ba1} kaum.',
     'Hold a sheet of paper in front of your mouth. It should move on {s:pa1} and barely on {s:ba1}.')},
   {t:'grid', rows:[['ba1','pa1'],['bu4','pu4'],['bi3','pi3'],['bao3','pao3'],['ma1','fa1','mo2','fo2']]},
   {t:'speak', items:['ba1','pa1','bu4','pu4']},
   {t:'drill', kind:'choose', items:[['ba1','pa1'],['bu4','pu4'],['bi3','pi3'],['bao3','pao3'],['ma2','fa2'],['bo1','po1']], n:10},
 ]},
 { id:'c2l2', title:T('d t n l · g k h','d t n l · g k h'), learn:S(['da4','ta4','du1','tu1','ge1','ke1','gu3','ku3','he1','hao3','na3','la3']), blocks:[
   {t:'text', ...T(
     'Gleiches Prinzip: **d/t** und **g/k** sind unbehaucht/behaucht.\n**h** ist rau und hinten im Hals – wie das **ch in „Bach“**, nicht wie das deutsche h.',
     'Same principle: **d/t** and **g/k** are unaspirated/aspirated.\n**h** is rough and back in the throat – like the **ch in Scottish "loch"**, not an English h.')},
   {t:'grid', rows:[['da4','ta4'],['du1','tu1'],['ge1','ke1'],['gu3','ku3'],['he1','hu2','hao3','hen3'],['na3','la3','nv3','lv3']]},
   {t:'speak', items:['da4','ta4','ge1','ke1','he1']},
   {t:'drill', kind:'choose', items:[['da4','ta4'],['du1','tu1'],['ge1','ke1'],['gu3','ku3'],['gai3','kai3'],['na3','la3'],['he1','ke1']], n:10},
 ]},
 { id:'c2l3', title:T('j q x','j q x'), learn:S(['ji1','qi1','xi1','jia1','qia1','xia1','jing1','qing1','xing1']), blocks:[
   {t:'text', ...T(
     'Bei **j q x** liegt die Zunge flach, die Spitze hinter den unteren Zähnen.\n**x** ist fast genau das **ch in „ich“**.\n**j** ist wie x, aber mit einem weichen „t“ davor (unbehaucht), **q** dasselbe **mit** Luftstoß.\nj q x stehen nur vor **i** und **ü**.',
     'For **j q x** the tongue lies flat, its tip behind the lower teeth.\n**x** is like a soft "sh" with a smile – close to German "ich".\n**j** is like x with a soft "t" in front (unaspirated), **q** the same **with** a puff of air.\nj q x only appear before **i** and **ü**.')},
   {t:'grid', rows:[['ji1','qi1','xi1'],['jia1','qia1','xia1'],['jiao4','qiao4','xiao4'],['ju2','qu2','xu2']]},
   {t:'speak', items:['ji1','qi1','xi1','xiao4']},
   {t:'drill', kind:'choose', items:[['ji1','qi1','xi1'],['jia1','qia1','xia1'],['jing1','qing1','xing1'],['ju4','qu4','xu4'],['jiao4','qiao4','xiao4']], n:10},
 ]},
 { id:'c2l4', title:T('zh ch sh r','zh ch sh r'), learn:S(['zha1','cha1','sha1','zhu4','chu4','shu4','ren2','rou4']), blocks:[
   {t:'text', ...T(
     '**zh ch sh r** sind „retroflex“: Die Zungenspitze geht **nach oben und leicht zurück**, hinter den Zahndamm.\n**sh** ≈ deutsches „sch“ mit zurückgebogener Zunge.\n**zh** = unbehaucht, **ch** = behaucht.\n**r** ist kein gerolltes R – eher ein summendes „sh“ mit Stimme.',
     '**zh ch sh r** are "retroflex": the tongue tip goes **up and slightly back**, behind the gum ridge.\n**sh** ≈ English "sh" with the tongue curled back.\n**zh** = unaspirated, **ch** = aspirated.\n**r** is not rolled – more like a voiced, buzzing "sh", close to the "s" in "pleasure".')},
   {t:'grid', rows:[['zha1','cha1','sha1'],['zhu4','chu4','shu4'],['zhe4','che4','she4'],['ren2','rou4','re4','ri4']]},
   {t:'speak', items:['zha1','cha1','sha1','ren2']},
   {t:'drill', kind:'choose', items:[['zha1','cha1','sha1'],['zhu4','chu4','shu4'],['zhe4','che4','she4'],['zhou1','chou1','shou1']], n:10},
 ]},
 { id:'c2l5', title:T('z c s & der große Vergleich','z c s & the big comparison'), learn:S(['zi4','ci4','si4','zao3','cao3','sao3','zhi1','chi1','shi1']), blocks:[
   {t:'text', ...T(
     '**z** = „ds“ ohne Luft, **c** = „ts“ **mit** kräftigem Luftstoß (wie deutsches z in „Zeit“, nur luftiger), **s** = immer scharfes s, nie summend.',
     '**z** = "ds" without air, **c** = "ts" **with** a strong puff (like "ts" in "cats", but airier), **s** = always a sharp s, never buzzing.')},
   {t:'rule', title:T('Das „-i“ nach z c s zh ch sh r','The "-i" after z c s zh ch sh r'), ...T(
     'Nach diesen sieben Anlauten ist **-i kein i**. Es ist ein Summen, das den Konsonanten einfach verlängert.\n{s:si1} ≠ {s:xi1} · {s:shi1} ≠ {s:xi1}',
     'After these seven initials, **-i is not an i**. It is a buzz that simply continues the consonant.\n{s:si1} ≠ {s:xi1} · {s:shi1} ≠ {s:xi1}')},
   {t:'grid', rows:[['zi4','ci4','si4'],['zao3','cao3','sao3'],['zhi1','zi1','ji1'],['chi1','ci1','qi1'],['shi1','si1','xi1']]},
   {t:'speak', items:['zi4','ci4','si4','shi1','si1','xi1']},
   {t:'drill', kind:'choose', items:[['zi4','ci4','si4'],['zao3','cao3','sao3'],['zhi1','zi1','ji1'],['chi1','ci1','qi1'],['shi1','si1','xi1']], n:12},
 ]},
], test:[{kind:'choose', items:[['ba1','pa1'],['bu4','pu4'],['da4','ta4'],['ge1','ke1'],['he1','ke1'],['ji1','qi1','xi1'],['jing1','qing1','xing1'],['zha1','cha1','sha1'],['zhu4','chu4','shu4'],['zi4','ci4','si4'],['zhi1','zi1','ji1'],['chi1','ci1','qi1'],['shi1','si1','xi1'],['na3','la3']], n:20}]},

/* ───────────── 3 FINALS ───────────── */
{ id:'c3', title:T('Auslaute','Finals'), lessons:[
 { id:'c3l1', title:T('a o e i u ü','a o e i u ü'), learn:S(['a1','o1','e2','yi1','wu3','yu2','nv3','lv4']), blocks:[
   {t:'text', ...T(
     '**a** wie in „Vater“. **i** wie „ie“. **u** wie „u“. **ü** wie das deutsche ü – das hast du schon!\n**e** ist die Falle: kein deutsches e, sondern ein ungerundetes, gepresstes „ö/ä“ hinten im Mund: {s:e2}, {s:he1}.\n**o** klingt fast wie „uo“: {s:bo1}.',
     '**a** as in "father". **i** as in "see". **u** as in "too". **ü** = "ee" said with rounded lips (German ü).\n**e** is the trap: not an English e, but an unrounded "uh" from the back of the mouth: {s:e2}, {s:he1}.\n**o** sounds almost like "uo": {s:bo1}.')},
   {t:'grid', rows:[['a1','o1','e2'],['yi1','wu3','yu2'],['nv3','nu3'],['lv4','lu4']]},
   {t:'speak', items:['e2','he1','yu2','nv3']},
   {t:'drill', kind:'choose', items:[['he1','hu1'],['ke3','ku3'],['nv3','nu3'],['lv4','lu4'],['ge1','gu1'],['yu2','wu2']], n:10},
 ]},
 { id:'c3l2', title:T('ai ei ao ou','ai ei ao ou'), learn:S(['mai3','mei3','hao3','hou3','gao1','gou1','lai2','lei2']), blocks:[
   {t:'text', ...T(
     '**ai** wie „Mai“ · **ei** wie englisch „hey“ · **ao** wie „au“ · **ou** wie englisch „go“.',
     '**ai** as in "eye" · **ei** as in "hey" · **ao** as in "how" · **ou** as in "go".')},
   {t:'grid', rows:[['mai3','mei3'],['hao3','hou3'],['gao1','gou1'],['lai2','lei2']]},
   {t:'speak', items:['mai3','mei3','hao3','hou3']},
   {t:'drill', kind:'choose', items:[['mai3','mei3'],['hao3','hou3'],['gao1','gou1'],['lai2','lei2'],['bai3','bei3'],['dao4','dou4']], n:10},
 ]},
 { id:'c3l3', title:T('i- · u- · ü- Auslaute','i- · u- · ü- finals'), learn:S(['jia1','jie1','jiao1','jiu1','gua1','guo1','guai1','gui1','xue2','yue4']), blocks:[
   {t:'text', ...T(
     'Viele Auslaute starten mit einem kurzen i, u oder ü als Gleitlaut:\n**ia ie iao iu** · {s:jia1} {s:jie1} {s:jiao1} {s:jiu1}\n**ua uo uai ui** · {s:gua1} {s:guo1} {s:guai1} {s:gui1}\n**üe** · {s:xue2} {s:yue4}\n**ie** klingt wie „je“, nicht „i-e“.',
     'Many finals start with a short i, u or ü glide:\n**ia ie iao iu** · {s:jia1} {s:jie1} {s:jiao1} {s:jiu1}\n**ua uo uai ui** · {s:gua1} {s:guo1} {s:guai1} {s:gui1}\n**üe** · {s:xue2} {s:yue4}\n**ie** sounds like "ye", not "ee-eh".')},
   {t:'grid', rows:[['jia1','jie1','jiao1','jiu1'],['gua1','guo1','guai1','gui1'],['xue2','yue4','jue2']]},
   {t:'speak', items:['jie1','jiao1','guo1','xue2']},
   {t:'drill', kind:'choose', items:[['jia1','jie1'],['jiao1','jiu1'],['gua1','guo1'],['guai1','gui1'],['xie4','xue4'],['xiao3','xiu3']], n:10},
 ]},
 { id:'c3l4', title:T('-n vs. -ng','-n vs. -ng'), learn:S(['ban1','bang1','fen1','feng1','xin1','xing1','tian1','chuan2','chuang2']), blocks:[
   {t:'text', ...T(
     '**-n**: Zungenspitze vorne am Zahndamm. **-ng**: hinten, wie in „la**ng**“ – kein hörbares g.\nVorsicht: **ian** klingt wie „**ien**“ ({s:tian1}), **un** ist eigentlich „uen“ ({s:lun2}).',
     '**-n**: tongue tip at the front, on the gum ridge. **-ng**: at the back, as in "si**ng**" – no audible g.\nCareful: **ian** sounds like "**yen**" ({s:tian1}), **un** is really "uen" ({s:lun2}).')},
   {t:'grid', rows:[['ban1','bang1'],['fen1','feng1'],['xin1','xing1'],['lan2','lang2'],['chuan2','chuang2'],['tian1','dong1','lun2']]},
   {t:'speak', items:['ban1','bang1','xin1','xing1','tian1']},
   {t:'drill', kind:'choose', items:[['ban1','bang1'],['fen1','feng1'],['xin1','xing1'],['lan2','lang2'],['chuan2','chuang2'],['yan2','yang2'],['men2','meng2']], n:10},
 ]},
 { id:'c3l5', title:T('er & Diktat','er & dictation'), learn:S(['er2','er3','er4','ni3','shi4','xie4','hao3']), blocks:[
   {t:'text', ...T(
     '**er** ist ein eigener Auslaut: ein „ə“ mit zurückgebogener Zunge – wie amerikanisches „er“. {s:er4} heißt „zwei“.\nAb jetzt kommt **Diktat**: Du hörst eine Silbe und tippst Pinyin mit Tonzahl, z. B. **ma3** (für ü: **v** oder **ü**).',
     '**er** is a final of its own: an "uh" with the tongue curled back – like American "er". {s:er4} means "two".\nNow comes **dictation**: you hear a syllable and type pinyin with a tone number, e.g. **ma3** (for ü type **v** or **ü**).')},
   {t:'grid', rows:[['er2','er3','er4']]},
   {t:'drill', kind:'dictate', items:['er4','ma3','hao3','shi4','xie4','ni3','ba1','da4','qu4','lv4','xue2','tian1'], n:8},
 ]},
], test:[
  {kind:'choose', items:[['he1','hu1'],['nv3','nu3'],['mai3','mei3'],['hao3','hou3'],['jia1','jie1'],['gua1','guo1'],['xie4','xue4'],['ban1','bang1'],['xin1','xing1'],['chuan2','chuang2']], n:12},
  {kind:'dictate', items:['ma3','hao3','shi4','xie4','ni3','da4','qu4','lv4','xue2','tian1','gao1','mei3','bang1','er4','zhi1','ci4'], n:8}]},

/* ───────────── 4 SPELLING ───────────── */
{ id:'c4', title:T('Schreibregeln','Spelling rules'), lessons:[
 { id:'c4l1', title:T('y & w','y & w'), learn:S(['yi1','ya2','ye3','yin1','ying1','wu3','wa1','wo3','yu2','yue4','yuan2','yun2']), blocks:[
   {t:'text', ...T(
     'Hat eine Silbe **keinen Anlaut**, wird sie umgeschrieben – die Aussprache bleibt gleich:',
     'When a syllable has **no initial**, its spelling changes – the pronunciation stays the same:')},
   {t:'rule', title:T('Die Regeln','The rules'), ...T(
     '**i** → yi · in → yin · ing → ying · ia → ya · ie → ye · iao → yao · iou → you · ian → yan\n**u** → wu · ua → wa · uo → wo · uai → wai · uei → wei · uan → wan · uen → wen\n**ü** → yu · üe → yue · üan → yuan · ün → yun',
     '**i** → yi · in → yin · ing → ying · ia → ya · ie → ye · iao → yao · iou → you · ian → yan\n**u** → wu · ua → wa · uo → wo · uai → wai · uei → wei · uan → wan · uen → wen\n**ü** → yu · üe → yue · üan → yuan · ün → yun')},
   {t:'grid', rows:[['yi1','ya2','ye3','yin1','ying1'],['wu3','wa1','wo3','wei4'],['yu2','yue4','yuan2','yun2']]},
   {t:'drill', kind:'mc', items:[
     {q:'∅ + i',a:'yi',o:['i','yi','wi']},{q:'∅ + ie',a:'ye',o:['ie','yie','ye']},{q:'∅ + iou',a:'you',o:['iu','you','yiu']},
     {q:'∅ + u',a:'wu',o:['u','wu','yu']},{q:'∅ + uo',a:'wo',o:['uo','wuo','wo']},{q:'∅ + uei',a:'wei',o:['ui','wui','wei']},
     {q:'∅ + ü',a:'yu',o:['ü','yu','wu']},{q:'∅ + üe',a:'yue',o:['üe','yue','ye']},{q:'∅ + üan',a:'yuan',o:['yan','yuan','wan']},
     {q:'∅ + ing',a:'ying',o:['ing','ying','yng']},{q:'∅ + ian',a:'yan',o:['yian','yan','ian']},{q:'∅ + ün',a:'yun',o:['yun','yin','wun']}], n:10},
 ]},
 { id:'c4l2', title:T('Kurzformen & ü-Punkte','Short forms & ü dots'), learn:S(['liu4','gui4','lun4','ju4','qu4','xue2','nv3','lv4']), blocks:[
   {t:'rule', title:T('Drei Kurzformen','Three short forms'), ...T(
     'Nach einem Anlaut fällt ein Vokal weg – gesprochen wird er trotzdem leicht:\n**iou → iu** {s:liu4} · **uei → ui** {s:gui4} · **uen → un** {s:lun4}',
     'After an initial, one vowel is dropped in writing – but still lightly pronounced:\n**iou → iu** {s:liu4} · **uei → ui** {s:gui4} · **uen → un** {s:lun4}')},
   {t:'rule', title:T('Wann ü seine Punkte verliert','When ü loses its dots'), ...T(
     'Nach **j q x y** wird ü als **u** geschrieben, weil dort nie ein echtes u stehen kann: {s:ju4} {s:qu4} {s:xue2} {s:yu2}.\nNur nach **n** und **l** bleiben die Punkte, weil es nu und lu auch gibt: {s:nv3} ≠ {s:nu3}, {s:lv4} ≠ {s:lu4}.',
     'After **j q x y**, ü is written **u**, because a real u can never follow them: {s:ju4} {s:qu4} {s:xue2} {s:yu2}.\nOnly after **n** and **l** do the dots stay, because nu and lu also exist: {s:nv3} ≠ {s:nu3}, {s:lv4} ≠ {s:lu4}.')},
   {t:'drill', kind:'mc', items:[
     {q:'l + iou',a:'liu',o:['liou','liu','lio']},{q:'g + uei',a:'gui',o:['guei','gui','gei']},{q:'l + uen',a:'lun',o:['luen','lun','len']},
     {q:'j + ü',a:'ju',o:['jü','ju','jiu']},{q:'x + üe',a:'xue',o:['xüe','xue','xie']},{q:'q + ün',a:'qun',o:['qün','qun','qin']},
     {q:'n + ü',a:'nü',o:['nu','nü','niu']},{q:'l + ü',a:'lü',o:['lu','lü','lv']},{q:'d + uei',a:'dui',o:['duei','dui','dei']},
     {q:'j + iou',a:'jiu',o:['jiou','jiu','jou']}], n:10},
 ]},
 { id:'c4l3', title:T('Wohin kommt das Tonzeichen?','Where does the tone mark go?'), learn:S(['xiao3','liu4','gui4','duo1','hao3','mei2']), blocks:[
   {t:'rule', title:T('Die Regel in 3 Schritten','The rule in 3 steps'), ...T(
     '1. Gibt es **a** oder **e** → darauf: hǎo, méi, xiǎo\n2. Bei **ou** → auf das o: dōu\n3. Sonst → auf den **letzten Vokal**: liù, guì, duō\nDas Zeichen ersetzt den i-Punkt: nǐ.',
     '1. If there is an **a** or **e** → on it: hǎo, méi, xiǎo\n2. For **ou** → on the o: dōu\n3. Otherwise → on the **last vowel**: liù, guì, duō\nThe mark replaces the dot on i: nǐ.')},
   {t:'drill', kind:'mark', items:['xiao3','liu4','gui4','duo1','hao3','mei2','dou1','jiao4','shui3','xue2','tian1','huai4','niu2','zui4'], n:10},
   {t:'drill', kind:'dictate', items:['xiao3','liu4','gui4','duo1','mei2','dou1','jiao4','shui3'], n:6},
 ]},
], test:[
  {kind:'mc', items:[{q:'∅ + ie',a:'ye',o:['ie','yie','ye']},{q:'∅ + uei',a:'wei',o:['ui','wui','wei']},{q:'∅ + üan',a:'yuan',o:['yan','yuan','wan']},{q:'l + iou',a:'liu',o:['liou','liu','lio']},{q:'j + ü',a:'ju',o:['jü','ju','jiu']},{q:'n + ü',a:'nü',o:['nu','nü','niu']},{q:'g + uei',a:'gui',o:['guei','gui','gei']},{q:'x + üe',a:'xue',o:['xüe','xue','xie']}], n:8},
  {kind:'mark', items:['xiao3','liu4','gui4','duo1','dou1','jiao4','shui3','huai4','niu2','zui4'], n:6},
  {kind:'dictate', items:['xiao3','liu4','gui4','duo1','mei2','dou1','jiao4','shui3','yue4','wo3','yuan2'], n:6}]},

/* ───────────── 5 SANDHI ───────────── */
{ id:'c5', title:T('Tonänderungen','Tone changes'), lessons:[
 { id:'c5l1', title:T('3 + 3 → 2 + 3','3 + 3 → 2 + 3'), learn:Wd(['你好','可以','水果','很好']), blocks:[
   {t:'text', ...T(
     'Folgen zwei **3. Töne** aufeinander, wird der erste zum **2. Ton** gesprochen. Geschrieben wird weiterhin der 3. Ton.',
     'When two **third tones** follow each other, the first is spoken as a **second tone**. It is still written as tone 3.')},
   {t:'rule', title:T('Geschrieben vs. gesprochen','Written vs. spoken'), ...T(
     '你好 nǐ hǎo → **ní** hǎo\n可以 kěyǐ → **ké**yǐ\n水果 shuǐguǒ → **shuí**guǒ',
     '你好 nǐ hǎo → **ní** hǎo\n可以 kěyǐ → **ké**yǐ\n水果 shuǐguǒ → **shuí**guǒ')},
   {t:'words', items:['你好','可以','水果','很好'], sandhi:true},
   {t:'speak', words:['你好','可以','水果']},
   {t:'drill', kind:'sandhi', items:['你好','可以','水果','很好','不好','好看'], n:6},
 ]},
 { id:'c5l2', title:T('不 bù','不 bù'), learn:Wd(['不是','不对','不要','不好']), blocks:[
   {t:'rule', title:T('Regel','Rule'), ...T(
     '不 ist normalerweise **bù**. Vor einem **4. Ton** wird es zu **bú**.\n不是 bú shì · 不对 bú duì · 不要 bú yào\naber: 不好 bù hǎo · 不来 bù lái',
     '不 is normally **bù**. Before a **fourth tone** it becomes **bú**.\n不是 bú shì · 不对 bú duì · 不要 bú yào\nbut: 不好 bù hǎo · 不来 bù lái')},
   {t:'words', items:['不是','不对','不要','不用','不去','不好','不来'], sandhi:true},
   {t:'drill', kind:'sandhi', items:['不是','不对','不要','不用','不去','不好','不来'], n:7},
 ]},
 { id:'c5l3', title:T('一 yī','一 yī'), learn:Wd(['一个','一下','一天','一起']), blocks:[
   {t:'rule', title:T('Regel','Rule'), ...T(
     '**yī** allein, beim Zählen und in Ordnungszahlen.\nVor einem **4. Ton** → **yí**: 一个 yí gè · 一下 yíxià · 一样 yíyàng\nVor **1./2./3. Ton** → **yì**: 一天 yì tiān · 一直 yìzhí · 一起 yìqǐ',
     '**yī** on its own, when counting and in ordinals.\nBefore a **4th tone** → **yí**: 一个 yí gè · 一下 yíxià · 一样 yíyàng\nBefore **tone 1/2/3** → **yì**: 一天 yì tiān · 一直 yìzhí · 一起 yìqǐ')},
   {t:'text', ...T(
     'Bei 一个 ist 个 im Satz oft neutral (yí ge) – die Änderung kommt aber vom ursprünglichen 4. Ton.\nViele Lehrbücher schreiben bei 不 und 一 direkt den gesprochenen Ton. Beides ist üblich.',
     'In 一个, 个 is often neutral in speech (yí ge) – but the change comes from its original 4th tone.\nMany textbooks write the spoken tone for 不 and 一 directly. Both are common.')},
   {t:'words', items:['一个','一下','一样','一天','一直','一起','一般'], sandhi:true},
   {t:'drill', kind:'sandhi', items:['一个','一下','一样','一天','一直','一起','一般'], n:7},
 ]},
], test:[{kind:'sandhi', items:['你好','可以','水果','很好','不好','好看','不是','不对','不要','不用','不去','不来','一个','一下','一样','一天','一直','一起','一般'], n:15}]},

/* ───────────── 6 TONE PAIRS ───────────── */
{ id:'c6', title:T('Tonpaare','Tone pairs'), lessons:[
 { id:'c6l1', title:T('1. Ton + …','Tone 1 + …'), learn:Wd(['今天','咖啡','中文','铅笔','音乐','妈妈']), blocks:[
   {t:'text', ...T(
     'Die meisten Wörter haben zwei Silben. Ab jetzt übst du **Tonpaare** – so klingen Töne im echten Sprechen.\nHier: Wörter, die mit dem **1. Ton** beginnen. Halte die erste Silbe hoch und stabil.',
     'Most words have two syllables. From now on you practise **tone pairs** – this is how tones sound in real speech.\nHere: words starting with **tone 1**. Keep the first syllable high and steady.')},
   {t:'words', items:['今天','咖啡','中文','铅笔','音乐','妈妈']},
   {t:'speak', words:['今天','中文','铅笔','音乐']},
   {t:'drill', kind:'pattern', items:['今天','咖啡','中文','铅笔','音乐','妈妈','明天','老师'], n:8},
 ]},
 { id:'c6l2', title:T('2. Ton + …','Tone 2 + …'), learn:Wd(['明天','学习','没有','学校','什么','名字']), blocks:[
   {t:'text', ...T('Wörter mit dem **2. Ton** zuerst. Lass die erste Silbe klar steigen.','Words starting with **tone 2**. Let the first syllable clearly rise.')},
   {t:'words', items:['明天','学习','没有','学校','什么','名字']},
   {t:'speak', words:['明天','学习','没有','学校']},
   {t:'drill', kind:'pattern', items:['明天','学习','没有','学校','什么','名字','今天','中文'], n:8},
 ]},
 { id:'c6l3', title:T('3. Ton + …','Tone 3 + …'), learn:Wd(['老师','女儿','好看','喜欢','可以']), blocks:[
   {t:'text', ...T(
     'Wörter mit dem **3. Ton** zuerst. Hier hörst du den **halben 3. Ton**: tief, ohne Wiederanstieg. Bei 3 + 3 → 2 + 3 (z. B. {w:可以}).',
     'Words starting with **tone 3**. Here you hear the **half third tone**: low, no rise. For 3 + 3 → 2 + 3 (e.g. {w:可以}).')},
   {t:'words', items:['老师','女儿','好看','喜欢','可以']},
   {t:'speak', words:['老师','女儿','好看','喜欢']},
   {t:'drill', kind:'pattern', items:['老师','女儿','好看','喜欢','可以','没有','学习'], n:8},
 ]},
 { id:'c6l4', title:T('4. Ton + …','Tone 4 + …'), learn:Wd(['面包','问题','汉语','电脑','现在','谢谢','爸爸']), blocks:[
   {t:'text', ...T('Wörter mit dem **4. Ton** zuerst. Starte die erste Silbe hoch und lass sie fallen.','Words starting with **tone 4**. Start the first syllable high and let it fall.')},
   {t:'words', items:['面包','问题','汉语','电脑','现在','谢谢','爸爸']},
   {t:'speak', words:['面包','问题','电脑','现在']},
   {t:'drill', kind:'pattern', items:['面包','问题','汉语','电脑','现在','谢谢','爸爸','好看'], n:8},
 ]},
 { id:'c6l5', title:T('Gemischt','Mixed'), learn:[], blocks:[
   {t:'text', ...T('Alle Tonpaare gemischt. Nimm dich bei mindestens fünf Wörtern auf und vergleiche.','All tone pairs mixed. Record yourself on at least five words and compare.')},
   {t:'speak', words:['今天','明天','老师','现在','音乐','学校','好看','问题']},
   {t:'drill', kind:'pattern', items:['今天','咖啡','中文','铅笔','音乐','明天','学习','没有','学校','老师','女儿','好看','面包','问题','电脑','现在','可以','什么','谢谢'], n:12},
 ]},
], test:[{kind:'pattern', items:['今天','咖啡','中文','铅笔','音乐','妈妈','明天','学习','没有','学校','什么','名字','老师','女儿','好看','喜欢','可以','面包','问题','汉语','电脑','现在','谢谢','爸爸'], n:16}]},

/* ───────────── 7 FIRST WORDS ───────────── */
{ id:'c7', title:T('Erste Wörter','First words'), lessons:[
 { id:'c7l1', title:T('Menschen & Grüße','People & greetings'), learn:Wd(['你','我','他','你好','再见','对不起','没关系','学生','朋友']), blocks:[
   {t:'text', ...T('Erste Wörter – nur nach Gehör. Die Schriftzeichen siehst du schon, lernen musst du sie erst in Phase 1.','First words – by ear only. You can already see the characters, but you only learn them in phase 1.')},
   {t:'words', items:['你','我','他','你好','谢谢','再见','对不起','没关系','老师','学生','朋友']},
   {t:'speak', words:['你好','谢谢','再见','对不起']},
   {t:'drill', kind:'meaning', items:['你','我','他','你好','谢谢','再见','对不起','没关系','老师','学生','朋友'], n:10},
 ]},
 { id:'c7l2', title:T('Zahlen 1–10','Numbers 1–10'), learn:Wd(['一','二','三','四','五','六','七','八','九','十']), blocks:[
   {t:'text', ...T('Achte auf die Töne: 一 yī und 七 qī, 四 sì und 十 shí werden oft verwechselt.','Watch the tones: 一 yī and 七 qī, 四 sì and 十 shí are often confused.')},
   {t:'words', items:['一','二','三','四','五','六','七','八','九','十']},
   {t:'speak', words:['一','四','七','十']},
   {t:'drill', kind:'meaning', items:['一','二','三','四','五','六','七','八','九','十'], n:10},
   {t:'drill', kind:'dictate', items:['yi1','er4','san1','si4','wu3','liu4','qi1','ba1','jiu3','shi2'], n:6},
 ]},
 { id:'c7l3', title:T('Essen & Tun','Food & doing'), learn:Wd(['吃','喝','水','茶','米饭','看','听','说','去','想','爱']), blocks:[
   {t:'words', items:['吃','喝','水','茶','咖啡','米饭','面包','看','听','说','去','想','爱','喜欢']},
   {t:'speak', words:['吃','喝','水','茶','米饭']},
   {t:'drill', kind:'meaning', items:['吃','喝','水','茶','咖啡','米饭','面包','看','听','说','去','想','爱','喜欢'], n:12},
 ]},
 { id:'c7l4', title:T('Kleine Helfer','Little helpers'), learn:Wd(['是','不','很','好','大','小','人','叫']), blocks:[
   {t:'text', ...T('Mit diesen Wörtern baust du in Phase 1 deine ersten Sätze, z. B. 我是学生 (Ich bin Student).','With these words you build your first sentences in phase 1, e.g. 我是学生 (I am a student).')},
   {t:'words', items:['是','不','很','好','大','小','人','什么','吗','叫','名字','中文','汉语','现在']},
   {t:'drill', kind:'meaning', items:['是','不','很','好','大','小','人','什么','吗','叫','名字','中文','现在','今天','明天'], n:12},
 ]},
], test:[
  {kind:'meaning', items:['你','我','他','你好','谢谢','再见','对不起','没关系','老师','学生','朋友','一','二','三','四','五','六','七','八','九','十','吃','喝','水','茶','米饭','看','听','说','去','想','爱','是','不','很','好','大','小','人','叫'], n:14},
  {kind:'pattern', items:['你好','谢谢','再见','老师','学生','朋友','米饭','喜欢','名字','中文','现在'], n:6}]},
]},

{ id:'p1', soon:true, title:T('Phase 1 · Schriftzeichen & Grundlagen','Phase 1 · Characters & basics'),
  desc:T('Radikale, erste Schriftzeichen, Grundgrammatik (HSK 1). Kommt in einem Update – dein Fortschritt bleibt erhalten.','Radicals, first characters, basic grammar (HSK 1). Coming in an update – your progress is kept.'),
  chapters:[] },
]};
