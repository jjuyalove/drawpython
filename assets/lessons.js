/* ===== 수업 자료(레슨) 정의 =====
   각 도구(tool)는 코드 뼈대(code), 정답(solution), 그리고 미션 체크(steps)를 가집니다.
   steps[].test 는 '주석을 뺀 코드'에 적용되는 정규식 문자열입니다.
*/

/* ===== 왼쪽 설명에 그리는 print() 안내 (빈 에디터 탭) =====
   items[].ex 는 화면에 보여 줄 예시 코드, out 은 실행하면 콘솔에 나오는 결과입니다. */
window.PRINT_GUIDE = {
  emoji: '🖨',
  title: 'print() 이렇게 써요',
  sub: '빈 에디터',
  intro: 'print()는 괄호 안의 값을 아래 콘솔 창에 보여 주는 함수예요. “무엇을 보여 줄까?”를 괄호 안에 적으면 돼요.',
  items: [
    {
      emoji: '✍️', t: '글자 그대로 찍기',
      d: '따옴표 안의 글자를 그대로 보여 줘요. 큰따옴표 " " 와 작은따옴표 \' \' 는 똑같아요.',
      ex: 'print("Hello Python")',
      out: 'Hello Python'
    },
    {
      emoji: '🔢', t: '덧셈·곱셈 계산해서 찍기',
      d: '숫자는 따옴표 없이 적어요. 파이썬이 먼저 계산하고 결과를 보여 줘요. ( + − * / )',
      ex: 'print(10 + 20)\nprint(3 * 5)',
      out: '30\n15'
    },
    {
      emoji: '📦', t: '변수에 담아서 찍기',
      d: 'name = "민준" 처럼 값을 이름표에 담아 두고 print(name) 으로 꺼내요. 쉼표로 이어 쓰면 사이에 띄어쓰기 한 칸이 들어가요.',
      ex: 'name = "민준"\nprint("안녕,", name)',
      out: '안녕, 민준'
    },
    {
      emoji: '🔒', t: '상수(변하지 않는 값) 찍기',
      d: '한 번 정하면 바꾸지 않는 값은 이름을 대문자로 써요. (예: PI = 3.14)'
        + ' 변수처럼 print() 로 그대로 찍을 수 있어요.',
      ex: 'PI = 3.14\nprint(PI)',
      out: '3.14'
    },
    {
      emoji: '➕', t: '쉼표로 여러 개 한 번에',
      d: '글자와 계산 결과를 쉼표로 이어 적으면 한 줄에 같이 나와요.',
      ex: 'print("결과:", 10 + 20)',
      out: '결과: 30'
    },
    {
      emoji: '🔗', t: '글자끼리 붙이기',
      d: '+ 로 글자를 이으면 띄어쓰기 없이 딱 붙어 나와요. (쉼표와 다른 점!)',
      ex: 'print("Hello" + "Python")',
      out: 'HelloPython'
    },
    {
      emoji: '🧮', t: '글자와 계산 결과 함께 찍기',
      d: '앞은 글자, 뒤는 계산! 쉼표로 나눠 적으면 계산 결과까지 같이 나와요.',
      ex: 'print("3 x 5 =", 3 * 5)',
      out: '3 x 5 = 15'
    }
  ],
  foot: '💡 예시를 보고 직접 쳐 보세요. 손으로 친 코드는 기억에 더 오래 남아요. 다 쳤으면 [▶ 실행]!'
};

