#!/usr/bin/env python3
"""守鐘人：素材打包工具

遊戲圖片依「類別」打成少數幾個素材包，放在 assets/ 底下：
  assets/art/characters.pack   人物頭像與全身立繪（p_*、body_*）
  assets/art/monsters.pack     一般怪物與首領（m_*，迷思怪以外）
  assets/art/myths.pack        30 隻迷思怪（m_m*）
  assets/art/spirits.pack      30 隻知識精靈（s_*）
  assets/art/items.pack        47 種物品與裝備（i_*）
  assets/story/prologue.pack   序章逐句分鏡
  assets/story/chapter1~5.pack 第一～五章逐句分鏡（第四章含博物館場景）
  assets/story/epilogue.pack   尾聲逐句分鏡
  assets/manifest.json         每一包裡每張圖的位置與尺寸（遊戲靠它切圖）

用法：
  python3 tools/pack.py unpack   把素材包拆回 content/ 底下的單張 .webp（要改圖時用）
  python3 tools/pack.py pack     把 content/ 底下的單張圖重新打包（改完圖後執行）

content/ 的資料夾結構：
  content/art/<名稱>.webp     例：content/art/p_me.webp、content/art/i_almanac.webp
  content/sb/<名稱>.webp      例：content/sb/c1_01.webp
  content/cine/<名稱>.webp    例：content/cine/s10.webp
"""
import hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'assets')
CONTENT = os.path.join(ROOT, 'content')
MANIFEST = os.path.join(ASSETS, 'manifest.json')

# 類別規則：(素材包代號, 檔名, 這張圖屬不屬於這一包)
RULES = [
    ('art/characters', 'assets/art/characters.pack', lambda k: re.match(r'art/(p|body)_', k)),
    ('art/myths', 'assets/art/myths.pack', lambda k: re.match(r'art/m_m\d', k)),
    ('art/monsters', 'assets/art/monsters.pack', lambda k: k.startswith('art/m_')),
    ('art/spirits', 'assets/art/spirits.pack', lambda k: k.startswith('art/s_')),
    ('art/items', 'assets/art/items.pack', lambda k: k.startswith('art/i_')),
    ('story/prologue', 'assets/story/prologue.pack', lambda k: k.startswith('sb/pro_')),
    ('story/epilogue', 'assets/story/epilogue.pack', lambda k: k.startswith('sb/epi_')),
] + [
    (f'story/chapter{n}', f'assets/story/chapter{n}.pack',
     (lambda n: lambda k: k.startswith(f'sb/c{n}_') or (n == 4 and k == 'cine/s10'))(n))
    for n in range(1, 6)
]


def webp_size(b):
    """讀 webp 的寬高（不需要額外套件）。"""
    if b[12:16] == b'VP8X':
        return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
    if b[12:16] == b'VP8L':
        v = int.from_bytes(b[21:25], 'little')
        return (v & 0x3FFF) + 1, ((v >> 14) & 0x3FFF) + 1
    if b[12:16] == b'VP8 ':
        return int.from_bytes(b[26:28], 'little') & 0x3FFF, int.from_bytes(b[28:30], 'little') & 0x3FFF
    raise ValueError('不是 webp')


def pack(src=CONTENT):
    files = {}
    for d in ('art', 'sb', 'cine'):
        p = os.path.join(src, d)
        if not os.path.isdir(p):
            continue
        for f in sorted(os.listdir(p)):
            if f.endswith('.webp'):
                files[f'{d}/{f[:-5]}'] = os.path.join(p, f)
    used, packs, h = set(), {}, hashlib.sha1()
    for pid, fn, rule in RULES:
        keys = [k for k in files if k not in used and rule(k)]
        if not keys:
            continue
        os.makedirs(os.path.dirname(os.path.join(ROOT, fn)), exist_ok=True)
        idx, off = {}, 0
        with open(os.path.join(ROOT, fn), 'wb') as out:
            for k in keys:
                b = open(files[k], 'rb').read()
                w, ht = webp_size(b)
                idx[k] = [off, len(b), w, ht]
                out.write(b)
                h.update(b)
                off += len(b)
        used.update(keys)
        packs[pid] = {'f': fn, 'z': off, 'n': idx}
        print(f'{fn:34s} {len(keys):4d} 張  {off / 1e6:6.2f} MB')
    left = sorted(set(files) - used)
    if left:
        print('⚠ 沒有歸類、不會打包的圖：', ', '.join(left))
    json.dump({'v': h.hexdigest()[:10], 'packs': packs}, open(MANIFEST, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('已寫入 assets/manifest.json')


def unpack(dst=CONTENT):
    man = json.load(open(MANIFEST))
    n = 0
    for pk in man['packs'].values():
        data = open(os.path.join(ROOT, pk['f']), 'rb').read()
        for k, (off, ln, w, h) in pk['n'].items():
            p = os.path.join(dst, k + '.webp')
            os.makedirs(os.path.dirname(p), exist_ok=True)
            open(p, 'wb').write(data[off:off + ln])
            n += 1
    print(f'已拆出 {n} 張圖到 {os.path.relpath(dst, ROOT)}/')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'pack':
        pack(sys.argv[2] if len(sys.argv) > 2 else CONTENT)
    elif cmd == 'unpack':
        unpack(sys.argv[2] if len(sys.argv) > 2 else CONTENT)
    else:
        print(__doc__)
