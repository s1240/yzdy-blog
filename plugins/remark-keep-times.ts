import { visit } from 'unist-util-visit'

/** remark-directive 会把正文里的 "8:30" 当成指令 ":30"，这里还原成原文 */
export default function remarkKeepTimes() {
  return (tree: any, file: any) => {
    visit(tree, 'textDirective', (node: any, index, parent: any) => {
      if (!/^\d/.test(node.name) || !parent || index === undefined || !node.position) return
      const value = String(file.value).slice(node.position.start.offset, node.position.end.offset)
      parent.children[index] = { type: 'text', value }
    })
  }
}
