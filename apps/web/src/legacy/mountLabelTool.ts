import { injectLabelToolDom } from './injectLabelToolDom'

const DEFAULT_VIEWPORT_ID = 'label-tool-viewport'

export type MountedLabelTool = {
  /** 原生 LabelTool 实例（legacy 未纳入 tsc 时为 unknown） */
  instance: unknown
}

/**
 * 注入占位 DOM，并 **动态** 加载 `LabelTool`（避免把整份 legacy 拉进 `tsc`）。
 * 默认挂载到 `#label-tool-viewport`。
 */
export async function mountLabelTool(
  container?: HTMLElement,
): Promise<MountedLabelTool> {
  const root =
    container ?? (document.getElementById(DEFAULT_VIEWPORT_ID) as HTMLElement | null)
  if (!root) {
    throw new Error(
      `mountLabelTool: 未找到挂载节点（请传入 container，或页面中存在 #${DEFAULT_VIEWPORT_ID}）`,
    )
  }
  injectLabelToolDom(root)

  const mod = await import('./application/label_tool/tool_main')
  const Tool = mod.LabelTool as new () => unknown
  const instance = new Tool()
  return { instance }
}