/* ===== 왼쪽 설명에 그리는 터틀 안내 (빈 에디터 탭, print() 아래) ===== */
window.TURTLE_GUIDE = {
  emoji: '🐢',
  title: '터틀(turtle) 이렇게 시작해요',
  intro: '터틀은 거북이가 걸어 다니며 그림을 그리는 기능이에요. 오른쪽 실행창에 그려집니다. “불러오기 → 거북이 만들기 → 명령” 순서만 기억하세요!',
  items: [
    {
      emoji: '📥', t: '거북이 기능 불러오기',
      d: '파이썬에 들어 있는 turtle 기능을 처음에 한 번 불러와요. import 는 맨 윗줄에 한 번만!',
      ex: 'import turtle'
    },
    {
      emoji: '🐣', t: '내 거북이 한 마리 만들기',
      d: 'turtle.Turtle() 로 거북이를 한 마리 만들고 이름을 t 라고 붙여요. 그다음부터는 t. 뒤에 명령을 붙여요.',
      ex: 't = turtle.Turtle()'
    },
    {
      emoji: '➡️', t: '앞으로 가기',
      d: '지금 보는 방향으로 그만큼 걸어가며 선을 그려요. 숫자가 클수록 길게 가요.',
      ex: 't.forward(100)'
    },
    {
      emoji: '⤵️', t: '돌기 (오른쪽 / 왼쪽)',
      d: '제자리에서 90도씩 돌아요. forward 와 번갈아 쓰면 사각형이 돼요.',
      ex: 't.right(90)\nt.left(90)'
    },
    {
      emoji: '⭕', t: '원 그리기',
      d: '지금 있는 자리에서 동그라미를 그려요. 숫자는 반지름(크기)이에요.',
      ex: 't.circle(50)'
    },
    {
      emoji: '🎨', t: '색 바꾸기',
      d: '선 색을 바꿔요. red, gold 처럼 색 이름이나 "#ff6b6b" 코드를 써도 돼요. (왼쪽 아래 색상 팔레트를 누르면 색 코드를 복사할 수 있어요)',
      ex: 't.color("red")'
    },
    {
      emoji: '▶️', t: '한 번에 쳐 보기 (시작 코드)',
      d: '위 내용을 순서대로 이어 붙인 시작 코드예요. 빈 에디터에 한 줄씩 직접 쳐 넣고 실행하면 거북이가 ㄴ자로 걷고 원을 그려요.',
      ex: 'import turtle\n\nt = turtle.Turtle()\nt.shape("turtle")\nt.color("red")\n\nt.forward(100)\nt.right(90)\nt.forward(100)\nt.circle(50)'
    }
  ],
  foot: '💡 거북이 명령이 더 궁금하면 위 [📖 명령어 사전]을 눌러 보세요.'
};

