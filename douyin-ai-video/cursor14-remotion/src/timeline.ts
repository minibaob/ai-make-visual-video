export const FPS = 30;

export const TOTAL_FRAMES = 834;

export const LINES = [
  {
    "id": "seg01",
    "text": "Cursor 改名了",
    "scene": "result",
    "start": 8,
    "end": 68
  },
  {
    "id": "seg02",
    "text": "现在叫 Grok Build",
    "scene": "result",
    "start": 76,
    "end": 137
  },
  {
    "id": "seg03",
    "text": "二十美元变八美元",
    "scene": "result",
    "start": 145,
    "end": 213
  },
  {
    "id": "seg04",
    "text": "免费版，零元就能用",
    "scene": "price",
    "start": 233,
    "end": 309
  },
  {
    "id": "seg05",
    "text": "Plus 八美元，每月",
    "scene": "price",
    "start": 317,
    "end": 389
  },
  {
    "id": "seg06",
    "text": "老用户，原价能保留",
    "scene": "price",
    "start": 397,
    "end": 473
  },
  {
    "id": "seg07",
    "text": "免费版，用自家模型",
    "scene": "note",
    "start": 493,
    "end": 570
  },
  {
    "id": "seg08",
    "text": "Claude 要另外花钱",
    "scene": "note",
    "start": 578,
    "end": 643
  },
  {
    "id": "seg09",
    "text": "先下免费版，试试看",
    "scene": "ending",
    "start": 663,
    "end": 741
  },
  {
    "id": "seg10",
    "text": "下期见，继续上车",
    "scene": "ending",
    "start": 749,
    "end": 822
  }
];

export const SCENES = [
  {
    "id": "result",
    "kind": "result",
    "title": "改名",
    "num": 1,
    "start": 0,
    "end": 225
  },
  {
    "id": "price",
    "kind": "price",
    "title": "价格",
    "num": 2,
    "start": 225,
    "end": 485
  },
  {
    "id": "note",
    "kind": "note",
    "title": "注意",
    "num": 3,
    "start": 485,
    "end": 655
  },
  {
    "id": "ending",
    "kind": "ending",
    "title": "收尾",
    "num": 4,
    "start": 655,
    "end": 834
  }
];
