<p align="center">
  <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">
    <img src="./assets/readme-hero.webp" alt="Lyria 4 Prompts Gallery by BeatAPI" width="100%" />
  </a>
</p>

# Awesome Lyria 4 Prompts

Curated **Lyria 4 API** song prompts, multilingual lyric blueprints, genre-switching covers, and studio workflows ready to run on [BeatAPI Audio API](https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts). Every recipe includes genre, BPM, section tags, copy-ready `prompt` + `lyrics`, and a contract-validated JSON payload (`data/prompts.json`, `data/prompts.csv`, `data/prompts.jsonl`).

**[Lyria 4 API](https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts)** · **[API Docs](https://beatapi.io/docs/audio-api/lyria)** · **[Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts)** · **[API Client](https://github.com/BeatAPI/lyria-4-api)** · **[MCP Server](https://github.com/BeatAPI/lyria-4-mcp)** · **[n8n Node](https://github.com/BeatAPI/n8n-nodes-lyria-4)**

**Categories:** [Pop & Mandopop](#pop--mandopop) · [J-Pop, K-Pop & City Pop](#j-pop-k-pop--city-pop) · [Indie, Folk & Acoustic](#indie-folk--acoustic) · [R&B, Soul & Lo-Fi](#rb-soul--lo-fi) · [Electronic, Synthwave & Club](#electronic-synthwave--club) · [Rock, Cinematic & Game OST](#rock-cinematic--game-ost) · [Multilingual Cover & Style Remix](#multilingual-cover--style-remix) · [Extend, Replace, Upload & Lyrics Workflows](#extend-replace-upload--lyrics-workflows)

## Visual Genre Showcase

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="#pop--mandopop"><img src="./assets/genres/pop.webp" alt="Pop & Mandopop" width="100%" /></a><br />
      <strong><a href="#pop--mandopop">Pop & Mandopop</a></strong><br />
      <sub>4 recipes · 76–118 BPM</sub><br />
      <sub><a href="#pop--mandopop">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="#j-pop-k-pop--city-pop"><img src="./assets/genres/citypop.webp" alt="J-Pop, K-Pop & City Pop" width="100%" /></a><br />
      <strong><a href="#j-pop-k-pop--city-pop">J-Pop, K-Pop & City Pop</a></strong><br />
      <sub>4 recipes · 114–168 BPM</sub><br />
      <sub><a href="#j-pop-k-pop--city-pop">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="#indie-folk--acoustic"><img src="./assets/genres/indie.webp" alt="Indie, Folk & Acoustic" width="100%" /></a><br />
      <strong><a href="#indie-folk--acoustic">Indie, Folk & Acoustic</a></strong><br />
      <sub>3 recipes · 70–92 BPM</sub><br />
      <sub><a href="#indie-folk--acoustic">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" valign="top">
      <a href="#rb-soul--lo-fi"><img src="./assets/genres/lofi.webp" alt="R&B, Soul & Lo-Fi" width="100%" /></a><br />
      <strong><a href="#rb-soul--lo-fi">R&B, Soul & Lo-Fi</a></strong><br />
      <sub>4 recipes · 78–116 BPM</sub><br />
      <sub><a href="#rb-soul--lo-fi">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="#electronic-synthwave--club"><img src="./assets/genres/electronic.webp" alt="Electronic, Synthwave & Club" width="100%" /></a><br />
      <strong><a href="#electronic-synthwave--club">Electronic, Synthwave & Club</a></strong><br />
      <sub>3 recipes · 102–124 BPM</sub><br />
      <sub><a href="#electronic-synthwave--club">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="#rock-cinematic--game-ost"><img src="./assets/genres/ost.webp" alt="Rock, Cinematic & Game OST" width="100%" /></a><br />
      <strong><a href="#rock-cinematic--game-ost">Rock, Cinematic & Game OST</a></strong><br />
      <sub>3 recipes · 128–148 BPM</sub><br />
      <sub><a href="#rock-cinematic--game-ost">Jump to prompts</a> · <a href="https://beatapi.io/lyria-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts">Run on API</a></sub>
    </td>
  </tr>
</table>

## Pop & Mandopop

### 1. Orange Coast Summer Mandopop

**Action:** `generate` · **Genre:** Mandopop / Summer Pop · **Language:** Chinese (Mandarin) · **BPM:** 106 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Bridge] [Outro]`

```text
Mandopop summer pop, bright female lead vocal with airy harmonies, crisp acoustic guitar strum, warm Rhodes electric piano, light tropical rimshot percussion, clean melodic bassline, sunlit coastal mix
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
冰镇橘子汽水冒着细碎的泡
海风把白衬衫吹成帆船的角
沿着海岸线骑车穿过傍晚的光
你的笑声比潮汐更先靠岸
[Pre-Chorus]
云层染上淡淡的桃红
耳机分你一半循环的梦
[Chorus]
就在橘子海岸停住夏天
把心跳写进浪花的节拍里面
不用追问明天风往哪边
此刻阳光正好落在你眉间
[Bridge]
远处灯塔慢慢亮起微光
沙砾还留着白天的滚烫
[Outro]
海浪退去又回来
这个盛夏不会散场
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Orange Coast Summer",
  "bpm": 106,
  "prompt": "Mandopop summer pop, bright female lead vocal with airy harmonies, crisp acoustic guitar strum, warm Rhodes electric piano, light tropical rimshot percussion, clean melodic bassline, sunlit coastal mix",
  "lyrics": "[Verse 1]\n冰镇橘子汽水冒着细碎的泡\n海风把白衬衫吹成帆船的角\n沿着海岸线骑车穿过傍晚的光\n你的笑声比潮汐更先靠岸\n[Pre-Chorus]\n云层染上淡淡的桃红\n耳机分你一半循环的梦\n[Chorus]\n就在橘子海岸停住夏天\n把心跳写进浪花的节拍里面\n不用追问明天风往哪边\n此刻阳光正好落在你眉间\n[Bridge]\n远处灯塔慢慢亮起微光\n沙砾还留着白天的滚烫\n[Outro]\n海浪退去又回来\n这个盛夏不会散场"
}
```

</details>

> Lyria 4 automatically paces the full 2-minute arrangement around your Mandarin section tags; omit duration on lyria-4 generate.

---

### 2. Late-Night Alley Mandopop Ballad

**Action:** `generate` · **Genre:** Mandopop Ballad · **Language:** Chinese (Mandarin) · **BPM:** 76 · **Tags:** `[Verse 1] [Chorus] [Verse 2] [Bridge] [Final Chorus]`

```text
Intimate Mandopop ballad, warm breathy female vocal, felt upright piano, fingerpicked acoustic guitar, subtle cello counter-melody entering on the second chorus, late-night urban melancholy
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
晚风顺着旧巷慢慢吹凉
便利店的灯把影子拉得很长
那句没说完的话藏在衣领
路过橱窗才发现雨已经停
[Chorus]
如果时间能倒回那个夜晚
我会把伞再往你那边倾一点
就算城市总催着人往前走
也想留一段歌陪你到天亮
[Bridge]
人来人往的站台换了季节
只有那段旋律还留在耳边
[Final Chorus]
等清晨第一班车穿过街角
我们各自走向温柔的破晓
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Late-Night Alley",
  "bpm": 76,
  "prompt": "Intimate Mandopop ballad, warm breathy female vocal, felt upright piano, fingerpicked acoustic guitar, subtle cello counter-melody entering on the second chorus, late-night urban melancholy",
  "lyrics": "[Verse 1]\n晚风顺着旧巷慢慢吹凉\n便利店的灯把影子拉得很长\n那句没说完的话藏在衣领\n路过橱窗才发现雨已经停\n[Chorus]\n如果时间能倒回那个夜晚\n我会把伞再往你那边倾一点\n就算城市总催着人往前走\n也想留一段歌陪你到天亮\n[Bridge]\n人来人往的站台换了季节\n只有那段旋律还留在耳边\n[Final Chorus]\n等清晨第一班车穿过街角\n我们各自走向温柔的破晓"
}
```

</details>

> Great baseline track to pair later with action=cover for Japanese or Spanish lyric translation on the same melody.

---

### 3. Midnight Rooftop Synth-Pop Anthem

**Action:** `generate` · **Genre:** Modern Synth-Pop · **Language:** English · **BPM:** 118 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Bridge] [Chorus]`

