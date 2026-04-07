package com.philomark.intellij.actions

import com.intellij.openapi.actionSystem.AnAction
import com.intellij.openapi.actionSystem.AnActionEvent
import com.philomark.intellij.admin.AdminPanel

class AdminAction : AnAction() {

    override fun actionPerformed(e: AnActionEvent) {
        val project = e.project ?: return
        AdminPanel.openAdmin(project)
    }
}
