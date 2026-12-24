// 「认识音色」：内置的音色分类，和用户自己的收藏分开放。
// 每行：英文 | 中文 | 特征或作用 | 去 Splice 搜的词。词后面带 * 的只看单个音（One-Shot），不然搜底鼓会出来整套鼓的循环。
// 搜词都在 Splice 网页上试过，改了要重新试
const G = (name, color, note, rows, main) => ({ name, color, note, main: !!main, items: rows.trim().split("\n").map((r) => { const [en, zh, text, q] = r.split("|").map((x) => x.trim()); return { en, zh, text, q: q.replace(" *", ""), one: q.endsWith("*") }; }) });
const C = { red: "#f2785c", orange: "#f2b35a", yellow: "#e8d15f", lime: "#a9c95f", green: "#7fd18a", teal: "#5fc9b0", blue: "#6fc3e8", violet: "#c48be8", indigo: "#8fa6f5", sand: "#cbb48f" };

// 角色：每组第一行是大类本身，后面是细分
const ROLE = [
  G("鼓组 Drums", C.red, "", `
Drums | 鼓组 | 建立节拍骨架 | drum loop
Kick | 底鼓 | 低而短的「咚」，每小节的重心，常和贝斯配合着来 | kick *
Snare | 军鼓 | 中频厚、带沙沙的尾巴，多落在第 2、4 拍 | snare *
Clap | 拍手 | 比军鼓更散更亮，常和军鼓叠在一起 | clap *
Hi-Hat | 踩镲 | 高频的「嚓」，闭镲短、开镲长，决定律动的细密程度 | hi hat *
Tom | 通鼓 | 有音高的圆鼓声，多用在段落结尾的过门 | tom *
Cymbal | 吊镲、叮叮镲 | 又亮又长的金属声，吊镲用来强调段落开头 | cymbal *`, 1),
  G("打击乐 Percussion", C.orange, "", `
Percussion | 打击乐 | 丰富节奏和律动，补在鼓组的空隙里 | percussion loop
Shaker | 沙锤 | 轻而连续的「沙沙」，让节奏往前走 | shaker *
Tambourine | 铃鼓 | 一串小金属片的「嚓铃」声，副歌里常用来提亮 | tambourine *
Conga | 康加鼓 | 手拍的高筒鼓，圆润有音高，拉丁味 | conga *
Bongo | 邦戈鼓 | 一对小鼓，比康加更高更脆 | bongo *
Rim | 鼓边 | 敲鼓边的「嗒」，干、短、硬，可以代替军鼓 | rimshot *`, 1),
  G("贝斯 Bass", C.violet, "", `
Bass | 贝斯 | 支撑低频，给和弦打地基 | bass loop
Sub Bass | 超低音 | 大约 60 Hz 以下，听不太清音色，更像身体的震动 | sub bass *
Mid Bass | 中低音贝斯 | 能听出音色和旋律线，小音箱上也听得到 | mid bass
Top Bass | 贝斯高频层 | 叠在上面的失真或颗粒感，让贝斯更清楚 | distorted bass`, 1),
  G("和弦伴奏 Chords", C.lime, "", `
Chords | 和弦伴奏 | 建立和声与情绪 | chords
Sustained Chords | 和弦铺底 | 和弦按住不放，安静地托着旋律 | long chords
Rhythmic Chords | 节奏和弦 | 和弦按节奏一下一下地弹，和声与律动一起给 | rhythmic chords
Broken Chords | 分解和弦 | 把和弦拆成一个个音先后弹，流动感更强 | broken chords`, 1),
  G("主奏 Lead", C.yellow, "", `
Lead | 主奏 | 承担主要旋律，最抓耳朵 | lead
Main Melody | 主旋律 | 能跟着哼的那一条 | lead melody
Hook | 记忆点 | 短、反复出现、听一遍就记住 | hook
Solo | 独奏 | 一件乐器单独展开的一段，更自由 | guitar solo`, 1),
  G("副旋律 Counter Melody", C.blue, "", `
Counter Melody | 副旋律 | 呼应、补充主旋律 | counter melody
Response | 回应旋律 | 主旋律停下来时接一句，一问一答 | call and response
Fill | 填充旋律 | 填在乐句之间的空隙，一两拍就结束 | melodic fill
Counterpoint | 对位旋律 | 和主旋律同时进行，但走向不同 | counterpoint`, 1),
  G("铺底 Pad", C.teal, "这里说的是角色。弦乐、合唱、延长的吉他也能担任铺底。", `
Pad | 铺底 | 填充空间、营造氛围 | pad
Harmonic Pad | 和声铺底 | 跟着和弦走，让和声更满 | pad chords
Background Pad | 背景铺底 | 音量小、变化慢，关掉才发现少了东西 | ambient pad`, 1),
  G("人声 Vocal", C.orange, "", `
Vocal | 人声 | 表达旋律与歌词 | vocal
Lead Vocal | 主唱 | 最靠前、最清楚的一条 | lead vocal
Harmony | 和声 | 和主唱唱同样的词、不同的音高 | vocal harmony
Backing Vocal | 伴唱 | 在后面衬托主唱，和声也属于伴唱的一种 | backing vocals
Ad-lib | 即兴点缀 | 主唱之外的短句、喊声、转音 | adlib
Vocal Chop | 切片人声 | 把人声切碎重新排，当乐器用 | vocal chop`, 1),
  G("环境氛围 Atmosphere", C.sand, "", `
Atmosphere | 环境氛围 | 建立空间、场景和质感 | atmosphere
Ambient | 氛围层 | 没有明确节奏和旋律，像一层空气 | ambient
Texture | 纹理 | 细小的颗粒和杂音，让声音不那么干净 | texture
Ambience Sample | 环境采样 | 雨声、街道、房间里录下来的真实声音 | ambience`, 1),
  G("效果音 FX", C.indigo, "", `
FX | 效果音 | 过渡、强调、制造期待感 | fx
Riser | 上升音 | 越来越高、越来越响，用在副歌或 Drop 之前 | riser *
Downlifter | 下降音 | 由高往低落下来，用在高潮之后 | downlifter *
Impact | 重击 | 段落第一拍上的「轰」 | impact *
Sweep | 扫频 | 噪声的明暗滑动，像一阵风吹过 | sweep *
Reverse | 反向 | 声音倒放，由弱变强，像被吸进去 | reverse *`, 1),
];