```text
Modern chart synth-pop anthem, punchy analog Juno pads, tight sidechained sub bass, crisp snare claps, shimmering arpeggio synth, charismatic soaring female lead vocal with wide chorus backing stacks
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Skyline blinking in amber and chrome
Keys in my pocket, a mile from home
Static fades out when the bassline hits
Turning the concrete into velvet lights
[Pre-Chorus]
Count down three, let the elevator rise
Whole downtown glowing under midnight skies
[Chorus]
Meet me on the rooftop after twelve
Every neon heartbeat ringing like a bell
Hands up to the radio, don't look down
We own the night above this sleeping town
[Bridge]
Drop the drums, let the synth hold breath
One spark left in the silhouette
[Chorus]
Meet me on the rooftop after twelve
We own the night above this sleeping town
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Midnight Rooftop",
  "bpm": 118,
  "prompt": "Modern chart synth-pop anthem, punchy analog Juno pads, tight sidechained sub bass, crisp snare claps, shimmering arpeggio synth, charismatic soaring female lead vocal with wide chorus backing stacks",
  "lyrics": "[Verse 1]\nSkyline blinking in amber and chrome\nKeys in my pocket, a mile from home\nStatic fades out when the bassline hits\nTurning the concrete into velvet lights\n[Pre-Chorus]\nCount down three, let the elevator rise\nWhole downtown glowing under midnight skies\n[Chorus]\nMeet me on the rooftop after twelve\nEvery neon heartbeat ringing like a bell\nHands up to the radio, don't look down\nWe own the night above this sleeping town\n[Bridge]\nDrop the drums, let the synth hold breath\nOne spark left in the silhouette\n[Chorus]\nMeet me on the rooftop after twelve\nWe own the night above this sleeping town"
}
```

</details>

> Clear [Bridge] arrangement cue ('Drop the drums, let the synth hold breath') produces a clean dynamic lift before the final chorus.

---

### 4. Sunset Malecón Latin Pop

**Action:** `generate` · **Genre:** Latin Pop / Acoustic Reggaeton · **Language:** Spanish · **BPM:** 98 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Bridge] [Outro]`

```text
Sunlit Latin pop with nylon-string Spanish guitar riffs, warm dembow percussion, smooth male tenor vocal with sunlit harmonies, brass stabs on the chorus, crisp summer coastal energy
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Cae el sol dorado sobre el malecón
Tu risa en la brisa cambia la estación
Bailan las palmeras con el mar azul
Todo el horizonte brilla como tú
[Pre-Chorus]
Sube el ritmo suave, quédate aquí
Que la noche entera empieza por ti
[Chorus]
Baila conmigo bajo el cielo en fuego
Sin mirar relojes, sin decir hasta luego
Suena la guitarra frente al mar abierto
Contigo este verano se volvió eterno
[Bridge]
Palmas en el aire, arena en los pies
Cantamos este coro una y otra vez
[Outro]
Bajo el cielo en fuego, quédate hasta el amanecer
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Sunset Malecon",
  "bpm": 98,
  "prompt": "Sunlit Latin pop with nylon-string Spanish guitar riffs, warm dembow percussion, smooth male tenor vocal with sunlit harmonies, brass stabs on the chorus, crisp summer coastal energy",
  "lyrics": "[Verse 1]\nCae el sol dorado sobre el malecón\nTu risa en la brisa cambia la estación\nBailan las palmeras con el mar azul\nTodo el horizonte brilla como tú\n[Pre-Chorus]\nSube el ritmo suave, quédate aquí\nQue la noche entera empieza por ti\n[Chorus]\nBaila conmigo bajo el cielo en fuego\nSin mirar relojes, sin decir hasta luego\nSuena la guitarra frente al mar abierto\nContigo este verano se volvió eterno\n[Bridge]\nPalmas en el aire, arena en los pies\nCantamos este coro una y otra vez\n[Outro]\nBajo el cielo en fuego, quédate hasta el amanecer"
}
```

</details>

> Native Spanish lyric phrasing locks closely onto the 98 BPM nylon-guitar dembow pocket.

---

## J-Pop, K-Pop & City Pop

### 5. Tokyo 1984 Bayshore City Pop

**Action:** `generate` · **Genre:** 1980s Japanese City Pop · **Language:** Japanese · **BPM:** 114 · **Tags:** `[Intro] [Verse 1] [Chorus] [Sax Solo] [Chorus]`

```text
Authentic 1980s Japanese City Pop, slap electric bass, glassy DX7 electric piano, tight funk rhythm guitar, warm brass hits, silky smooth female Japanese vocal, analog tape sheen, nostalgic Tokyo bayshore drive
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
湾岸線のライトが流れていく
カセットテープのB面が回る夜
窓を開ければ潮風の匂い
遠いネオンが海に溶けていく
[Chorus]
真夜中のハイウェイ 君とドライブ
きらめく街を追い越して
止まらないリズム 甘い予感
朝までこのまま踊らせて
[Sax Solo]
[Chorus]
真夜中のハイウェイ 君とドライブ
きらめく街を追い越して
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Bayshore 1984",
  "bpm": 114,
  "prompt": "Authentic 1980s Japanese City Pop, slap electric bass, glassy DX7 electric piano, tight funk rhythm guitar, warm brass hits, silky smooth female Japanese vocal, analog tape sheen, nostalgic Tokyo bayshore drive",
  "lyrics": "[Verse 1]\n湾岸線のライトが流れていく\nカセットテープのB面が回る夜\n窓を開ければ潮風の匂い\n遠いネオンが海に溶けていく\n[Chorus]\n真夜中のハイウェイ 君とドライブ\nきらめく街を追い越して\n止まらないリズム 甘い予感\n朝までこのまま踊らせて\n[Sax Solo]\n[Chorus]\n真夜中のハイウェイ 君とドライブ\nきらめく街を追い越して"
}
```

</details>

> Including an explicit [Sax Solo] tag reliably triggers an instrumental break between choruses.

---

### 6. Starlight Rail J-Pop Anime Opening

**Action:** `generate` · **Genre:** J-Pop / Anime Rock OP · **Language:** Japanese · **BPM:** 168 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Guitar Break] [Final Chorus]`

