import { SimpleEditor } from "./tiptap-templates/simple/simple-editor";

type ApunteProps = {
    stickyToolbar?: boolean
    toolbarOffset?: number
}

export default function Page({
    stickyToolbar = false,
    toolbarOffset = 0,
}: ApunteProps) {
    return (
        <SimpleEditor
            stickyToolbar={stickyToolbar}
            toolbarOffset={toolbarOffset}
        />
    )
}
