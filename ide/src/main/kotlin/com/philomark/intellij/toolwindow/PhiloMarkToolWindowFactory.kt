package com.philomark.intellij.toolwindow

import com.intellij.openapi.project.Project
import com.intellij.openapi.wm.ToolWindow
import com.intellij.openapi.wm.ToolWindowFactory
import com.intellij.ui.content.ContentFactory
import com.philomark.intellij.webview.WebviewManager

/**
 * 帮你写 Tool Window Factory - equivalent to VS Code's SidebarViewProvider.
 *
 * Creates a tool window (sidebar panel) in IntelliJ IDEA that displays
 * the React-based sidebar UI via JCEF.
 */
class PhiloMarkToolWindowFactory : ToolWindowFactory {

    override fun createToolWindowContent(project: Project, toolWindow: ToolWindow) {
        val content = ContentFactory.getInstance().createContent(
            WebviewManager.createPanel(project, "sidebar"),
            "帮你写",
            false
        )
        toolWindow.contentManager.addContent(content)
    }
}