```text
High-energy J-Pop anime opening theme, bright driving distorted guitars, rapid double-time pop-rock drums, sparkling piano runs, uplifting string stabs, energetic youthful female Japanese vocal, triumphant chorus modulation
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
駆け出した朝のホームで
見上げた空はまだ青すぎて
胸の奥で鳴るベルの音
知らない明日へ飛び乗るよ
[Pre-Chorus]
迷いさえ風に預けて
今すぐドアを開け放つ
[Chorus]
星屑のレールを駆け抜けて
光る未来へ手を伸ばそう
何度転んでも立ち上がれる
僕らの物語はここから始まる
[Guitar Break]
[Final Chorus]
星屑のレールを駆け抜けて
昨日を超えたその先へ
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Starlight Rail",
  "bpm": 168,
  "prompt": "High-energy J-Pop anime opening theme, bright driving distorted guitars, rapid double-time pop-rock drums, sparkling piano runs, uplifting string stabs, energetic youthful female Japanese vocal, triumphant chorus modulation",
  "lyrics": "[Verse 1]\n駆け出した朝のホームで\n見上げた空はまだ青すぎて\n胸の奥で鳴るベルの音\n知らない明日へ飛び乗るよ\n[Pre-Chorus]\n迷いさえ風に預けて\n今すぐドアを開け放つ\n[Chorus]\n星屑のレールを駆け抜けて\n光る未来へ手を伸ばそう\n何度転んでも立ち上がれる\n僕らの物語はここから始まる\n[Guitar Break]\n[Final Chorus]\n星屑のレールを駆け抜けて\n昨日を超えたその先へ"
}
```

</details>

> Fast 168 BPM paired with short syllabic Japanese lines matches classic 90-second TV-size anime opening pacing.

---

### 7. Neon Pulse K-Pop Electro-Pop