window.LESSONS = [
  /* ─────────────────────────── 빈 에디터 (print 연습) ─────────────────────────── */
  {
    id: 'free',
    badge: '📝',
    name: '빈 에디터',
    sub: 'print() · 터틀',
    stage: 0,
    guide: 'print',
    intro: '아무것도 없는 종이예요. 왼쪽 예시를 보고 직접 쳐서 print()로 글자를 찍고, 터틀로 그림도 그려 보세요.',
    tools: [
      {
        id: 'free-empty',
        emoji: '📝',
        name: '빈 에디터',
        sub: '아무것도 없이 시작',
        file: 'my_code.py',
        tip: '빈 종이예요. print("Hello Python") 이나 import turtle 를 직접 쳐 보고 [▶ 실행]을 눌러 보세요.',
        code: '',
        solution: '',
        steps: []
      }
    ]
  },

  /* ─────────────────────────── 1단계 · 도형 마스터 ─────────────────────────── */
  {
    id: 's1',
    badge: '1',
    name: '도형 마스터',
    sub: '원·사각형·삼각형·별·다각형',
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
t.speed(4)

# ① 펜 굵기를 4로 정해 보세요


# ② 펜 색을 "tomato"로 바꿔 보세요


# ③ 반지름이 80인 원을 그려 보세요

`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(4)

t.pensize(4)
t.color("tomato")
t.circle(80)
`,
        steps: [
          { text: '펜 굵기를 4로 정했나요?', easy: '펜 굵기 정하기', blank: -1, cmd: 't.pensize(4)', at: '① 펜 굵기', why: 't.pensize(4) → 펜(선) 굵기를 4로! 숫자가 클수록 선이 두꺼워요.', test: 'pensize\\s*\\(\\s*4\\s*\\)' },
          { text: '펜 색을 tomato로 바꿨나요?', easy: '펜 색 바꾸기', blank: -1, cmd: 't.color("tomato")', at: '② 펜 색을', why: 't.color("tomato") → 선 색을 토마토색으로 바꿔요. "red", "gold" 처럼 색 이름을 써요.', test: 'color\\s*\\(\\s*["\'](?:tomato|#ff6347)["\']' },
          { text: '반지름 80짜리 원을 그렸나요?', easy: '동그라미 그리기', blank: -1, cmd: 't.circle(80)', at: '③ 반지름이', why: 't.circle(80) → 반지름이 80인 원을 그려요. 숫자가 클수록 큰 원이 돼요.', test: 'circle\\s*\\(\\s*80\\s*\\)' }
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
t.speed(4)

# ① 펜 색을 "steelblue"로 바꿔 보세요


# ② 정사각형은 앞으로 150 · 왼쪽으로 90도를 4번 반복해요
for i in range(____):
    t.forward(____)
    t.left(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(4)

t.color("steelblue")
for i in range(4):
    t.forward(150)
    t.left(90)
`,
        steps: [
          { text: '펜 색을 steelblue로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("steelblue")', at: '① 펜 색을', why: 't.color("steelblue") → 선 색을 파란빛 강철색으로 바꿔요.', test: 'color\\s*\\(\\s*["\'](?:steelblue|#4682b4)["\']' },
          { text: '4번 반복했나요?', easy: '4번 반복하기', blank: 0, loop: '4번', loopHead: true, cmd: 'for i in range(4):', why: 'for i in range(4): → 같은 일을 4번 반복해요. i는 0, 1, 2, 3 이 돼요.', test: 'range\\s*\\(\\s*4\\s*\\)' },
          { text: '한 변을 150만큼 그었나요?', easy: '앞으로 150 걷기', blank: 1, loop: '4번', cmd: 't.forward(150)', why: 't.forward(150) → 지금 보는 방향으로 150만큼 걸어가며 선을 그어요.', test: 'forward\\s*\\(\\s*150\\s*\\)' },
          { text: '90도씩 꺾었나요?', easy: '왼쪽으로 꺾기', blank: 2, loop: '4번', cmd: 't.left(90)', why: 't.left(90) → 왼쪽으로 90도 돌아요. 90 × 4 = 360도라서 네모가 딱 닫혀요.', test: '(?:left|right)\\s*\\(\\s*90\\s*\\)' }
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
t.speed(4)

# ① 펜 색을 "seagreen"으로 바꿔 보세요


# ② 앞으로 180 · 왼쪽으로 120도를 3번 반복해요
for i in range(____):
    t.forward(____)
    t.left(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(4)

t.color("seagreen")
for i in range(3):
    t.forward(180)
    t.left(120)
`,
        steps: [
          { text: '펜 색을 seagreen으로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("seagreen")', at: '① 펜 색을', why: 't.color("seagreen") → 선 색을 초록빛 바다색으로 바꿔요.', test: 'color\\s*\\(\\s*["\'](?:seagreen|#2e8b57)["\']' },
          { text: '3번 반복했나요?', easy: '3번 반복하기', blank: 0, loop: '3번', loopHead: true, cmd: 'for i in range(3):', why: 'for i in range(3): → 같은 일을 3번 반복해요. i는 0, 1, 2 가 돼요.', test: 'range\\s*\\(\\s*3\\s*\\)' },
          { text: '한 변을 180만큼 그었나요?', easy: '앞으로 180 걷기', blank: 1, loop: '3번', cmd: 't.forward(180)', why: 't.forward(180) → 한 변을 180만큼 길게 그어요.', test: 'forward\\s*\\(\\s*180\\s*\\)' },
          { text: '120도씩 꺾었나요?', easy: '왼쪽으로 꺾기', blank: 2, loop: '3번', cmd: 't.left(120)', why: 't.left(120) → 120 × 3 = 360도! 삼각형은 120도씩 꺾어요.', test: '(?:left|right)\\s*\\(\\s*120\\s*\\)' }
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
t.speed(4)

# ① 펜 색을 "gold"로 바꿔 보세요


# ② 앞으로 160 · 오른쪽으로 144도를 5번 반복해요
for i in range(____):
    t.forward(____)
    t.right(____)
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(4)

t.color("gold")
for i in range(5):
    t.forward(160)
    t.right(144)
`,
        steps: [
          { text: '펜 색을 gold로 바꿨나요?', easy: '색 바꾸기', blank: -1, cmd: 't.color("gold")', at: '① 펜 색을', why: 't.color("gold") → 선 색을 금색으로 바꿔요.', test: 'color\\s*\\(\\s*["\'](?:gold|#ffd700)["\']' },
          { text: '5번 반복했나요?', easy: '5번 반복하기', blank: 0, loop: '5번', loopHead: true, cmd: 'for i in range(5):', why: 'for i in range(5): → 같은 일을 5번 반복해요. 별은 5개의 꼭짓점이 필요해요.', test: 'range\\s*\\(\\s*5\\s*\\)' },
          { text: '한 변을 160만큼 그었나요?', easy: '앞으로 160 걷기', blank: 1, loop: '5번', cmd: 't.forward(160)', why: 't.forward(160) → 별의 긴 선을 160만큼 그어요.', test: 'forward\\s*\\(\\s*160\\s*\\)' },
          { text: '144도씩 꺾었나요?', easy: '오른쪽으로 꺾기', blank: 2, loop: '5번', cmd: 't.right(144)', why: 't.right(144) → 별은 오른쪽으로 144도씩 꺾어요. 144 × 5 = 720도!', test: '(?:left|right)\\s*\\(\\s*144\\s*\\)' }
        ]
      },
      {
        id: 's1-polygon',
        emoji: '🔷',
        name: '다각형 만들기',
        sub: 'input()으로 각 개수',
        file: '다각형그리기.py',
        tip: '몇 각형인지 input()으로 물어보고 그 수만큼 반복해 그려요. 한 바퀴 360도를 꼭짓점 수로 나누면 한 번에 돌 각도가 나와요!',
        code:
`import turtle

t = turtle.Turtle()
t.speed(4)
t.pensize(3)
t.color("steelblue")

# ✏️ 몇 각형을 그릴지 직접 입력받아요 (실행하면 입력창이 떠요)
n = int(input("몇 각형을 그릴까요? (예: 5) "))

# 한 바퀴는 360도! 꼭짓점 수(n)로 나누면 한 번에 돌 각도가 나와요
angle = 360 / n

# n번 반복: 한 변 긋기 → angle 만큼 돌기
for i in range(____):
    t.forward(____)      # 한 변의 길이 (예: 120)
    t.left(angle)        # 360 / n 도씩 돌기

print(n, "각형 완성!")   # 콘솔 창에 몇 각형인지 보여 줘요
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(4)
t.pensize(3)
t.color("steelblue")

n = int(input("몇 각형을 그릴까요? (예: 5) "))

angle = 360 / n

for i in range(n):
    t.forward(120)
    t.left(angle)

print(n, "각형 완성!")
`,
        steps: [
          { text: '몇 각형인지 input()으로 입력받았나요?', easy: 'input()으로 입력받기', blank: -1, cmd: 'n = int(input("몇 각형? "))', at: '몇 각형을 그릴지 직접 입력', why: 'input() → 실행할 때 입력창이 떠서 값을 받아요. int(...)는 글자를 숫자로 바꿔요.', test: 'int\\s*\\(\\s*input\\s*\\(' },
          { text: 'n번 반복했나요?', easy: 'n번 반복하기', blank: 0, loop: 'n번', loopHead: true, cmd: 'for i in range(n):', why: 'for i in range(n): → 내가 입력한 n번 만큼 반복해요. 5를 넣으면 5번!', test: 'range\\s*\\(\\s*n\\s*\\)' },
          { text: '한 변을 그었나요?', easy: '한 변 긋기', blank: 1, loop: 'n번', cmd: 't.forward(120)', why: 't.forward(120) → 한 변을 120만큼 그어요.', test: 'forward\\s*\\(\\s*\\d+\\s*\\)' },
          { text: '360 / n 도씩 돌았나요?', easy: '360/n 도 돌기', loop: 'n번', cmd: 't.left(angle)', why: 'angle = 360 / n → 한 바퀴 360도를 꼭짓점 수로 똑같이 나눈 각도예요.', test: 'left\\s*\\(\\s*angle\\s*\\)' }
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

# i는 0,1,2,3,4,5 로 바뀌어요 → 꽃잎 6장!
for i in range(____):
    t.color(colors[____])   # i번째 색 꺼내기
    t.circle(____)          # 꽃잎 크기
    t.right(____)           # 조금씩 돌기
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
          { text: '6번 반복했나요?', easy: '6번 반복하기', loop: '6번', loopHead: true, cmd: 'for i in range(6):', why: 'for i in range(6): → 꽃잎 6장을 만들기 위해 6번 반복해요. i는 0,1,2,3,4,5 가 돼요.', test: 'range\\s*\\(\\s*6\\s*\\)' },
          { text: '색 목록에서 색을 꺼냈나요?', easy: '색 골라 쓰기', loop: '6번', cmd: 't.color(colors[i])', why: 'colors[i] → 색 목록에서 i번째 색을 꺼내요. i가 0이면 red, 1이면 orange!', test: 'colors\\s*\\[\\s*i\\s*\\]' },
          { text: '반지름 90 원을 그렸나요?', easy: '꽃잎 그리기', loop: '6번', cmd: 't.circle(90)', why: 't.circle(90) → 반지름 90짜리 꽃잎(원)을 그려요.', test: 'circle\\s*\\(\\s*90\\s*\\)' },
          { text: '한 번에 60도씩 돌았나요?', easy: '60도 돌기', loop: '6번', cmd: 't.right(60)', why: 't.right(60) → 60 × 6 = 360도! 6번 돌면 꽃잎이 딱 한 바퀴 돌아가요.', test: '(?:left|right)\\s*\\(\\s*60\\s*\\)' }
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

# i % 6 → i를 6으로 나눈 나머지! 0,1,2,3,4,5,0,1… 이렇게 6가지 색이 돌아가요
for i in range(____):
    t.color(colors[i % 6])
    t.forward(i * ____)   # i가 커질수록 선이 점점 길어져요
    t.left(90)            # 네 번 꺾으면 다시 같은 방향!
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
          { text: '24번 반복했나요?', easy: '24번 반복하기', blank: 0, loop: '24번', loopHead: true, cmd: 'for i in range(24):', why: 'for i in range(24): → 네모를 24번 그어 나선 미로를 만들어요.', test: 'range\\s*\\(\\s*24\\s*\\)' },
          { text: '한 변이 점점 길어지나요? (i * 12)', easy: '점점 길게 긋기', blank: 1, loop: '24번', cmd: 't.forward(i * 12)', why: 't.forward(i * 12) → i가 커질수록 선이 길어져요: 0, 12, 24, 36 … 나선 모양의 비밀!', test: 'forward\\s*\\(\\s*i\\s*\\*\\s*12\\s*\\)' },
          { text: '90도씩 꺾었나요?', easy: '90도 꺾기', blank: -1, loop: '24번', cmd: 't.left(90)', why: 't.left(90) → 90도씩 꺾어요. 네 번 꺾으면 360도라서 다시 같은 방향이 돼요.', test: '(?:left|right)\\s*\\(\\s*90\\s*\\)' }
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

# i % 6 → i를 6으로 나눈 나머지! 0~5가 반복되면서 6가지 색이 돌아가요
for i in range(____):
    t.color(colors[i % 6])
    t.circle(____)     # 원의 크기
    t.right(____)      # 조금씩 돌리면 원이 겹치며 꽃무늬가 돼요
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
          { text: '36번 반복했나요?', easy: '36번 반복하기', blank: 0, loop: '36번', loopHead: true, cmd: 'for i in range(36):', why: 'for i in range(36): → 원을 36번 그려 꽃무늬를 만들어요.', test: 'range\\s*\\(\\s*36\\s*\\)' },
          { text: '색을 돌려 가며 썼나요?', easy: '색 돌려 쓰기', loop: '36번', cmd: 't.color(colors[i % 6])', why: 'colors[i % 6] → i를 6으로 나눈 나머지! 0,1,2,3,4,5,0,1… 이렇게 6가지 색이 돌아가요.', test: 'colors\\s*\\[\\s*i\\s*%\\s*6\\s*\\]' },
          { text: '반지름 100 원을 그렸나요?', easy: '꽃잎 원 그리기', blank: 1, loop: '36번', cmd: 't.circle(100)', why: 't.circle(100) → 반지름 100씩 큰 원을 그려요.', test: 'circle\\s*\\(\\s*100\\s*\\)' },
          { text: '한 번에 10도씩 돌았나요?', easy: '10도씩 돌기', blank: 2, loop: '36번', cmd: 't.right(10)', why: 't.right(10) → 10도씩 조금씩 돌려요. 10 × 36 = 360도라서 꽃무늬가 딱 맞아요.', test: '(?:left|right)\\s*\\(\\s*10\\s*\\)' }
        ]
      }
    ]
  },

  /* ─────────────────────────── 3단계 · 나만의 명함 만들기 ─────────────────────────── */
  {
    id: 's3',
    badge: '3',
    name: '나만의 명함 만들기',
    sub: '최종 미션',
    stage: 3,
    intro: '테두리 → 회사명 → 스피로그래프 → 닉네임 → 학교-반번호이름 순서로 나만의 명함을 완성해요. # ✏️ 표시가 있는 줄만 바꾸면 내 명함이 돼요!',
    tools: [
      {
        id: 's3-card',
        emoji: '🎴',
        name: '나만의 명함 만들기',
        sub: '5단계 완성',
        file: '나만의명함.py',
        tip: '카드는 위에서부터 차례대로 만들어요. write()는 글자를, for + circle()은 가운데 스피로그래프를 담당해요. # ✏️ 표시 줄을 내 정보로 바꿔 보세요!',
        code:
`import turtle

# 🎴 나만의 명함 만들기
# ✏️ 표시가 있는 줄만 바꾸면 내 명함이 완성돼요!
t = turtle.Turtle()
t.speed(0)
t.hideturtle()

# ══════ 1단계 · 카드 테두리 ══════
# ✏️ 색상 수정: 테두리 색 / 카드 배경 색
frame_color = "#d4af37"   # ✏️ 테두리 색 (금색)
bg_color = "#1b1b2f"      # ✏️ 카드 배경 색 (밤하늘)

t.penup()
t.goto(-170, -240)
t.pendown()
t.pensize(6)
t.pencolor(frame_color)
t.fillcolor(bg_color)
t.begin_fill()
for i in range(2):
    t.forward(340)
    t.left(90)
    t.forward(480)
    t.left(90)
t.end_fill()

# ══════ 2단계 · 회사명 ══════
t.penup()
t.goto(0, 165)
t.color("#f2d98d")
t.write("AI COMPANY", align="center", font=("Arial", 24, "bold"))   # ✏️ 회사명 수정

# ══════ 3단계 · 가운데 스피로그래프 (2단계에서 배운 그 도형!) ══════
# ✏️ 색상 수정: 스피로그래프 3가지 색
colors = ["#ffd43b", "#ff8787", "#f2d98d"]

t.penup()
t.goto(0, 0)
t.pendown()
t.pensize(2)

# for 문은 준비해 뒀어요. 안쪽을 직접 채워 보세요!
# 힌트: ① t.color(colors[i % 3])  ② t.circle(30)  ③ t.right(10)
for i in range(36):
    pass   # ✏️ 이 줄을 지우고 위 3줄을 채워요

# ══════ 4단계 · 닉네임 ══════
t.penup()
t.goto(0, -95)
t.color("white")
t.write("달빛여우", align="center", font=("Arial", 22, "bold"))   # ✏️ 닉네임 수정

# ══════ 5단계 · 학교-반번호이름 ══════
t.goto(0, -205)
t.color("#9aa4c7")
t.write("왕선중-1-3-이름", align="center", font=("Arial", 15, "normal"))   # ✏️ 학교·반·이름 수정
`,
        solution:
`import turtle

t = turtle.Turtle()
t.speed(0)
t.hideturtle()

# ══════ 1단계 · 카드 테두리 ══════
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

# ══════ 2단계 · 회사명 ══════
t.penup()
t.goto(0, 165)
t.color("#f2d98d")
t.write("AI COMPANY", align="center", font=("Arial", 24, "bold"))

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
t.write("왕선중-1-3-이름", align="center", font=("Arial", 15, "normal"))
`,
        /* 카드 도구는 단계(섹션)별로 체크해요 */
        sectioned: true,
        steps: [
          { text: '1단계 · 카드 테두리 액자가 있나요?', easy: '금색 액자 그리기', cmd: 't.forward(340) · t.left(90)', section: 1, test: 'begin_fill[\\s\\S]*end_fill' },
          { text: '2단계 · 위쪽에 회사명을 넣었나요? (AI COMPANY)', easy: '회사명 쓰기', cmd: 't.write("AI COMPANY", align="center", font=("Arial", 24, "bold"))', section: 2, test: 'write\\s*\\(\\s*"[^"_\\s][^"]*"' },
          { text: '3단계 · 가운데 스피로그래프를 그렸나요?', easy: '스피로그래프 그리기', cmd: 't.color(colors[i % 3]) · t.circle(30) · t.right(10)', section: 3, test: 'range\\s*\\(\\s*36\\s*\\)[\\s\\S]*circle\\s*\\(' },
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
    emoji: '🖨', name: 'print() 출력',
    items: [
      { t: '글자 찍기', d: '따옴표 안의 글자를 그대로 콘솔 창에 보여 줘요. 큰따옴표와 작은따옴표 모두 OK!', ex: 'print("Hello Python")' },
      { t: '계산 결과 찍기', d: '숫자는 따옴표 없이! 파이썬이 먼저 계산한 뒤 결과를 보여 줘요.', ex: 'print(10 + 20)\nprint(3 * 5)' },
      { t: '변수·상수 찍기', d: '값을 이름표에 담아 두고 꺼내 찍어요. 변하지 않는 값은 이름을 대문자로 써요.', ex: 'name = "민준"\nPI = 3.14\nprint("안녕,", name)\nprint(PI)' },
      { t: '여러 개 한 번에 (쉼표)', d: '쉼표로 이어 적으면 사이에 띄어쓰기 한 칸이 들어가요.', ex: 'print("결과:", 10 + 20)' },
      { t: '글자 이어 붙이기 (+)', d: '+ 로 이으면 띄어쓰기 없이 딱 붙어 나와요. (숫자끼리는 덧셈!)', ex: 'print("Hello" + "Python")' },
      { t: '줄 바꿔 찍기', d: '문자열 안에 \\n 을 넣으면 그 자리에서 줄이 바뀌어요.', ex: 'print("첫째 줄\\n둘째 줄")' }
    ]
  },
  {
    emoji: '🐢', name: '터틀 기본 구성(시작)',
    items: [
      { t: '거북이 불러오기', d: '파이썬에 들어 있는 turtle 기능을 불러와요. 코드 맨 첫 줄에 한 번만 적어요.', ex: 'import turtle' },
      { t: '내 거북이 만들기', d: '거북이 한 마리를 만들고 이름을 t 로 붙여요. 다음부터는 t. 뒤에 명령을 적어요.', ex: 't = turtle.Turtle()' },
      { t: '거북이 모양 바꾸기', d: '기본 화살표 대신 귀여운 거북이 모양으로 바꿔요. (arrow, turtle, circle, square 등)', ex: 't.shape("turtle")' },
      { t: '그리는 속도 정하기', d: '1은 느림 → 10은 빠름, 0은 가장 빠름(애니메이션 없이 팍!).', ex: 't.speed(5)' },
      { t: '펜 굵기·색 한 번에', d: '선 굵기와 색을 같이 정해 두면 그림이 훨씬 예뻐요.', ex: 't.pensize(3)\nt.color("tomato")' },
      { t: '🐢 시작 코드 기본 틀 (통째로 복사)', d: '이 5줄이 모든 터틀 그림의 출발점! 복사해서 아래에 원하는 명령을 이어 써 보세요.', ex: 'import turtle\n\nt = turtle.Turtle()\nt.shape("turtle")\nt.speed(5)\n\nt.forward(100)\nt.right(90)\nt.forward(100)' }
    ]
  },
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
      { t: '크기·굵기·정렬 한 번에', d: 'font=("폰트", 크기, 굵기) · align=정렬. 크기는 숫자를 키우면 커지고, 굵기는 "bold"(굵게) 또는 "normal"(보통).', ex: 't.write("나만의 명함", align="center", font=("맑은 고딕", 18, "bold"))' },
      { t: '글자 크기 비교', d: '12는 작게, 30은 아주 크게. 필요한 숫자를 골라 쓰세요.', ex: 't.write("작은 글자", font=("Arial", 12, "normal"))\nt.penup()\nt.goto(0, -60)\nt.pendown()\nt.write("큰 글자", font=("Arial", 30, "bold"))' },
      { t: '굵게 / 보통', d: '"bold"는 굵게, "normal"은 보통 두께예요.', ex: 't.write("굵은 글자", font=("Arial", 20, "bold"))\nt.penup()\nt.goto(0, -50)\nt.pendown()\nt.write("보통 글자", font=("Arial", 20, "normal"))' },
      { t: '정렬 3가지', d: 'left는 왼쪽, center는 가운데, right는 오른쪽 기준으로 글자가 놓여요.', ex: 't.write("왼쪽", align="left")\nt.write("가운데", align="center")\nt.write("오른쪽", align="right")' },
      { t: '글자 색 바꾸기', d: 't.color()로 색을 바꾼 다음 write()를 쓰면 글자에도 그 색이 입혀져요.', ex: 't.color("white")\nt.write("하얀 글자", align="center", font=("Arial", 20, "bold"))' },
      { t: '두 줄로 쓰기', d: '문자열 안에서 \\n 을 넣으면 줄이 바뀌어요.', ex: 't.write("첫째 줄\\n둘째 줄", align="center", font=("Arial", 16, "normal"))' }
    ]
  },
  {
    emoji: '⌨️', name: '입력받기(input)',
    items: [
      { t: '값 입력받기', d: 'input()을 쓰면 실행할 때 입력창이 떠요. 괄호 안 글자는 입력창에 보이는 질문이에요.', ex: 'name = input("이름을 입력하세요: ")\nprint("안녕,", name)' },
      { t: '숫자로 입력받기', d: 'input()은 항상 글자로 받아요. 숫자 계산을 하려면 int()로 감싸 주세요.', ex: 'n = int(input("몇 각형을 그릴까요? "))\nprint(n, "각형")' },
      { t: '입력받은 수만큼 반복', d: '입력받은 n을 range()에 넣으면 그 수만큼 반복해요.', ex: 'n = int(input("몇 번? "))\nfor i in range(n):\n    print(i)' }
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
