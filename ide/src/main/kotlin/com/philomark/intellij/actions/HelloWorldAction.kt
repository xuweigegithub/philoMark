package com.philomark.intellij.actions

import com.intellij.notification.NotificationGroupManager
import com.intellij.notification.NotificationType
import com.intellij.openapi.actionSystem.AnAction
import com.intellij.openapi.actionSystem.AnActionEvent

/**
 * Hello World action - equivalent to VS Code's `philomark.helloWorld` command.
 * Shows an information notification when triggered.
 */
class HelloWorldAction : AnAction() {

    override fun actionPerformed(e: AnActionEvent) {
        val project = e.project ?: return

        NotificationGroupManager.getInstance()
            .getNotificationGroup("帮你写 Notifications")
            .createNotification(
                "帮你写",
                "Hello World from 帮你写!",
                NotificationType.INFORMATION
            )
            .notify(project)
    }
}