**Action:** `generate` · **Genre:** K-Pop / UK Garage Pop · **Language:** Korean / English · **BPM:** 132 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Post-Chorus] [Bridge]`

```text
Sleek modern K-Pop with crisp UK garage two-step drums, bouncy sub bass, glossy plucked synths, layered bright female group vocals switching smoothly between Korean and English hooks, clean polished pop mix
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
새벽 두 시 거울 속 반짝이는 빛
심장 소리 맞춰서 step into the beat
어제보다 선명해진 나의 silhouette
망설이지 말고 지금 turn it up
[Pre-Chorus]
숨을 고르고 눈을 맞춘 순간
온 세상이 우리 쪽으로 기울어
[Chorus]
Feel that neon pulse running through the night
빛을 따라 달려가 higher than the sky
멈추지 마 지금 이 리듬 속에서
We light up the city, shining so bright
[Post-Chorus]
Da-da-da, neon pulse, never slow it down
[Bridge]
잠시 멈춘 시간 속에 속삭여
Ready for the drop, here we go again
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Neon Pulse",
  "bpm": 132,
  "prompt": "Sleek modern K-Pop with crisp UK garage two-step drums, bouncy sub bass, glossy plucked synths, layered bright female group vocals switching smoothly between Korean and English hooks, clean polished pop mix",
  "lyrics": "[Verse 1]\n새벽 두 시 거울 속 반짝이는 빛\n심장 소리 맞춰서 step into the beat\n어제보다 선명해진 나의 silhouette\n망설이지 말고 지금 turn it up\n[Pre-Chorus]\n숨을 고르고 눈을 맞춘 순간\n온 세상이 우리 쪽으로 기울어\n[Chorus]\nFeel that neon pulse running through the night\n빛을 따라 달려가 higher than the sky\n멈추지 마 지금 이 리듬 속에서\nWe light up the city, shining so bright\n[Post-Chorus]\nDa-da-da, neon pulse, never slow it down\n[Bridge]\n잠시 멈춘 시간 속에 속삭여\nReady for the drop, here we go again"
}
```

</details>

> Code-switching Korean verses with English chorus hooks works naturally on Lyria 4 without accent drift.

---

### 8. Shibuya-Kei Sunday Cafe Bossa Pop

**Action:** `generate` · **Genre:** Shibuya-Kei / Bossa Pop · **Language:** Japanese · **BPM:** 122 · **Tags:** `[Verse 1] [Chorus] [Flute Break] [Chorus]`

```text
Playful Shibuya-kei lounge pop, acoustic bossa nova guitar chords, brushed snare drums, upright bass walking line, playful jazz flute counter-melody, light whispery Japanese female vocal, sunny Sunday cafe vibe
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
日曜日のカフェテラス 甘いカプチーノ
ページをめくるたびに 揺れる木漏れ日
レコードから流れる 古いボサノヴァ
少しだけ背伸びして 街を眺めてる
[Chorus]
ラララ 軽やかなステップで
お気に入りの靴を鳴らそう
何気ない午後がほら 映画みたいになる
[Flute Break]
[Chorus]
ラララ 軽やかなステップで
風と一緒に歌い出そう
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Sunday Cafe Bossa",
  "bpm": 122,
  "prompt": "Playful Shibuya-kei lounge pop, acoustic bossa nova guitar chords, brushed snare drums, upright bass walking line, playful jazz flute counter-melody, light whispery Japanese female vocal, sunny Sunday cafe vibe",
  "lyrics": "[Verse 1]\n日曜日のカフェテラス 甘いカプチーノ\nページをめくるたびに 揺れる木漏れ日\nレコードから流れる 古いボサノヴァ\n少しだけ背伸びして 街を眺めてる\n[Chorus]\nラララ 軽やかなステップで\nお気に入りの靴を鳴らそう\n何気ない午後がほら 映画みたいになる\n[Flute Break]\n[Chorus]\nラララ 軽やかなステップで\n風と一緒に歌い出そう"
}
```

</details>

> Ideal for lifestyle vlogs, coffee-shop backgrounds, and upbeat commercial brand reels.

---

## Indie, Folk & Acoustic

### 9. Pine Ridge Morning Indie Folk

**Action:** `generate` · **Genre:** Indie Folk / Acoustic · **Language:** English · **BPM:** 92 · **Tags:** `[Verse 1] [Chorus] [Verse 2] [Bridge] [Outro]`

```text
Warm Pacific Northwest indie folk, fingerpicked steel-string acoustic guitar, subtle banjo texture, brushed snare, warm male-female vocal harmony duet, organic room ambience, golden morning mountain mist
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Coffee steam rises over cedar planks
Cold river fog climbing up the banks
Boots by the doorway, maps on the floor
Sunlight knocking on the cabin door
[Chorus]
Meet me where the pine ridge opens wide
Leave the city noise on the other side
Every mile we walk feels light and true
Morning tastes like evergreen and you
[Verse 2]
Gravel road bending through the amber trees
Wildflower wind catching in our sleeves
[Bridge]
No signal bars, just a steady sky
Watch the hawks circle slow and high
[Outro]
Pine ridge morning, stay a little while
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Pine Ridge Morning",
  "bpm": 92,
  "prompt": "Warm Pacific Northwest indie folk, fingerpicked steel-string acoustic guitar, subtle banjo texture, brushed snare, warm male-female vocal harmony duet, organic room ambience, golden morning mountain mist",
  "lyrics": "[Verse 1]\nCoffee steam rises over cedar planks\nCold river fog climbing up the banks\nBoots by the doorway, maps on the floor\nSunlight knocking on the cabin door\n[Chorus]\nMeet me where the pine ridge opens wide\nLeave the city noise on the other side\nEvery mile we walk feels light and true\nMorning tastes like evergreen and you\n[Verse 2]\nGravel road bending through the amber trees\nWildflower wind catching in our sleeves\n[Bridge]\nNo signal bars, just a steady sky\nWatch the hawks circle slow and high\n[Outro]\nPine ridge morning, stay a little while"
}
```

</details>

> Specifying 'organic room ambience' and 'male-female vocal harmony duet' avoids over-processed pop sheen.

---

### 10. Pluie sur la Seine French Chanson

**Action:** `generate` · **Genre:** Modern French Chanson · **Language:** French · **BPM:** 86 · **Tags:** `[Verse 1] [Chorus] [Accordion Interlude] [Chorus]`

```text
Modern Parisian acoustic chanson, intimate breathy French female vocal, nylon guitar waltz picking, gentle accordion sustain, warm double bass, soft brushed snare, rainy evening boulevard atmosphere
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Les lampadaires dansent sur les pavés mouillés
Un café chaud brûle au bout de nos doigts
Paris respire sous un ciel argenté
Et chaque goutte écrit ton prénom tout bas
[Chorus]
Reste encore un peu sous la pluie sur la Seine
Le temps s'endort quand nos mains se souviennent
Rien n'est plus doux que ce soir sans demain
Un air d'accordéon au creux du chemin
[Accordion Interlude]
[Chorus]
Reste encore un peu sous la pluie sur la Seine
Paris s'illumine au rythme de nos pas
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Pluie sur la Seine",
  "bpm": 86,
  "prompt": "Modern Parisian acoustic chanson, intimate breathy French female vocal, nylon guitar waltz picking, gentle accordion sustain, warm double bass, soft brushed snare, rainy evening boulevard atmosphere",
  "lyrics": "[Verse 1]\nLes lampadaires dansent sur les pavés mouillés\nUn café chaud brûle au bout de nos doigts\nParis respire sous un ciel argenté\nEt chaque goutte écrit ton prénom tout bas\n[Chorus]\nReste encore un peu sous la pluie sur la Seine\nLe temps s'endort quand nos mains se souviennent\nRien n'est plus doux que ce soir sans demain\nUn air d'accordéon au creux du chemin\n[Accordion Interlude]\n[Chorus]\nReste encore un peu sous la pluie sur la Seine\nParis s'illumine au rythme de nos pas"
}
```

</details>

> Clean French pronunciation and acoustic balance; works great as a source track for style remixing.

---

### 11. Nordic Winter Felt Piano (Instrumental)

**Action:** `generate` · **Genre:** Neo-Classical / Minimalist Piano · **Language:** Instrumental · **BPM:** 70 · **Tags:** `[Instrumental]`

```text
Instrumental only, no vocals. Intimate Nordic neo-classical solo felt upright piano with close hammer and pedal mechanics, joined gradually by a warm muted string quartet, contemplative snowfall stillness, wide cinematic reverb
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Nordic Winter Felt Piano",
  "bpm": 70,
  "prompt": "Instrumental only, no vocals. Intimate Nordic neo-classical solo felt upright piano with close hammer and pedal mechanics, joined gradually by a warm muted string quartet, contemplative snowfall stillness, wide cinematic reverb"
}
```

</details>

> Writing 'Instrumental only, no vocals' inside prompt (without lyrics) produces pure instrumental tracks on Lyria 4.

---

## R&B, Soul & Lo-Fi

### 12. Velvet 2 AM Neo-Soul R&B

**Action:** `generate` · **Genre:** Neo-Soul / Alternative R&B · **Language:** English · **BPM:** 82 · **Tags:** `[Verse 1] [Chorus] [Verse 2] [Bridge] [Outro]`

```text
Lush late-night Neo-Soul and R&B, laid-back Dilla-inspired swung drums, warm Rhodes jazz 9th chords, deep round fingerstyle electric bass, silky falsetto male vocal with dreamy layered background harmonies
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Amber vinyl spinning slow across the wooden floor
Raindrops drawing silver lines against the balcony door
You pour the chamomile and hum a quiet chord
Everything we rushed all week doesn't matter anymore
[Chorus]
Stay in this velvet 2 AM glow
Nowhere to hurry, nowhere to go
Let the bassline carry every unspoken word
Softest melody the midnight ever heard
[Bridge]
Dim the lamp, let the Rhodes ring out
No static left, no room for doubt
[Outro]
Velvet 2 AM, breathe it in slow
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Velvet 2 AM",
  "bpm": 82,
  "prompt": "Lush late-night Neo-Soul and R&B, laid-back Dilla-inspired swung drums, warm Rhodes jazz 9th chords, deep round fingerstyle electric bass, silky falsetto male vocal with dreamy layered background harmonies",
  "lyrics": "[Verse 1]\nAmber vinyl spinning slow across the wooden floor\nRaindrops drawing silver lines against the balcony door\nYou pour the chamomile and hum a quiet chord\nEverything we rushed all week doesn't matter anymore\n[Chorus]\nStay in this velvet 2 AM glow\nNowhere to hurry, nowhere to go\nLet the bassline carry every unspoken word\nSoftest melody the midnight ever heard\n[Bridge]\nDim the lamp, let the Rhodes ring out\nNo static left, no room for doubt\n[Outro]\nVelvet 2 AM, breathe it in slow"
}
```

</details>

> Calling out 'jazz 9th chords' and 'laid-back swung drums' strongly shapes Lyria 4's harmonic vocabulary.

---

### 13. Rainy Bookshop Lo-Fi Jazzhop (Instrumental)

**Action:** `generate` · **Genre:** Lo-Fi Hip-Hop / Jazzhop · **Language:** Instrumental · **BPM:** 78 · **Tags:** `[Instrumental]`

```text
Instrumental lo-fi jazzhop beat, no vocals, dusty vinyl crackle, mellow Rhodes electric piano seventh chords, muted jazz trumpet phrases, boom-bap dusty snare, warm sub bass, cozy rainy Tokyo bookshop study vibe
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Rainy Bookshop Lo-Fi",
  "bpm": 78,
  "prompt": "Instrumental lo-fi jazzhop beat, no vocals, dusty vinyl crackle, mellow Rhodes electric piano seventh chords, muted jazz trumpet phrases, boom-bap dusty snare, warm sub bass, cozy rainy Tokyo bookshop study vibe"
}
```

</details>

> Zero-vocal lo-fi beat ready for podcasts, coding streams, or chaining with action=extend for longer loops.

---

### 14. Seoul Dawn Drive Korean R&B

**Action:** `generate` · **Genre:** Korean R&B / Slow Jam · **Language:** Korean · **BPM:** 88 · **Tags:** `[Verse 1] [Pre-Chorus] [Chorus] [Outro]`

```text
Smooth Korean R&B slow jam, moody electric guitar reverb chords, crisp trap-influenced hi-hats, warm analog synth bass, soulful airy Korean male vocal with delicate falsetto ad-libs, Han River dawn mood
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
강변북로 위로 번지는 옅은 푸른빛
라디오 볼륨을 낮추고 너를 떠올려
식어가는 커피 향기 남은 조수석
아직 끝나지 않은 어제의 대화들
[Pre-Chorus]
창문을 조금 열면 차가운 새벽 공기
조용히 네 이름을 불러봐
[Chorus]
서울의 새벽을 함께 달려줘
불빛이 사라질 때까지 곁에 있어줘
말없이 이어지는 우리만의 멜로디
이 밤이 천천히 흘러가도록
[Outro]
강물 위로 스며드는 새벽빛처럼
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Seoul Dawn Drive",
  "bpm": 88,
  "prompt": "Smooth Korean R&B slow jam, moody electric guitar reverb chords, crisp trap-influenced hi-hats, warm analog synth bass, soulful airy Korean male vocal with delicate falsetto ad-libs, Han River dawn mood",
  "lyrics": "[Verse 1]\n강변북로 위로 번지는 옅은 푸른빛\n라디오 볼륨을 낮추고 너를 떠올려\n식어가는 커피 향기 남은 조수석\n아직 끝나지 않은 어제의 대화들\n[Pre-Chorus]\n창문을 조금 열면 차가운 새벽 공기\n조용히 네 이름을 불러봐\n[Chorus]\n서울의 새벽을 함께 달려줘\n불빛이 사라질 때까지 곁에 있어줘\n말없이 이어지는 우리만의 멜로디\n이 밤이 천천히 흘러가도록\n[Outro]\n강물 위로 스며드는 새벽빛처럼"
}
```

</details>

> Demonstrates clean Korean vocal phrasing over minimalist R&B space.

---

### 15. Golden Street Motown Soul

**Action:** `generate` · **Genre:** Vintage 1960s Soul / Motown · **Language:** English · **BPM:** 116 · **Tags:** `[Verse 1] [Chorus] [Horn Break] [Chorus]`

```text
Authentic 1960s Motown soul band, tambourine and tight live pocket drums, melodic flatwound electric bass, punchy horn section stabs, warm Hammond organ, powerhouse female soul vocal with call-and-response backing choir
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Walking down Golden Street with the sun on my face
Every step keeping time with the band in this place
Neighbors waving from the porch while the brass starts to blow
Got a joy in my pocket that I gotta let show
[Chorus]
Oh, keep the music rolling all day long
Lift your hands up high and sing along
When the horns come in and the bassline climbs
Every heavy cloud leaves the sky behind
[Horn Break]
[Chorus]
Oh, keep the music rolling all day long
Lift your hands up high and sing along
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Golden Street Soul",
  "bpm": 116,
  "prompt": "Authentic 1960s Motown soul band, tambourine and tight live pocket drums, melodic flatwound electric bass, punchy horn section stabs, warm Hammond organ, powerhouse female soul vocal with call-and-response backing choir",
  "lyrics": "[Verse 1]\nWalking down Golden Street with the sun on my face\nEvery step keeping time with the band in this place\nNeighbors waving from the porch while the brass starts to blow\nGot a joy in my pocket that I gotta let show\n[Chorus]\nOh, keep the music rolling all day long\nLift your hands up high and sing along\nWhen the horns come in and the bassline climbs\nEvery heavy cloud leaves the sky behind\n[Horn Break]\n[Chorus]\nOh, keep the music rolling all day long\nLift your hands up high and sing along"
}
```

</details>

> Flatwound bass + Hammond organ + tambourine produces convincing vintage analog cohesion.

---

## Electronic, Synthwave & Club

### 16. Neon Overpass Outrun Synthwave

**Action:** `generate` · **Genre:** 1980s Outrun Synthwave · **Language:** English · **BPM:** 115 · **Tags:** `[Intro] [Verse 1] [Chorus] [Synth Solo] [Outro]`

```text
Retro 1980s Outrun synthwave, gated reverb LinnDrum snare, rolling 16th-note analog sawtooth bassline, lush Prophet-5 brass pads, soaring nostalgic male vocal with chorus effect, neon highway night aesthetics
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Dashboard glowing magenta at eighty-five
Rain on the windshield keeping the night alive
Exit signs blur into streaks of electric blue
Chasing the horizon back to you
[Chorus]
Drive across the neon overpass tonight
Headlights cutting through the violet light
Analog heartbeat never fades away
We outrun the dawn until another day
[Synth Solo]
[Outro]
Neon overpass, fading into magenta skies
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Neon Overpass",
  "bpm": 115,
  "prompt": "Retro 1980s Outrun synthwave, gated reverb LinnDrum snare, rolling 16th-note analog sawtooth bassline, lush Prophet-5 brass pads, soaring nostalgic male vocal with chorus effect, neon highway night aesthetics",
  "lyrics": "[Verse 1]\nDashboard glowing magenta at eighty-five\nRain on the windshield keeping the night alive\nExit signs blur into streaks of electric blue\nChasing the horizon back to you\n[Chorus]\nDrive across the neon overpass tonight\nHeadlights cutting through the violet light\nAnalog heartbeat never fades away\nWe outrun the dawn until another day\n[Synth Solo]\n[Outro]\nNeon overpass, fading into magenta skies"
}
```

</details>

> Pair with Lyria 4 WAV download for clean video-editing sync in launch teasers or gaming edits.

---

### 17. Balearic Sunset Melodic Deep House

**Action:** `generate` · **Genre:** Melodic Deep House · **Language:** English · **BPM:** 124 · **Tags:** `[Verse 1] [Build] [Drop / Chorus] [Breakdown] [Final Drop]`

```text
Warm Balearic melodic deep house, four-on-the-floor punchy kick, hypnotic marimba pluck arpeggio, warm analog sub bass, airy ethereal female vocal chops and toplines, sunset beach club atmosphere, clean club master
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Golden salt air drifting over the terrace
Shadows stretching slow across the water
[Build]
Hold the moment, feel the pulse begin to climb
[Drop / Chorus]
Stay in the sunset light, let the rhythm breathe
Floating on the tide with the bass underneath
[Breakdown]
Just the warm chords and the ocean sky
[Final Drop]
Stay in the sunset light, let the rhythm breathe
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Balearic Sunset",
  "bpm": 124,
  "prompt": "Warm Balearic melodic deep house, four-on-the-floor punchy kick, hypnotic marimba pluck arpeggio, warm analog sub bass, airy ethereal female vocal chops and toplines, sunset beach club atmosphere, clean club master",
  "lyrics": "[Verse 1]\nGolden salt air drifting over the terrace\nShadows stretching slow across the water\n[Build]\nHold the moment, feel the pulse begin to climb\n[Drop / Chorus]\nStay in the sunset light, let the rhythm breathe\nFloating on the tide with the bass underneath\n[Breakdown]\nJust the warm chords and the ocean sky\n[Final Drop]\nStay in the sunset light, let the rhythm breathe"
}
```

</details>

> Explicit [Build], [Drop / Chorus], and [Breakdown] markers give clean club-style phrasing.

---

### 18. Sector Nine Cyberpunk Electro (Instrumental)

**Action:** `generate` · **Genre:** Cyberpunk / Industrial Midtempo · **Language:** Instrumental · **BPM:** 102 · **Tags:** `[Instrumental]`

```text
Instrumental cyberpunk dark electro, no vocals, heavy distorted Reese bass, stomping industrial midtempo drums, metallic percussion hits, ominous modular synth arpeggios, gritty futuristic sci-fi trailer energy
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Sector Nine",
  "bpm": 102,
  "prompt": "Instrumental cyberpunk dark electro, no vocals, heavy distorted Reese bass, stomping industrial midtempo drums, metallic percussion hits, ominous modular synth arpeggios, gritty futuristic sci-fi trailer energy"
}
```

</details>

> Built for sci-fi trailers, product launch demos, and action reels where no vocals should compete with voiceover.

---

## Rock, Cinematic & Game OST

### 19. Citadel of Embers Boss Theme (Instrumental)

**Action:** `generate` · **Genre:** Epic Orchestral / Game OST · **Language:** Instrumental · **BPM:** 144 · **Tags:** `[Instrumental]`

```text
Instrumental epic fantasy RPG boss battle soundtrack, no solo lyrics, thunderous taiko and orchestral timpani, urgent ostinato cello and violin strings, heroic French horns, dramatic wordless Latin-style choir swells, wide concert hall acoustics
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Citadel of Embers",
  "bpm": 144,
  "prompt": "Instrumental epic fantasy RPG boss battle soundtrack, no solo lyrics, thunderous taiko and orchestral timpani, urgent ostinato cello and violin strings, heroic French horns, dramatic wordless Latin-style choir swells, wide concert hall acoustics"
}
```

</details>

> Wordless choir swells keep cinematic grandeur without introducing distracting spoken lyrics.

---

### 20. Crimson Blade Guofeng Guzheng Rock

**Action:** `generate` · **Genre:** Guofeng Rock / Wuxia Metal · **Language:** Chinese (Mandarin) · **BPM:** 148 · **Tags:** `[Intro] [Verse 1] [Chorus] [Guzheng & Guitar Duel] [Final Chorus]`

```text
Epic Chinese Guofeng rock anthem, rapid virtuosic guzheng and pipa plucks fused with crunchy modern electric guitar riffs, thunderous Chinese war drums, soaring dizi bamboo flute, powerful dramatic male Mandarin rock vocal
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
风卷残云立于孤峰之巅
长剑出鞘映照满天赤焰
江湖万里何曾畏惧风雪
一声长啸震碎沉沉长夜
[Chorus]
破浪乘风 燃尽千山霜雪
少年热血 敢与天地争锋
鼓声如雷 唤醒沉睡长空
一曲肝胆 照亮万里苍穹
[Guzheng & Guitar Duel]
[Final Chorus]
破浪乘风 燃尽千山霜雪
剑指星河 不负此生峥嵘
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Crimson Blade",
  "bpm": 148,
  "prompt": "Epic Chinese Guofeng rock anthem, rapid virtuosic guzheng and pipa plucks fused with crunchy modern electric guitar riffs, thunderous Chinese war drums, soaring dizi bamboo flute, powerful dramatic male Mandarin rock vocal",
  "lyrics": "[Verse 1]\n风卷残云立于孤峰之巅\n长剑出鞘映照满天赤焰\n江湖万里何曾畏惧风雪\n一声长啸震碎沉沉长夜\n[Chorus]\n破浪乘风 燃尽千山霜雪\n少年热血 敢与天地争锋\n鼓声如雷 唤醒沉睡长空\n一曲肝胆 照亮万里苍穹\n[Guzheng & Guitar Duel]\n[Final Chorus]\n破浪乘风 燃尽千山霜雪\n剑指星河 不负此生峥嵘"
}
```

</details>

> Combining traditional Chinese instruments (guzheng, pipa, dizi, war drums) with rock guitars delivers dramatic game-trailer impact.

---

### 21. Violet Static 90s Shoegaze

**Action:** `generate` · **Genre:** 90s Shoegaze / Dream Pop · **Language:** English · **BPM:** 128 · **Tags:** `[Verse 1] [Chorus] [Wall of Sound Bridge] [Outro]`

```text
1990s British shoegaze and dream pop, lush wall of reverse-reverb fuzzy Jazzmaster guitars, driving steady live drums, melodic fuzz bass, ethereal half-buried dreamy female vocal floating inside the guitar haze
```

<details>
<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>

```text
[Verse 1]
Feedback blooming like lavender smoke
Train windows blurring every word you spoke
Static humming softly through the afternoon
Spinning silver circles underneath the moon
[Chorus]
Fall into the violet static haze
Lose the sharp edges of ordinary days
Louder than the thunder, softer than the rain
Let the wall of guitars wash away the gray
[Wall of Sound Bridge]
[Outro]
Floating in the haze, fading into white noise
```

```json
{
  "model": "lyria-4",
  "action": "generate",
  "title": "Violet Static",
  "bpm": 128,
  "prompt": "1990s British shoegaze and dream pop, lush wall of reverse-reverb fuzzy Jazzmaster guitars, driving steady live drums, melodic fuzz bass, ethereal half-buried dreamy female vocal floating inside the guitar haze",
  "lyrics": "[Verse 1]\nFeedback blooming like lavender smoke\nTrain windows blurring every word you spoke\nStatic humming softly through the afternoon\nSpinning silver circles underneath the moon\n[Chorus]\nFall into the violet static haze\nLose the sharp edges of ordinary days\nLouder than the thunder, softer than the rain\nLet the wall of guitars wash away the gray\n[Wall of Sound Bridge]\n[Outro]\nFloating in the haze, fading into white noise"
}
```

</details>

> Using 'half-buried dreamy female vocal' and 'reverse-reverb Jazzmaster guitars' hits authentic shoegaze mix depth.

---

## Multilingual Cover & Style Remix

### 22. Cover: Translate Song Lyrics into Spanish (Same Melody)

**Action:** `cover` · **Genre:** Lyria 4 Exclusive Cover · **Language:** Spanish (Translated) · **Tags:** `[Cover Action]`

```text
Translate the lyrics into Spanish while keeping the same melody, tempo, and warm intimate vocal delivery
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "cover",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "prompt": "Translate the lyrics into Spanish while keeping the same melody, tempo, and warm intimate vocal delivery",
  "strength": 0.5
}
```

</details>

> Lyria 4 exclusive ($0.08/call). The response's tracks[0].lyrics contains the newly sung Spanish lyrics; experiment with strength (0-1).

---

### 23. Cover: Translate to Japanese + City Pop Remake

**Action:** `cover` · **Genre:** City Pop Cover · **Language:** Japanese (Translated) · **Tags:** `[Cover Action]`

```text
Translate the lyrics into natural Japanese and remake the arrangement as 1980s Tokyo City Pop with slap bass, DX7 electric piano, and crisp funk guitar while keeping the core hook melody
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "cover",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "prompt": "Translate the lyrics into natural Japanese and remake the arrangement as 1980s Tokyo City Pop with slap bass, DX7 electric piano, and crisp funk guitar while keeping the core hook melody",
  "strength": 0.6
}
```

</details>

> Combines cross-language localization and genre transformation in a single $0.08 Lyria 4 cover call.

---

### 24. Cover: Acoustic Ballad → Late-Night R&B Remix

**Action:** `cover` · **Genre:** R&B Style Cover · **Language:** Same as Source · **Tags:** `[Cover Action]`

```text
Change this track to smooth late-night R&B with warm Rhodes chords, deep sub bass, swung hi-hats, and soulful layered vocal harmonies
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "cover",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "prompt": "Change this track to smooth late-night R&B with warm Rhodes chords, deep sub bass, swung hi-hats, and soulful layered vocal harmonies",
  "strength": 0.5
}
```

</details>

> Ideal for A/B testing multiple genre versions of a winning melody without rewriting lyrics.

---

### 25. Cover: Indie Folk → 80s Analog Synthwave

**Action:** `cover` · **Genre:** Synthwave Cover · **Language:** Same as Source · **Tags:** `[Cover Action]`

```text
Reimagine this song as 1980s analog synthwave with gated reverb drums, pulsing sawtooth bass, shimmering Juno pads, and nostalgic arena synth leads while preserving the vocal melody
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "cover",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "prompt": "Reimagine this song as 1980s analog synthwave with gated reverb drums, pulsing sawtooth bass, shimmering Juno pads, and nostalgic arena synth leads while preserving the vocal melody",
  "strength": 0.65
}
```

</details>

> Source task must be a succeeded lyria-4 song or lyria-4 upload.

---

## Extend, Replace, Upload & Lyrics Workflows

### 26. Workflow: Extend Song from 60s with Piano Break & Final Chorus

**Action:** `extend` · **Genre:** Extend Action ($0.08) · **Language:** Same as Source · **Tags:** `[Extend from 60s]`

```text
Drop into an intimate solo piano break for 8 bars, build with swelling strings, then launch into the final chorus one step higher with soaring backing harmonies and a clean fade-out
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "extend",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "continue_at": 60,
  "duration": 45,
  "prompt": "Drop into an intimate solo piano break for 8 bars, build with swelling strings, then launch into the final chorus one step higher with soaring backing harmonies and a clean fade-out"
}
```

</details>

> action=extend returns the song up to continue_at followed by the newly generated continuation (duration adds up to 164s).

---

### 27. Workflow: Replace Seconds 10–20 with Solo Acoustic Guitar

**Action:** `replace_section` · **Genre:** Replace Section Action ($0.08) · **Language:** Same as Source · **Tags:** `[Replace 10s–20s]`

```text
Strip out drums and synths in this window; keep only intimate fingerpicked acoustic guitar and close breathy lead vocal
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "model": "lyria-4",
  "action": "replace_section",
  "source_task_id": "REPLACE_WITH_YOUR_LYRIA4_TASK_ID",
  "section_start": 10,
  "section_end": 20,
  "prompt": "Strip out drums and synths in this window; keep only intimate fingerpicked acoustic guitar and close breathy lead vocal"
}
```

</details>

> section_end must be strictly greater than section_start; returns the full song with only [10s, 20s] rewritten.

---

### 28. Workflow: Upload Your Own Instrumental ($0.01) + Add Vocals ($0.08)

**Action:** `upload+extend` · **Genre:** Upload + Extend Pipeline ($0.09 total) · **Language:** English / Any · **Tags:** `[Step 1: upload] [Step 2: extend]`

```text
Add a warm expressive female vocal over the whole uploaded instrumental with subtle harmonies lifting on the chorus
```

<details>
<summary><strong>BeatAPI JSON Payload</strong></summary>

```json
{
  "step_1_upload": {
    "model": "lyria-4",
    "action": "upload",
    "audio_url": "<YOUR_PUBLIC_INSTRUMENTAL_HTTPS_URL>"
  },
  "step_2_extend": {
    "model": "lyria-4",
    "action": "extend",
    "source_task_id": "TASK_ID_FROM_STEP_1_UPLOAD",
    "continue_at": 0,
    "prompt": "Add a warm expressive female vocal over the whole uploaded instrumental with subtle harmonies lifting on the chorus"
  }
}
```

</details>

> Lyria 4 exclusive. Upload instrumentals only (vocals in an uploaded file are not supported yet). Step 1 costs $0.01 and returns a track id; Step 2 costs $0.08.

---

<details>
<summary><strong>Lyria 4 API Quick Reference, Pricing, CLI &amp; MCP Setup</strong></summary>

### Endpoint & Route

- **Create Task:** `POST https://api.beatapi.io/v1/audios/tasks` (alias `/v1/audios/generations`)
- **Poll Result:** `GET https://api.beatapi.io/v1/tasks/{task_id}`
- **Models:** `lyria-4` (default), `lyria-3.5`, `lyria-3-pro` (Beta / third-party route on BeatAPI Audio API; failed tasks are not billed)
- **Output:** 48 kHz stereo M4A (`output.url` / `tracks[0].audio_url`) + WAV + cover art (`tracks[0].image_url`) + sung lyrics (`tracks[0].lyrics`) + `tracks[0].duration`
- **Important Rule:** Do **not** pass `duration` on `lyria-4` `generate` (Lyria 4 plans sections and 1–3 min song length itself and returns HTTP 400 if `duration` is sent).

