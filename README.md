# 牛马回家

黑客松 2D 解谜平台游戏。玩家需要用有限的墨水铺路、发射传送门穿越障碍，并躲避老板巡逻视野，最终下班回家。

## 运行

可以直接双击 `index.html` 打开，也可以在项目根目录启动本地服务器：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 操作

- `A/D` 或 `←/→`：左右移动
- `Space` 或 `W`：跳跃
- 鼠标左键：画墨水
- 鼠标右键：发射传送门

## 验证

```powershell
Get-ChildItem src -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
Get-ChildItem tests -Filter *.test.js | ForEach-Object { node $_.FullName }
python -c "import ast,pathlib; files=list(pathlib.Path('tools').glob('*.py'))+list(pathlib.Path('开头动画设计').glob('*.py')); [ast.parse(p.read_text(encoding='utf-8'), filename=str(p)) for p in files]"
```

如果修改了标题页、结算页、背景、玩家或老板图片，需要重新生成双击打开用的内嵌资源：

```powershell
python tools\embed_runtime_assets.py
```
