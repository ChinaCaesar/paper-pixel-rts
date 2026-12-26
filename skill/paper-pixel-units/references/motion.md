# 动作与特效

## 内置动作

移动、拆层、组装、开火、受击、摧毁对所有单位通用，由 `kind`、`weapon`、`motion`、`pop` 决定表现，不用写代码。

## 打击感的取舍

- **先蓄后放**：大动作前停 0.2～0.4 秒，再突然释放。
- **只闪被打中的物体**，2～3 帧，不要全屏闪白。
- **开火要后坐，命中要震屏**；平时不震，震动才有分量。
- **爆炸分阶段**：白闪 → 火球 → 碎片 → 黑烟 → 残骸燃烧。
- 重的东西慢启动、慢停下；一个镜头只有一个主角动作。

## 自定义动作

在 `unit.json` 写 `"script": "motion.js"`，文件放在单位目录。展示页会自动多出按钮，也会加入「演示」。

```js
export default {
  actions: {
    deploy: {
      label: "展开",
      duration: 3,      // 秒
      hold: true,       // 结束后保持姿态；不写则自动复位
      run(unit, t, dt, fx) {
        // 每帧调用，t 从 0 到 1
      },
    },
  },
};
```

`unit.part("crane")` 取得部件。`mounts` 装了多处时，第二个起名为 `duct-2`、`duct-3`。每个部件可以改：

- `offset`：位移 `.set(x, y, z)`
- `rot`：旋转 `.set(x, y, z)`，弧度
- `layer`：逐层变形函数 `(z, el, node) => {}`。`z` 是层号，`el[12]`、`el[13]`、`el[14]` 是这层的世界坐标 x、y、z；返回 `false` 隐藏这一层

位置用 `unit.x`、`unit.z`、`unit.alt`、`unit.yaw`，中心点用 `unit.center(0～1)`。

特效：

| 调用 | 效果 |
|---|---|
| `fx.explode(x, y, z, 倍数)` | 完整爆炸 |
| `fx.flash(x, y, z, 大小)` | 白闪 |
| `fx.sparks(x, y, z, 数量, [颜色])` | 火星 |
| `fx.puff(x, y, z, 大小)` | 一团轻烟 |
| `fx.snow(x, z, 数量, 速度)` | 扬雪 |
| `fx.burn(x, y, z, 秒, 倍数)` | 持续燃烧 |
| `fx.bolt(起点, 终点, { seconds, core, glow })` | 分叉电弧 |
| `fx.shoot(起点, 终点, { missile, size, onHit })` | 飞行弹体，到达后爆炸 |
| `fx.shake = Math.max(fx.shake, 3)` | 震屏 |

起点和终点是 `THREE.Vector3`，用 `import * as THREE from "three"` 引入。

**只触发一次的事件**不要写 `if (t === 0.5)`，帧时间不会正好等于它。用下面的 `once`：

```js
// 本帧是否刚好跨过时刻 at（0～1）
const once = (t, dt, duration, at) => t >= at && t - dt / duration < at;
```

## 配方

### 逐层展开（基地车 → 基地）

车和基地做成两个部件，都装在同一位置。车从上往下收掉，基地从下往上长出来。

`unit.json` 里车是主体；基地写 `"parent": "truck", "mount": [0, 0, 0]`。

```js
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.max(0, Math.min(1, v));
const fold = (k) => (z, el, node) => {        // k：剩下多少层，0～1
  const local = clamp(k * 1.2 - z / node.kind.info.slices) / 0.2;
  if (local <= 0) return false;
  el[13] += (1 - ease(Math.min(1, local))) * 40;
};
const HIDE = () => false;

export default {
  // 还没展开时，基地要先藏起来
  setup(unit) { unit.part("base").layer = HIDE; },
  actions: {
    deploy: {
      label: "展开", duration: 3.2, hold: true,
      run(unit, t, dt, fx) {
        unit.moving = false;
        unit.part("truck").layer = fold(1 - clamp(t / 0.4));
        unit.part("base").layer = fold(clamp((t - 0.35) / 0.65));
        if (Math.random() < dt * 30) fx.snow(unit.x, unit.z, 2, 34);
      },
    },
  },
};
```

`setup(unit)` 在载入、复原和动作复位后调用，用来设定平时的姿态。

### 蓄能后放电（磁暴塔）

```js
import * as THREE from "three";
const once = (t, dt, d, at) => t >= at && t - dt / d < at;
const D = 2.4;

export default {
  actions: {
    discharge: {
      label: "放电", duration: D,
      run(unit, t, dt, fx) {
        const top = unit.center(0.95);
        if (t < 0.6 && Math.random() < dt * (10 + t * 90))   // 越来越密
          fx.sparks(top.x, top.y, top.z, 3, ["#f4ffff", "#39cfff"]);
        const at = [[90, -40], [130, 10], [110, 60]].map(([x, z]) => new THREE.Vector3(unit.x + x, 6, unit.z + z));
        [0.68, 0.74, 0.8].forEach((when, i) => {             // 0.6～0.68 停顿一下再劈
          if (!once(t, dt, D, when)) return;
          fx.bolt(i ? at[i - 1] : top, at[i], { seconds: 0.4 });
          fx.explode(at[i].x, at[i].y, at[i].z, 0.8);
        });
      },
    },
  },
};
```

### 投弹（飞艇）

```js
import * as THREE from "three";
const once = (t, dt, d, at) => t >= at && t - dt / d < at;
const D = 3;

export default {
  actions: {
    bomb: {
      label: "投弹", duration: D,
      run(unit, t, dt, fx) {
        [0.15, 0.3, 0.45].forEach((when, i) => {
          if (!once(t, dt, D, when)) return;
          const from = new THREE.Vector3(unit.x, unit.alt - 2, unit.z);
          const to = new THREE.Vector3(unit.x + (i - 1) * 26, 3, unit.z + (i - 1) * 10);
          fx.shoot(from, to, { size: 1.4 });
        });
      },
    },
  },
};
```

巨型单位要慢：`"speed": 28`，`"altitude": 90`。影子先进画面，压迫感比机身更强。