### Flat Per-Call Pricing (USD)

| Action | `lyria-4` | `lyria-3.5` / `lyria-3-pro` | Notes |
| --- | --- | --- | --- |
| `generate` | $0.08 | $0.07 | `prompt` and/or `lyrics`, optional `title`, `bpm` (1–300), `seed` |
| `extend` | $0.08 | $0.07 | `source_task_id`, `prompt`, `continue_at`, optional `duration` (max 164s) |
| `replace_section` | $0.08 | $0.07 | `source_task_id`, `section_start`, `section_end`, `prompt` |
| `cover` | $0.08 | — | Lyria 4 exclusive: switch genre or translate lyrics on the same melody (`strength` 0–1) |
| `upload` | $0.01 | — | Lyria 4 exclusive: public HTTPS instrumental only (no vocals yet) |
| `lyrics` | $0.02 | $0.02 | Returns `{lyrics, style}` with no audio |

### Run Any Prompt via cURL

```bash
jq .api_payload prompts/mandopop-orange-coast-summer.json | curl https://api.beatapi.io/v1/audios/tasks \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: lyria-prompt-001" \
  -d @-
```

### Lyrics-First Two-Step Example (`$0.02` + `$0.08`)

```json
{
  "model": "lyria-4",
  "action": "lyrics",
  "prompt": "A Mandarin pop song about a summer day by the sea"
}
```

### Official Ecosystem & Links

- **Lyria 4 API:** https://beatapi.io/lyria-api
- **Audio API Docs:** https://beatapi.io/docs/audio-api/lyria · https://beatapi.io/docs/audio-api
- **Pricing & API Keys:** https://beatapi.io/pricing · https://beatapi.io/dashboard/apikeys
- **Quickstart Guide:** https://beatapi.io/docs/quick-guide
- **Local MCP Server (`@beatapi/lyria-4-mcp`):** https://github.com/BeatAPI/lyria-4-mcp
- **Python / Node / TypeScript / cURL Starter Kit:** https://github.com/BeatAPI/lyria-4-api
- **n8n Node + Native HTTP Workflow:** https://github.com/BeatAPI/n8n-nodes-lyria-4
- **Dataset Files:** [`data/prompts.json`](data/prompts.json) · [`data/prompts.csv`](data/prompts.csv) · [`data/prompts.jsonl`](data/prompts.jsonl)

</details>

## License

MIT — see [LICENSE](LICENSE).
