/* ===== 수업 자료(레슨) 정의 =====
   각 도구(tool)는 코드 뼈대(code), 정답(solution), 그리고 미션 체크(steps)를 가집니다.
   steps[].test 는 '주석을 뺀 코드'에 적용되는 정규식 문자열입니다.
*/
window.LESSONS = [
  /* ─────────────────────────── 자유 연습 ─────────────────────────── */
  {
    id: 'free',
    badge: '🧪',
    name: '자유 연습',
    sub: '빈 에디터',
    stage: 0,
    intro: '정해진 미션 없이 마음대로! print()로 글자를 찍어 보고, 터틀도 움직여 보세요.',
    tools: [
      {
        id: 'free-hello',
        emoji: '👋',
        name: 'Hello Python',
        sub: 'print 첫걸음',
        file: 'hello.py',
        tip: 'print()는 괄호 안의 내용을 아래 콘솔 창에 보여 줘요. 따옴표 안은 글자(문자열)예요.',
        code:
`# 👋 파이썬에게 인사를 해 봐요!

print("Hello Python")
print("안녕, 나는 중학생!")
`,
        solution:
`print("Hello Python")
print("안녕, 나는 중학생!")
`,
        steps: []
      },
      {
        id: 'free-turtle',
        emoji: '🐢',
        name: '터틀 시작',
        sub: '거북이 3줄',
        file: 'turtle_basic.py',
        tip: 'import turtle 로 거북이를 불러오고, t = turtle.Turtle() 로 내 거북이를 만들어요. 명령은 t. 뒤에 붙여요.',
        code:
`import turtle

t = turtle.Turtle()
t.shape("turtle")
t.forward(100)
t.right(90)
t.forward(100)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.shape("turtle")
t.forward(100)
t.right(90)
t.forward(100)
`,
        steps: []
      },
      {
        id: 'free-blank',
        emoji: '📄',
        name: '빈 종이',
        sub: '완전 자유',
        file: 'my_code.py',
        tip: '아무것도 없는 종이예요. 하고 싶은 걸 직접 써 보세요. 막히면 오른쪽 위 [📖 명령어 사전]을 열어 보세요.',
        code:
`# 여기에 자유롭게 코드를 써 보세요.

`,
        solution:
`# 여기에 자유롭게 코드를 써 보세요.

`,
        steps: []
      }
    ]
  },

  /* ─────────────────────────── 1단계 · 도형 마스터 ─────────────────────────── */
  {
    id: 's1',
    badge: '1',
    name: '도형 마스터',
    sub: '원·사각형·삼각형·별',
    stage: 1,
    intro: '거북이에게 명령을 내려 도형을 그려요. 설명을 읽고 ← 빈 줄에 코드를 채운 뒤 실행해 보세요!',
    tools: [
      {
        id: 's1-circle',
        emoji: '⭕',
        name: '원',
        sub: '반지름 80',
        file: '원그리기.py',
        tip: 't.circle(반지름) 은 지금 있는 자리에서 원을 그려요. 숫자가 클수록 큰 원이 돼요.',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)

# ① 펜 굵기를 4로 정해 보세요


# ② 펜 색을 "tomato"로 바꿔 보세요


# ③ 반지름이 80인 원을 그려 보세요

`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)

t.pensize(4)
t.color("tomato")
t.circle(80)
`,
        steps: [
          { text: '펜 굵기를 4로 정했나요?', easy: '펜 굵기 정하기', blank: -1, cmd: 't.pensize(4)', test: 'pensize\\s*\\(\\s*4\\s*\\)' },
          { text: '펜 색을 tomato로 바꿨나요?', easy: '펜 색 바꾸기', blank: -1, cmd: 't.color("tomato")', test: 'color\\s*\\(\\s*["\'](?:tomato|#ff6347)["\']' },
          { text: '반지름 80짜리 원을 그렸나요?', easy: '동그라미 그리기', blank: -1, cmd: 't.circle(80)', test: 'circle\\s*\\(\\s*80\\s*\\)' }
        ]
      },
      {
        id: 's1-square',
        emoji: '🟦',
        name: '사각형',
        sub: '한 변 150',
        file: '사각형그리기.py',
        tip: '정사각형은 "앞으로 150 → 왼쪽으로 90도"를 4번 반복하면 완성! 각도 90도의 합이 360도라 딱 맞아요.',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)

# ① 펜 색을 "steelblue"로 바꿔 보세요


# ② 정사각형은 앞으로 150 · 왼쪽으로 90도를 4번 반복해요
for i in range(____):
    t.forward(____)
    t.left(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)

t.color("steelblue")
for i in range(4):
    t.forward(150)
    t.left(90)
`,
        steps: [
          { text: '펜 색을 steelblue로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("steelblue")', test: 'color\\s*\\(\\s*["\'](?:steelblue|#4682b4)["\']' },
          { text: '4번 반복했나요?', easy: '4번 반복하기', blank: 0, loop: '4번', loopHead: true, cmd: 'for i in range(4):', test: 'range\\s*\\(\\s*4\\s*\\)' },
          { text: '한 변을 150만큼 그었나요?', easy: '앞으로 150 걷기', blank: 1, loop: '4번', cmd: 't.forward(150)', test: 'forward\\s*\\(\\s*150\\s*\\)' },
          { text: '90도씩 꺾었나요?', easy: '왼쪽으로 꺾기', blank: 2, loop: '4번', cmd: 't.left(90)', test: '(?:left|right)\\s*\\(\\s*90\\s*\\)' }
        ]
      },
      {
        id: 's1-triangle',
        emoji: '🔺',
        name: '삼각형',
        sub: '한 변 180',
        file: '삼각형그리기.py',
        tip: '삼각형은 3번 꺾어요. 바깥각이 120도라서 120 × 3 = 360도! (정삼각형의 안쪽 각은 60도예요)',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)

# ① 펜 색을 "seagreen"으로 바꿔 보세요


# ② 앞으로 180 · 왼쪽으로 120도를 3번 반복해요
for i in range(____):
    t.forward(____)
    t.left(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)

t.color("seagreen")
for i in range(3):
    t.forward(180)
    t.left(120)
`,
        steps: [
          { text: '펜 색을 seagreen으로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("seagreen")', test: 'color\\s*\\(\\s*["\'](?:seagreen|#2e8b57)["\']' },
          { text: '3번 반복했나요?', easy: '3번 반복하기', blank: 0, loop: '3번', loopHead: true, cmd: 'for i in range(3):', test: 'range\\s*\\(\\s*3\\s*\\)' },
          { text: '한 변을 180만큼 그었나요?', easy: '앞으로 180 걷기', blank: 1, loop: '3번', cmd: 't.forward(180)', test: 'forward\\s*\\(\\s*180\\s*\\)' },
          { text: '120도씩 꺾었나요?', easy: '왼쪽으로 꺾기', blank: 2, loop: '3번', cmd: 't.left(120)', test: '(?:left|right)\\s*\\(\\s*120\\s*\\)' }
        ]
      },
      {
        id: 's1-star',
        emoji: '⭐',
        name: '별',
        sub: '오각별',
        file: '별그리기.py',
        tip: '별은 뾰족한 길을 한 번에 그어요. 앞으로 160, 오른쪽으로 144도를 5번 반복하면 5개의 뾰족한 별이 돼요.',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)

# ① 펜 색을 "gold"로 바꿔 보세요


# ② 앞으로 160 · 오른쪽으로 144도를 5번 반복해요
for i in range(____):
    t.forward(____)
    t.right(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)

t.color("gold")
for i in range(5):
    t.forward(160)
    t.right(144)
`,
        steps: [
          { text: '펜 색을 gold로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("gold")', test: 'color\\s*\\(\\s*["\'](?:gold|#ffd700)["\']' },
          { text: '5번 반복했나요?', easy: '5번 반복하기', blank: 0, loop: '5번', loopHead: true, cmd: 'for i in range(5):', test: 'range\\s*\\(\\s*5\\s*\\)' },
          { text: '한 변을 160만큼 그었나요?', easy: '앞으로 160 걷기', blank: 1, loop: '5번', cmd: 't.forward(160)', test: 'forward\\s*\\(\\s*160\\s*\\)' },
          { text: '144도씩 꺾었나요?', easy: '오른쪽으로 꺾기', blank: 2, loop: '5번', cmd: 't.right(144)', test: '(?:left|right)\\s*\\(\\s*144\\s*\\)' }
        ]
      }
    ]
  },

  /* ─────────────────────────── 2단계 · 반복 & 색상 아티스트 ─────────────────────────── */
  {
    id: 's2',
    badge: '2',
    name: '반복 아티스트',
    sub: 'for · 색상 · 움직임',
    stage: 2,
    intro: 'for 반복문으로 같은 일을 여러 번! 색 목록에서 색을 꺼내 쓰면 금세 예술 작품이 돼요.',
    tools: [
      {
        id: 's2-flower',
        emoji: '🌺',
        name: '무지개 꽃',
        sub: '원 6개 회전',
        file: '무지개꽃.py',
        tip: 'colors 목록에 색 이름을 담아 두고, 반복하면서 하나씩 꺼내 써요. colors[0]은 red, colors[1]은 orange …',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(3)

colors = ["red", "orange", "gold", "limegreen", "skyblue", "violet"]

# 색을 하나씩 꺼내 6개의 꽃잎을 그려요
for i in range(____):
    t.color(colors[____])
    t.circle(____)
    t.right(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(3)

colors = ["red", "orange", "gold", "limegreen", "skyblue", "violet"]

for i in range(6):
    t.color(colors[i])
    t.circle(90)
    t.right(60)
`,
        steps: [
          { text: '6번 반복했나요?', easy: '6번 반복하기', loop: '6번', loopHead: true, cmd: 'for i in range(6):', test: 'range\\s*\\(\\s*6\\s*\\)' },
          { text: '색 목록에서 색을 꺼냈나요?', easy: '색 골라 쓰기', loop: '6번', cmd: 't.color(colors[i])', test: 'colors\\s*\\[\\s*i\\s*\\]' },
          { text: '반지름 90 원을 그렸나요?', easy: '꽃잎 그리기', loop: '6번', cmd: 't.circle(90)', test: 'circle\\s*\\(\\s*90\\s*\\)' },
          { text: '한 번에 60도씩 돌았나요?', easy: '60도 돌기', loop: '6번', cmd: 't.right(60)', test: '(?:left|right)\\s*\\(\\s*60\\s*\\)' }
        ]
      },
      {
        id: 's2-burst',
        emoji: '🎆',
        name: '색깔 불꽃',
        sub: '점점 길게',
        file: '색깔불꽃.py',
        tip: 'i는 0,1,2… 로 커져요. 그래서 i * 12 를 쓰면 선이 점점 길어져요. 한 번에 30도씩 돌면 12개의 선이 둥글게 감기며 불꽃처럼 펼쳐져요. 색은 i % 5 로 5가지가 돌아가요.',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2"]

# 12개의 선을 점점 길게, 색을 바꿔 가며 그려요
for i in range(____):
    t.color(colors[i % ____])
    t.forward(20 + i * ____)
    t.right(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2"]

for i in range(12):
    t.color(colors[i % 5])
    t.forward(20 + i * 12)
    t.right(30)
`,
        steps: [
          { text: '12번 반복했나요?', easy: '12번 반복하기', loop: '12번', loopHead: true, cmd: 'for i in range(12):', test: 'range\\s*\\(\\s*12\\s*\\)' },
          { text: '색 5가지가 돌아가게 했나요?', easy: '색 돌려 쓰기', loop: '12번', cmd: 't.color(colors[i % 5])', test: 'i\\s*%\\s*5' },
          { text: '선이 점점 길어지나요? (i * 12)', easy: '점점 길게 긋기', loop: '12번', cmd: 't.forward(20 + i * 12)', test: 'forward\\s*\\(\\s*20\\s*\\+\\s*i\\s*\\*\\s*12\\s*\\)' },
          { text: '30도씩 꺾었나요?', easy: '30도 꺾기', loop: '12번', cmd: 't.right(30)', test: '(?:left|right)\\s*\\(\\s*30\\s*\\)' }
        ]
      },
      {
        id: 's2-maze',
        emoji: '🌀',
        name: '무지개 미로',
        sub: '네모 나선',
        file: '무지개미로.py',
        tip: '한 번 돌 때마다 선이 조금씩 길어져요(i * 12). 네 번 꺾으면 다시 같은 방향! 그래서 나선 모양이 돼요.',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2", "#ffa94d"]

# 네모가 점점 커지며 돌아가는 미로!
for i in range(____):
    t.color(colors[i % 6])
    t.forward(i * ____)
    t.left(90)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2", "#ffa94d"]

for i in range(24):
    t.color(colors[i % 6])
    t.forward(i * 12)
    t.left(90)
`,
        steps: [
          { text: '24번 반복했나요?', easy: '24번 반복하기', blank: 0, loop: '24번', loopHead: true, cmd: 'for i in range(24):', test: 'range\\s*\\(\\s*24\\s*\\)' },
          { text: '한 변이 점점 길어지나요? (i * 12)', easy: '점점 길게 긋기', blank: 1, loop: '24번', cmd: 't.forward(i * 12)', test: 'forward\\s*\\(\\s*i\\s*\\*\\s*12\\s*\\)' },
          { text: '90도씩 꺾었나요?', easy: '90도 꺾기', blank: -1, loop: '24번', cmd: 't.left(90)', test: '(?:left|right)\\s*\\(\\s*90\\s*\\)' }
        ]
      },
      {
        id: 's2-spiro',
        emoji: '🌸',
        name: '스피로그래프',
        sub: '돌리고 또 돌리기',
        file: '스피로그래프.py',
        tip: '스피로그래프란? 원을 중심에서 조금씩 돌리며 반복해 꽃무늬를 만드는 기하학 원리예요. (자로 돌리는 그 장난감!)',
        code:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2", "#ffa94d"]

# 원을 조금씩 돌려 가며 36번 그려요
for i in range(____):
    t.color(colors[i % 6])
    t.circle(____)
    t.right(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["#ff6b6b", "#ffd43b", "#69db7c", "#4dabf7", "#da77f2", "#ffa94d"]

for i in range(36):
    t.color(colors[i % 6])
    t.circle(100)
    t.right(10)
`,
        steps: [
          { text: '36번 반복했나요?', easy: '36번 반복하기', loop: '36번', loopHead: true, cmd: 'for i in range(36):', test: 'range\\s*\\(\\s*36\\s*\\)' },
          { text: '반지름 100 원을 그렸나요?', easy: '꽃잎 원 그리기', loop: '36번', cmd: 't.circle(100)', test: 'circle\\s*\\(\\s*100\\s*\\)' },
          { text: '한 번에 10도씩 돌았나요?', easy: '10도씩 돌기', loop: '36번', cmd: 't.right(10)', test: '(?:left|right)\\s*\\(\\s*10\\s*\\)' }
        ]
      }
    ]
  },

  /* ─────────────────────────── 3단계 · 타로카드 명함 ─────────────────────────── */
  {
    id: 's3',
    badge: '3',
    name: '타로 명함',
    sub: '최종 미션',
    stage: 3,
    intro: '테두리 → 회사명 → 스피로그래프 → 닉네임 → 학교-반번호이름 순서로 나만의 타로카드 명함을 완성해요. ____ 빈칸을 모두 채우면 클리어!',
    tools: [
      {
        id: 's3-card',
        emoji: '🎴',
        name: '타로카드 명함',
        sub: '5단계 완성',
        file: '타로명함.py',
        tip: '카드는 위에서부터 차례대로 만들어요. write()는 글자를, for + circle()은 가운데 스피로그래프를 담당해요.',
        code:
`import turtle

# 🎴 나만의 타로카드 명함: 위에서부터 차례대로 채워요!
t = turtle.Turtle()
t.speed(0)
t.hideturtle()

# ══════ 1단계 · 테두리 ══════
# 카드 액자 (금색 테두리 + 밤하늘 배경)
t.penup()
t.goto(-170, -240)
t.pendown()
t.pensize(6)
t.pencolor("#d4af37")
t.fillcolor("#1b1b2f")
t.begin_fill()
for i in range(2):
    t.forward(340)
    t.left(90)
    t.forward(480)
    t.left(90)
t.end_fill()

# ══════ 2단계 · 상단 회사명 ══════
t.penup()
t.goto(0, 165)
t.color("#f2d98d")
t.write("____", align="center", font=("Arial", 24, "bold"))

# ══════ 3단계 · 가운데 스피로그래프 ══════
t.penup()
t.goto(0, 0)
t.pendown()
t.pensize(2)
colors = ["#ffd43b", "#ff8787", "#f2d98d"]

# 원을 조금씩 돌려 가며 겹쳐 그려요
for i in range(____):
    t.color(colors[i % 3])
    t.circle(____)
    t.right(____)

# ══════ 4단계 · 닉네임 ══════
t.penup()
t.goto(0, -95)
t.color("white")
t.write("____", align="center", font=("Arial", 22, "bold"))

# ══════ 5단계 · 학교-반번호이름 ══════
t.goto(0, -205)
t.color("#9aa4c7")
t.write("____", align="center", font=("Arial", 15, "normal"))
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.hideturtle()

# ══════ 1단계 · 테두리 ══════
t.penup()
t.goto(-170, -240)
t.pendown()
t.pensize(6)
t.pencolor("#d4af37")
t.fillcolor("#1b1b2f")
t.begin_fill()
for i in range(2):
    t.forward(340)
    t.left(90)
    t.forward(480)
    t.left(90)
t.end_fill()

# ══════ 2단계 · 상단 회사명 ══════
t.penup()
t.goto(0, 165)
t.color("#f2d98d")
t.write("쭈야컴퍼니", align="center", font=("Arial", 24, "bold"))

# ══════ 3단계 · 가운데 스피로그래프 ══════
t.penup()
t.goto(0, 0)
t.pendown()
t.pensize(2)
colors = ["#ffd43b", "#ff8787", "#f2d98d"]

for i in range(36):
    t.color(colors[i % 3])
    t.circle(30)
    t.right(10)

# ══════ 4단계 · 닉네임 ══════
t.penup()
t.goto(0, -95)
t.color("white")
t.write("달빛여우", align="center", font=("Arial", 22, "bold"))

# ══════ 5단계 · 학교-반번호이름 ══════
t.goto(0, -205)
t.color("#9aa4c7")
t.write("왕선중-1-3-이주영", align="center", font=("Arial", 15, "normal"))
`,
        /* 카드 도구는 단계(섹션)별로 체크해요 */
        sectioned: true,
        steps: [
          { text: '1단계 · 카드 테두리 액자가 있나요?', easy: '금색 액자 그리기', cmd: 't.forward(340) · t.left(90)', section: 1, test: 'begin_fill[\\s\\S]*end_fill' },
          { text: '2단계 · 위쪽에 회사명을 넣었나요?', easy: '회사명 쓰기', cmd: 't.write("쏘옥컴퍼니", align="center", font=("Arial", 24, "bold"))', section: 2, test: 'write\\s*\\(\\s*"[^"_\\s][^"]*"' },
          { text: '3단계 · 가운데에 스피로그래프를 그렸나요?', easy: '스피로그래프 그리기', cmd: 'for i in range(36): · t.circle(30) · t.right(10)', section: 3, test: 'range\\s*\\(\\s*36\\s*\\)' },
          { text: '4단계 · 닉네임을 넣었나요?', easy: '닉네임 쓰기', cmd: 't.write("달빛여우", ...)', section: 4, test: 'write\\s*\\(\\s*"[^"_\\s][^"]*"' },
          { text: '5단계 · 학교-반번호이름을 넣었나요?', easy: '학교·이름 쓰기', cmd: 't.write("왕선중-1-3-이름", ...)', section: 5, test: 'write\\s*\\(\\s*"[^"_\\s][^"]*"' }
        ]
      }
    ]
  }
];

/* 색상 팔레트 (이름 · HEX) */
window.PALETTE = [
  { n: 'tomato',    h: 'tomato' },
  { n: 'coral',     h: '#ff8787' },
  { n: 'gold',      h: '#ffd43b' },
  { n: 'orange',    h: '#ffa94d' },
  { n: 'limegreen', h: '#69db7c' },
  { n: 'seagreen',  h: '#2f9e44' },
  { n: 'skyblue',   h: '#4dabf7' },
  { n: 'steelblue', h: '#4682b4' },
  { n: 'violet',    h: '#da77f2' },
  { n: 'hotpink',   h: '#ff6ba6' },
  { n: 'white',     h: '#ffffff' },
  { n: 'ivory',     h: '#fff3bf' },
  { n: 'black',     h: '#111111' },
  { n: 'gray',      h: '#868e96' },
  { n: 'navy',      h: '#1b1b2f' },
  { n: 'goldenrod', h: '#d4af37' }
];

/* 명령어 사전 (도움말 모달): 왼쪽 카테고리 · 오른쪽 설명 카드 */
window.CHEATSHEET = [
  {
    emoji: '🐢', name: '이동·회전',
    items: [
      { t: '앞으로 걷기', d: '거북이가 보는 방향으로 그만큼 걸어요.', ex: 't.forward(100)' },
      { t: '뒤로 걷기', d: '뒤로 물러나요. 그린 선은 그대로 남아요.', ex: 't.backward(60)' },
      { t: '오른쪽으로 돌기', d: '제자리에서 시계 방향으로 돌아요.', ex: 't.right(90)' },
      { t: '왼쪽으로 돌기', d: '제자리에서 반시계 방향으로 돌아요.', ex: 't.left(90)' },
      { t: '순간 이동', d: '(0, 0)이 화면 가운데예요. 펜을 들고 이동하면 선이 안 그려져요.', ex: 't.penup()\nt.goto(-50, 0)\nt.pendown()' },
      { t: '원 그리기', d: '반지름 60짜리 동그라미를 그려요.', ex: 't.circle(60)' },
      { t: '반원 그리기', d: '두 번째 숫자는 각도예요. 180이면 반 바퀴!', ex: 't.circle(60, 180)' },
      { t: '처음 자리로', d: '거북이를 처음 위치(가운데)로 되돌려요.', ex: 't.home()' }
    ]
  },
  {
    emoji: '⭕', name: '도형·채우기',
    items: [
      { t: '색으로 채우기', d: 'begin_fill() 과 end_fill() 사이에 그린 도형이 채워져요. 먼저 t.fillcolor("색")으로 채울 색을 정해요.', ex: 't.fillcolor("gold")\nt.begin_fill()\nfor i in range(4):\n    t.forward(100)\n    t.left(90)\nt.end_fill()' },
      { t: '점 찍기', d: '지금 자리에 동그란 점을 찍어요.', ex: 't.dot(20)' },
      { t: '삼각형', d: '3번 반복하고 120도씩 꺾으면 정삼각형!', ex: 'for i in range(3):\n    t.forward(120)\n    t.left(120)' },
      { t: '별', d: '5번 반복하고 144도씩 꺾으면 별이 돼요.', ex: 'for i in range(5):\n    t.forward(120)\n    t.right(144)' },
      { t: '사각형', d: '4번 반복하고 90도씩 꺾으면 정사각형!', ex: 'for i in range(4):\n    t.forward(120)\n    t.left(90)' }
    ]
  },
  {
    emoji: '🎨', name: '색상·선 굵기',
    items: [
      { t: '펜 굵기', d: '숫자가 클수록 선이 두꺼워져요. (1~10)', ex: 't.pensize(6)' },
      { t: '펜 색 바꾸기', d: '선 색만 바꿔요. 색 이름이나 #코드 둘 다 OK!', ex: 't.pencolor("#ff6b6b")\nt.forward(100)' },
      { t: '채우기 색 바꾸기', d: '도형 안을 채울 색만 바꿔요.', ex: 't.fillcolor("#ffd43b")' },
      { t: '펜색·채우기색 한 번에', d: '괄호 안에 두 색을 쉼표로 나눠 적어요.', ex: 't.color("#ff6b6b", "#ffd43b")' },
      { t: '색 이름으로 정하기', d: 'red, gold, tomato, steelblue, violet 처럼 이름을 그대로 써도 돼요.', ex: 't.color("steelblue")\nt.circle(60)' },
      { t: '그리는 속도', d: '0이 가장 빨라요. 1~10은 숫자가 클수록 빨라요.', ex: 't.speed(0)' },
      { t: '거북이 숨기기', d: '그림만 깔끔하게 보이게 거북이를 숨겨요.', ex: 't.hideturtle()' }
    ]
  },
  {
    emoji: '✍️', name: '글자(크기·굵기·정렬)',
    items: [
      { t: '글자 쓰기 (기본)', d: '거북이가 있는 자리에 글자를 써요.', ex: 't.write("안녕!")' },
      { t: '크기·굵기·정렬 한 번에', d: 'font=("폰트", 크기, 굵기) · align=정렬. 크기는 숫자를 키우면 커지고, 굵기는 "bold"(굵게) 또는 "normal"(보통).', ex: 't.write("타로 명함", align="center", font=("맑은 고딕", 18, "bold"))' },
      { t: '글자 크기 비교', d: '12는 작게, 30은 아주 크게. 필요한 숫자를 골라 쓰세요.', ex: 't.write("작은 글자", font=("Arial", 12, "normal"))\nt.penup()\nt.goto(0, -60)\nt.pendown()\nt.write("큰 글자", font=("Arial", 30, "bold"))' },
      { t: '굵게 / 보통', d: '"bold"는 굵게, "normal"은 보통 두께예요.', ex: 't.write("굵은 글자", font=("Arial", 20, "bold"))\nt.penup()\nt.goto(0, -50)\nt.pendown()\nt.write("보통 글자", font=("Arial", 20, "normal"))' },
      { t: '정렬 3가지', d: 'left는 왼쪽, center는 가운데, right는 오른쪽 기준으로 글자가 놓여요.', ex: 't.write("왼쪽", align="left")\nt.write("가운데", align="center")\nt.write("오른쪽", align="right")' },
      { t: '글자 색 바꾸기', d: 't.color()로 색을 바꾼 다음 write()를 쓰면 글자에도 그 색이 입혀져요.', ex: 't.color("white")\nt.write("하얀 글자", align="center", font=("Arial", 20, "bold"))' },
      { t: '두 줄로 쓰기', d: '문자열 안에서 \\n 을 넣으면 줄이 바뀌어요.', ex: 't.write("첫째 줄\\n둘째 줄", align="center", font=("Arial", 16, "normal"))' }
    ]
  },
  {
    emoji: '🔁', name: '반복문(for)',
    items: [
      { t: '4번 반복하기', d: 'range(4)는 0,1,2,3 네 번! 반복할 코드는 반드시 4칸 들여쓰기 해요.', ex: 'for i in range(4):\n    t.forward(100)\n    t.left(90)' },
      { t: '색을 돌려 가며 그리기', d: 'i % 3 은 0,1,2,0,1,2… 색 목록을 돌려 써요.', ex: 'colors = ["red", "gold", "skyblue"]\nfor i in range(6):\n    t.color(colors[i % 3])\n    t.forward(80)\n    t.left(60)' },
      { t: '스피로그래프', d: '조금씩 돌면서 원을 겹쳐 그리면 꽃무늬가 돼요.', ex: 'for i in range(36):\n    t.circle(80)\n    t.right(10)' },
      { t: '점점 길게 그리기', d: 'i * 12 처럼 i를 곱하면 한 바퀴마다 선이 길어져요.', ex: 'for i in range(24):\n    t.forward(i * 12)\n    t.left(90)' }
    ]
  },
  {
    emoji: '🏠', name: '도형 조합 예시',
    items: [
      { t: '🏠 집 그리기', d: '사각형(벽) + 삼각형(지붕) + 사각형(문·창문). 복사해서 빈 종이에 붙여 넣고 실행해 보세요!', ex: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\nt.pensize(3)\nt.hideturtle()\n\n# 벽 (사각형)\nt.penup()\nt.goto(-80, -70)\nt.pendown()\nt.pencolor("#8d6e63")\nt.fillcolor("#ffe8cc")\nt.begin_fill()\nfor i in range(2):\n    t.forward(160)\n    t.left(90)\n    t.forward(110)\n    t.left(90)\nt.end_fill()\n\n# 지붕 (삼각형)\nt.penup()\nt.goto(-95, 40)\nt.pendown()\nt.pencolor("#8d6e63")\nt.fillcolor("#ff6b6b")\nt.begin_fill()\nt.goto(0, 130)\nt.goto(95, 40)\nt.goto(-95, 40)\nt.end_fill()\n\n# 문 (사각형)\nt.penup()\nt.goto(-22, -70)\nt.pendown()\nt.pencolor("#8d6e63")\nt.fillcolor("#a1662f")\nt.begin_fill()\nfor i in range(2):\n    t.forward(44)\n    t.left(90)\n    t.forward(66)\n    t.left(90)\nt.end_fill()\n\n# 창문 (사각형)\nt.penup()\nt.goto(38, -25)\nt.pendown()\nt.pencolor("#8d6e63")\nt.fillcolor("#74c0fc")\nt.begin_fill()\nfor i in range(2):\n    t.forward(32)\n    t.left(90)\n    t.forward(32)\n    t.left(90)\nt.end_fill()\n\n# 이름표\nt.penup()\nt.goto(0, -200)\nt.pencolor("#495057")\nt.write("우리 집", align="center", font=("Arial", 18, "bold"))' },
      { t: '🎄 도형으로 트리 만들기', d: '삼각형 3층 + 사각형 기둥. 층마다 크기를 줄여서 크리스마스 트리를 만들어요.', ex: 'import turtle\n\nt = turtle.Turtle()\nt.speed(0)\nt.pensize(3)\nt.hideturtle()\n\n# 기둥 (사각형)\nt.penup()\nt.goto(-20, -170)\nt.pendown()\nt.pencolor("#6b4423")\nt.fillcolor("#8d6e63")\nt.begin_fill()\nfor i in range(2):\n    t.forward(40)\n    t.left(90)\n    t.forward(60)\n    t.left(90)\nt.end_fill()\n\n# 잎 3층 (삼각형 3개, 위로 갈수록 작게)\nwidths = [200, 160, 120]\nheights = [110, 100, 90]\nys = [-110, -40, 30]\nt.pencolor("#2f9e44")\nt.fillcolor("#51cf66")\nfor i in range(3):\n    half = widths[i] / 2\n    t.penup()\n    t.goto(-half, ys[i])\n    t.pendown()\n    t.begin_fill()\n    t.goto(0, ys[i] + heights[i])\n    t.goto(half, ys[i])\n    t.goto(-half, ys[i])\n    t.end_fill()\n\n# 인사말\nt.penup()\nt.goto(0, -215)\nt.pencolor("#495057")\nt.write("메리 크리스마스", align="center", font=("Arial", 16, "bold"))' }
    ]
  }
];
