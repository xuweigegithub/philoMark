package com.code4u.intellij.actions

import com.intellij.openapi.actionSystem.AnAction
import com.intellij.openapi.actionSystem.AnActionEvent
import com.code4u.intellij.welcome.WelcomePanel

/**
 * Welcome page action - equivalent to VS Code's `code4u.welcome` command.
 * Opens the 帮你写 welcome tab in the editor area.
 */
class WelcomeAction : AnAction() {

    override fun actionPerformed(e: AnActionEvent) {
        val project = e.project ?: return
        WelcomePanel.openWelcome(project)
    }
}
