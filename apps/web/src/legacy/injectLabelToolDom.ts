/** 与旧版 `src/application/index.html` 对齐的最小 DOM，供 jQuery / `getElementById` 使用（不依赖 LabelTool，便于 tsc 与 legacy 解耦）。 */
export function injectLabelToolDom(mount: HTMLElement): void {
  mount.replaceChildren()
  const shell = document.createElement('div')
  shell.id = 'legacy-label-tool-shell'
  shell.style.cssText =
    'position:relative;width:100%;height:100%;min-height:480px;display:flex;flex-direction:column;box-sizing:border-box;'

  shell.innerHTML = `
    <div id="label-tool-wrapper" style="flex:1;min-height:200px;position:relative;background:#1a1a1a;overflow:hidden;"></div>
    <div class="frame-selector" style="padding:4px;font-size:12px;color:#ccc;">
      <div class="current">1/1</div>
      <div class="list-wrapper">
        <div class="frame-selector__frames" style="display:flex;gap:2px;flex-wrap:wrap;"></div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;padding:6px;border-top:1px solid #333;">
      <button type="button" id="new-box-btn" title="新建 3D 框（当前类别默认尺寸）" aria-label="新建 3D 框" style="min-width:72px;cursor:pointer;">+ 新建框</button>
      <button type="button" id="left-btn" aria-label="上一帧" style="min-width:36px;cursor:pointer;">◀</button>
      <button type="button" id="right-btn" aria-label="下一帧" style="min-width:36px;cursor:pointer;">▶</button>
      <span id="time-elapsed" style="font-family:ui-monospace,monospace;">00:00:00</span>
    </div>
    <button type="button" id="previous-frame-button" tabindex="-1" aria-hidden="true" style="position:absolute;width:0;height:0;opacity:0;pointer-events:none;border:0;padding:0;"></button>
    <button type="button" id="next-frame-button" tabindex="-1" aria-hidden="true" style="position:absolute;width:0;height:0;opacity:0;pointer-events:none;border:0;padding:0;"></button>
    <div id="layout_layout_resizer_top" style="position:absolute;top:100px;left:0;width:0;height:0;overflow:hidden;visibility:hidden;"></div>
  `
  mount.appendChild(shell)
}
