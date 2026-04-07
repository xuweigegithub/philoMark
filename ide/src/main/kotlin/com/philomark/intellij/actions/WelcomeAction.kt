package com.philomark.intellij.actions

import com.intellij.openapi.actionSystem.AnAction
import com.intellij.openapi.actionSystem.AnActionEvent
import com.philomark.intellij.welcome.WelcomePanel

/**
 * Welcome page action - equivalent to VS Code's `philomark.welcome` command.
 * Opens the 帮你写 welcome tab in the editor area.
 */
class WelcomeAction : AnAction() {

    override fun actionPerformed(e: AnActionEvent) {
        val project = e.project ?: return
        WelcomePanel.openWelcome(project)
    }
}