const TIMBRE = [
  G("合成器 Synth", C.yellow, "这里有波形（Saw、Square、Sine、Triangle、Noise）、音量变化的形状（Pluck、Pad、Stab）和经典音色的名字，可以互相组合，不是非此即彼。", `
Pluck | 拨弦 | 短促、清脆、有弹性，起音快、马上衰减 | synth pluck *
Pad | 铺底音色 | 绵长、柔和、包围感，慢慢进来、慢慢消失 | synth pad *
Saw | 锯齿波 | 明亮、饱满、有穿透力，泛音最全 | saw synth *
Supersaw | 超级锯齿 | 好几个锯齿波稍微错开音高叠起来，宽广、厚重、宏大 | supersaw *
Square | 方波 | 空心、复古、电子游戏感 | square synth *
Sine | 正弦波 | 最纯净、圆润，没有泛音 | sine lead *
Triangle | 三角波 | 柔和、接近正弦波，只多一点点亮度和空心感 | triangle synth *
Bell | 铃铛 | 清亮、金属感，敲一下后慢慢散开 | synth bell *
Mallet | 槌击 | 敲击感明显，木质或金属质地，衰减快 | mallet *
Stab | 短促重击 | 干脆、有冲击力，常是一整个和弦一下打出来 | synth stab *
Reese | Reese 贝斯 | 几个错开音高的锯齿波互相摩擦，浑厚、流动感 | reese *
Growl | 咆哮 | 凶猛、扭曲，像野兽或人声在吼 | growl bass *
Acid | 酸性 | 共振强烈、带滑音，「叽叽咕咕」的，来自 TB-303 | acid
Brass Synth | 合成铜管 | 有爆发力、厚实，80 年代味道 | synth brass *
String Synth | 合成弦乐 | 连贯、宽广，比真弦乐更平滑 | synth strings *
Vocal Synth | 人声合成 | 类似人声，有「啊」「哦」的元音变化 | synth vox *
Noise | 噪声 | 沙沙声、空气感，没有音高 | noise
Drone | 持续音 | 一个音长时间延伸，沉浸感 | drone`),
  G("键盘 Keys", C.lime, "", `
Piano | 钢琴 | 起音清楚、自然衰减，从低到高都有 | piano
Electric Piano | 电钢琴 | 比钢琴圆润，带一点铃音，有 Rhodes、Wurlitzer 等 | electric piano
Rhodes | Rhodes 电钢琴 | 电钢琴的一种，温暖、像小铃铛，R&B 和 Lo-fi 常用 | rhodes
Organ | 风琴 | 按住不衰减，持续而饱满，常带旋转颤动 | organ`),
  G("吉他 Guitar", C.orange, "", `
Acoustic Guitar | 木吉他 | 钢弦，明亮、有拨片和手指的摩擦声 | acoustic guitar
Electric Guitar | 电吉他 | 可以很干净，也可以加失真变得粗粝 | electric guitar
Nylon Guitar | 尼龙弦吉他 | 柔软、圆润、温暖，古典和 Bossa Nova 常用 | nylon guitar`),
  G("弦乐 Strings", C.red, "", `
Violin | 小提琴 | 高音明亮、像在歌唱，适合旋律 | violin
Viola | 中提琴 | 比小提琴低一些，声音偏暗、偏厚 | viola
Cello | 大提琴 | 低沉、温暖、接近人声 | cello`),
  G("铜管 Brass", C.yellow, "", `
Trumpet | 小号 | 嘹亮、尖锐，很容易听出来 | trumpet
Trombone | 长号 | 厚实、偏低，能做出长长的滑音 | trombone
French Horn | 圆号 | 圆润、开阔，电影配乐感 | french horn`),
  G("木管 Woodwinds", C.teal, "分类看发声方式，不看材质：萨克斯是金属做的，但靠簧片发声，所以算木管。", `
Flute | 长笛 | 清澈、带气声，轻盈 | flute
Clarinet | 单簧管 | 圆润、略空心，低音区很暗 | clarinet
Saxophone | 萨克斯 | 沙哑、有表情，爵士和流行独奏常用 | saxophone`),
  G("槌击乐器 Mallets", C.green, "", `
Marimba | 马林巴 | 木头琴键，温暖、圆，衰减快 | marimba
Kalimba | 拇指琴 | 用拇指拨金属片，清亮像八音盒。其实不用槌敲，只是音色接近 | kalimba
Xylophone | 木琴 | 比马林巴更高、更硬、更脆 | xylophone`),
  G("贝斯乐器 Bass", C.violet, "", `
Electric Bass | 电贝斯 | 能听到手指或拨片的触弦声，结实有颗粒 | electric bass
Double Bass | 低音提琴 | 木质、松软，拨奏是爵士味，拉奏很厚重 | double bass`),
  G("传统民族乐器 Traditional", C.sand, "", `
Guzheng | 古筝 | 清亮的拨弦，常有刮奏和按弦滑音 | guzheng
Erhu | 二胡 | 两根弦拉奏，像人在哭诉，滑音多 | erhu
Gayageum | 伽倻琴 | 韩国的拨弦筝，比古筝柔和，余音颤动大 | gayageum
Shakuhachi | 尺八 | 日本竹笛，气声重，苍凉、空旷 | shakuhachi`),
  G("人声 Vocal", C.orange, "", `
Male Vocal | 男声 | 音区偏低，胸腔感多 | male vocal
Female Vocal | 女声 | 音区偏高，更亮 | female vocal
Choir | 合唱 | 很多人一起唱，宽、庄严 | choir
Whisper | 耳语 | 只有气声、没有音高，贴着耳朵 | whisper
Breath | 呼吸声 | 吸气、呼气，当节奏或过渡用 | breath
Vocal Chop | 切片人声 | 短碎、有节奏，听不清原来的词 | vocal chops
Vocoder | 声码器人声 | 机器人感，人的咬字加合成器的音高 | vocoder
Formant Shift | 共振峰变化人声 | 音高不变，但嗓子像变大或变小了 | formant`),
  G("氛围与效果 Texture / FX", C.indigo, "", `
Ambient | 环境氛围 | 朦胧、开阔、没有明确的开头结尾 | ambient texture
Texture | 纹理质感 | 细碎、不规则，垫在下面几乎不被注意 | textures
Vinyl Noise | 黑胶底噪 | 噼啪声加沙沙声，怀旧、Lo-fi | vinyl noise
Field Recording | 实地录音 | 在外面录的真实声音，自然、街道、人群都算 | field recording
White Noise | 白噪音 | 各个频率一样强的「嘶——」，像没信号的电视 | white noise
Glitch | 数字故障感 | 卡顿、断裂、跳动的碎片 | glitch
Metallic | 金属感 | 冷、硬、余音里有不和谐的泛音 | metallic texture
Granular | 颗粒化 | 把声音切成极小的颗粒再撒开，像云雾 | granular`),
];

