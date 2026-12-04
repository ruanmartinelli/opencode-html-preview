import { CodeBlock, Style, type Plugin } from "@opencode/plugin/gui"
import { LANGUAGES } from "../languages"
import type { definition } from "./definition"
import { HtmlBlock } from "./HtmlBlock"
import css from "./styles.css?inline"

export const setup: Plugin.Setup<typeof definition> = (ctx) => {
  ctx.add(Style, css)

  ctx.add(CodeBlock, {
    languages: LANGUAGES,
    render: (props) => <HtmlBlock code={props.code} />,
  })
}