const PLAY = [
  G("音怎么发出来", C.green, "同一个音色换一种奏法，感觉会完全不同。", `
Staccato | 断奏 | 每个音都很短，音和音之间有空隙 | staccato
Legato | 连奏 | 音和音连在一起，没有缝 | legato
Pizzicato | 弦乐拨奏 | 提琴不用弓，用手指拨，短而圆 | pizzicato
Sustain | 持续长音 | 一个音按住不放 | string sustain
Muted | 闷音 | 用手压住弦或加弱音器，短、暗、有节奏感 | muted guitar
Strum | 扫弦 | 几根弦一下扫过去 | guitar strum
Glide / Portamento | 滑音 | 从一个音平滑地滑到下一个音 | glide
Tremolo | 震音 | 音量快速忽大忽小，或同一个音快速重复 | tremolo
Vibrato | 颤音、揉弦 | 音高小幅度地上下晃，震音晃的是音量，这个晃的是音高 | vibrato`),
  G("音怎么排列", C.blue, "这一组更准确地说是音型和节奏手法。", `
Arp / Arpeggio | 琶音 | 和弦里的音一个接一个按顺序弹 | arp
Block Chords | 柱式和弦 | 和弦里的音同时按下去 | block chords
Ostinato | 固定反复音型 | 同一小段一直重复，让上面的东西变化 | ostinato
Syncopation | 切分节奏 | 重音不落在正拍上，听着想动 | syncopated
Riff | 短乐句 | 短小、有辨识度，反复出现 | riff`),
];

// 搭配：同一个音色能担任不同角色，同一个角色也能换不同音色
const MIX = [
  G("同一个 Pluck，六种角色", C.green, "音色没变，变的是它在歌里负责什么、怎么弹。", `
Pluck → Lead | 主旋律 | 弹单音旋律 | pluck lead
Pluck → Chords | 和弦伴奏 | 弹柱式和弦 | pluck chords
Pluck → Background | 背景 | 弹琶音 | pluck arp
Pluck → Bass | 贝斯 | 在低音区弹短音 | pluck bass
Pluck → Counter Melody | 副旋律 | 主旋律停下来时回应一句 | pluck melody
Pluck → Rhythm | 节奏点缀 | 弹切分节奏 | rhythmic pluck`),
  G("同样当 Lead，换音色", C.yellow, "", `
Pluck | 拨弦 | 轻快、有弹性 | pluck lead
Saw | 锯齿波 | 明亮、有冲劲 | saw lead
Piano | 钢琴 | 清楚、自然 | piano melody
Flute | 长笛 | 轻盈、带气声 | flute melody
Guitar | 吉他 | 有人手弹奏的味道 | guitar melody
Bell | 铃铛 | 清亮、梦幻 | bell melody`),
  G("同样当 Chords，换音色", C.lime, "", `
Piano | 钢琴 | 清楚、百搭 | piano chords
Pad | 铺底音色 | 柔和、融在背景里 | pad chords
Guitar | 吉他 | 自带扫弦的节奏 | guitar chords
Strings | 弦乐 | 宽广、有情绪 | string chords
Organ | 风琴 | 持续、饱满 | organ chords`),
  G("同样当 Bass，换音色", C.violet, "", `
Sine | 正弦波 | 干净，只有低频 | sine bass
Reese | Reese | 浑厚、有摩擦感 | reese bass
Square | 方波 | 空心、复古 | square bass
Electric Bass | 电贝斯 | 有手指弹奏的颗粒 | electric bass`),
  G("同样当 Pad，换音色", C.teal, "", `
Strings | 弦乐 | 自然、有起伏 | string pad
Choir | 合唱 | 神圣、有人味 | choir pad
Synth Pad | 合成器铺底 | 平滑、宽 | synth pad
Sustained Guitar | 持续吉他 | 朦胧、带一点颗粒 | ambient guitar`),
  G("同样当 Counter Melody，换音色", C.blue, "", `
Bell | 铃铛 | 在高处点几下，不挡主旋律 | bell melody
Pluck | 拨弦 | 短，容易塞进空隙 | pluck melody
Flute | 长笛 | 和人声一问一答 | flute melody
Vocal Chop | 切片人声 | 像另一个人在回应 | vocal chop melody`),
];

export const LEARN = [
  { id: "role", name: "角色", tip: "这个声音在歌曲里负责什么？这是实用的分法，没有统一标准，有些会重叠。", groups: ROLE },
  { id: "timbre", name: "音色", tip: "这个声音听起来是什么样的？", groups: TIMBRE },
  { id: "play", name: "演奏方式", tip: "这个声音是怎么演奏的？", groups: PLAY },
  { id: "mix", name: "搭配", tip: "选素材时，先想缺什么角色，再想用什么音色，最后想怎么演奏。", groups: MIX },
];
// 搜索时跨所有类别找；搜到组名就整组都要
export function searchLearn(q, id) {
  const words = String(q || "").toLowerCase().split(/\s+/).filter(Boolean);
  return LEARN.filter((d) => words.length || d.id === id).map((d) => ({ ...d, groups: d.groups.map((g) => ({ ...g, items: g.items.filter((x) => words.every((w) => `${g.name} ${x.en} ${x.zh} ${x.text} ${x.q}`.toLowerCase().includes(w))) })).filter((g) => g.items.length) })).filter((d) => d.groups.length);
}

export function createLearn({ $, el, splice }) {
  let id = "role";
  function render() {
    const q = $("lnQ").value.trim(), found = searchLearn(q, id);
    $("lnTabs").replaceChildren(...LEARN.map((d) => {
      const b = el("button", { textContent: d.name }); b.setAttribute("aria-pressed", !q && d.id === id);
      b.onclick = () => { id = d.id; $("lnQ").value = ""; render(); }; return b;
    }));
    $("lnList").replaceChildren(...found.flatMap((d) => [el("p", { className: "dim lnTip", textContent: q ? d.name : d.tip }), ...d.groups.map((g) => {
      const box = el("section", { className: "bkg" }, el("h2", { textContent: g.name }));
      if (g.note) box.append(el("p", { className: "dim small lnNote", textContent: g.note }));
      box.append(el("ul", { className: "lnRows" }, ...g.items.map((x) => el("li", { className: g.main && g.name.endsWith(` ${x.en}`) ? "ln top" : "ln" },
        el("div", {}, el("b", { textContent: x.en }), el("span", { textContent: x.zh })), el("p", { textContent: x.text }), ...splice(x.q, `Splice 搜 ${x.q} ↗`, `&sort=relevance${x.one ? "&asset_category_slug=oneshot" : ""}`)))));
      box.style.setProperty("--c", g.color); return box;
    })]));
    if (!found.length) $("lnList").append(el("p", { className: "dim", textContent: "没有找到，换个词试试。" }));
  }
  $("lnQ").oninput = render;
  return { render };
}
